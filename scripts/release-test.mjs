import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const git = (...args) => execFileSync('git', args, { maxBuffer: 5_000_000 });
// 首次采用标签发布时的线上版本，长期保留这条升级路径。
const original = 'a3e3e084857a7e70e0ac0d807745930fc40e849a';
const bases = new Set([original, process.env.BASE_REV || original]);
const version = process.env.RELEASE_VERSION || 'local';
if (version !== 'local') execFileSync('node', ['scripts/release-version.mjs', version]);
const jobs = JSON.parse(execFileSync('node', ['scripts/extract-tts.mjs']));
globalThis.window = {};
await import('../audio/manifest.js');
assert.deepEqual(window.VOICE_FILES, Object.fromEntries(jobs.map(j => [j.text, j.file])), '请重新生成配音索引');

// 只打包运行所需文件。浏览器测试和 Pages 使用完全相同的目录。
const files = new Set(['index.html', 'style.css', 'CNAME', 'data.js', 'practice.js', 'trail.js',
  'cheer.js', 'narration.js', 'audio.js', 'app.js', 'audio/manifest.js', ...jobs.map(j => j.file)]);
fs.rmSync('_site', { recursive: true, force: true });
for (const file of files) {
  const target = path.join('_site', file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync(file, target);
}
if (version !== 'local') {
  const html = fs.readFileSync('_site/index.html', 'utf8');
  assert.ok(html.includes('<meta name="app-version" content="开发版">'), '缺少版本标记');
  fs.writeFileSync('_site/index.html', html.replace('<meta name="app-version" content="开发版">', `<meta name="app-version" content="${version}">`)
    .replace(/(\.(?:js|css))"/g, `$1?version=${version}"`));
  fs.writeFileSync('_site/version.json', JSON.stringify({ version, commit: git('rev-parse', 'HEAD').toString().trim() }));
}

const browser = await chromium.launch();
const errors = [];
const url = 'https://sanguo.test/';
const saveKey = 'sanguo-progress-v2';
async function session(base) {
  // 旧版可能引用已替换的音频，按其自身 Git 文件树读取。
  const oldFiles = base && new Set(git('ls-tree', '-r', '--name-only', base).toString().split('\n'));
  const page = await browser.newPage({ viewport: { width: 375, height: 700 }, hasTouch: true });
  page.setDefaultTimeout(5000);
  page.on('pageerror', error => errors.push(error.message));
  await page.route('**/*', async route => {
    const request = new URL(route.request().url());
    const file = request.pathname.slice(1) || 'index.html';
    if (request.origin !== new URL(url).origin || !(base ? oldFiles : files).has(file)) {
      errors.push(`未打包的依赖 ${request.href}`);
      return route.abort();
    }
    if (base) {
      const type = file.endsWith('.js') ? 'application/javascript' : file.endsWith('.css') ? 'text/css' :
        file.endsWith('.mp3') ? 'audio/mpeg' : 'text/html';
      // 旧版缺失的静态资源必须由测试报告，避免发布以当前工作区兜底的假结果。
      const body = git('show', `${base}:${file}`);
      return route.fulfill({ body, contentType: type });
    }
    return route.fulfill({ path: `_site/${file}` });
  });
  await page.goto(url);
  const raw = () => page.evaluate(key => localStorage.getItem(key), saveKey);
  const save = async () => JSON.parse(await raw());
  const click = selector => page.locator(selector).first().click();
  const key = value => page.locator('.key').getByText(value, { exact: true }).click();
  const ride = () => click('[data-horse="2"]');
  async function upgrade() {
    const before = await raw();
    assert.ok(before);
    base = null;
    await page.reload();
    assert.equal(await raw(), before, '打开新版首页改写了旧档');
    assert.equal(await page.locator('.chapter-card.done').count(), Object.keys(JSON.parse(before).completed).length);
  }
  return { page, click, key, save, ride, upgrade };
}

// 只从题库取得答案，操作页面上的真实按键，不调用游戏内部的过关逻辑。
async function solve(page) {
  await page.evaluate(key => {
    const trip = JSON.parse(localStorage.getItem(key)).trip;
    const chapter = window.SANGUO_DATA.chapters.find(ch => ch.id === trip.id);
    const mode = trip.misses === 2 ? 'guided' : trip.streak === 2 ? 'challenge' : 'normal';
    const q = window.Practice.select(chapter, trip.step, mode);
    function press(selector, value) {
      const button = [...document.querySelectorAll(selector)].find(b => !b.disabled && b.textContent === value);
      if (!button) throw Error(`${trip.id} 第 ${trip.step + 1} 题找不到 ${value}`);
      button.click();
    }
    if (q.type === 'choice') press('.option', q.answer);
    else if (q.type === 'spell') for (const char of q.word) press('.letter-tile', char);
    else {
      for (const char of q.answer.slice(trip.draft.length)) press('.key', char);
      document.querySelector('.confirm').click();
    }
  }, saveKey);
  assert.ok(await page.locator('.feedback.correct').isVisible());
}

async function compatibility(base) {
  const { page, click, key, save, ride, upgrade } = await session(base);
  const structure = () => page.evaluate(() => SANGUO_DATA.chapters.map(c => [c.id, c.questions.map(q => [q.id, q.type])]));
  const oldChapters = await structure();
  await ride();
  await solve(page);
  await click('.quiz-actions button');
  await key('1');
  const before = await save();
  await upgrade();
  assert.deepEqual((await structure()).slice(0, oldChapters.length), oldChapters, '章节或题位改变，需要验证迁移映射');
  assert.equal(await page.locator('.chapter-card:enabled').count(), 1);
  await click('.chapter-card');
  await click('[data-action=start-quiz]');
  assert.equal(await page.locator('output').textContent(), '1');
  const resumed = await save();
  assert.equal(resumed.horse, 2);
  assert.equal(resumed.trip.id, before.trip.id);
  assert.equal(resumed.trip.step, 1);
  assert.equal(resumed.trip.cheer, before.trip.cheer);
  // 在旧档续玩的实际题位确认本地配音可播，避免浏览器朗读兜底掩盖索引错误。
  const expected = await page.evaluate(() => {
    const question = SANGUO_DATA.chapters[0].questions[1];
    return VOICE_FILES[Narration.question(question)];
  });
  assert.match(expected, /^audio\/questions\/.+\.mp3$/);
  await page.evaluate(() => {
    const play = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function () {
      HTMLMediaElement.prototype.play = play;
      this.addEventListener('playing', () => { window.playedQuestion = this.currentSrc; }, { once: true });
      return play.call(this);
    };
  });
  await click('[data-action=speak-question]');
  await page.waitForFunction(src => window.playedQuestion === src, new URL(expected, url).href);
  await solve(page);
  await click('.quiz-actions button');
  await page.reload();
  await ride();
  assert.equal((await save()).trip.step, 2);
  await page.close();

  const game = await session(base);
  await game.ride();
  for (let i = 0; i < 5; i++) {
    await solve(game.page);
    await game.click('.quiz-actions button');
  }
  assert.equal((await game.save()).trip.streak, 2);
  await game.upgrade();
  await game.ride();
  assert.match(await game.page.locator('.subject-badge').textContent(), /挑战/);
  await solve(game.page);
  await game.page.close();

  const partial = await session(base);
  await partial.ride();
  for (let i = 0; i < 8; i++) {
    await solve(partial.page);
    await partial.click('.quiz-actions button');
  }
  await partial.click('[data-action=next-chapter]');
  await partial.click('[data-action=start-quiz]');
  for (let i = 0; i < 3; i++) {
    await solve(partial.page);
    await partial.click('.quiz-actions button');
  }
  await partial.click('.key');
  const draft = await partial.save();
  assert.equal(draft.trip.draft.length, 1);
  await partial.upgrade();
  assert.equal(await partial.page.locator('.chapter-card:enabled').count(), 2);
  await partial.ride();
  const restored = await partial.save();
  assert.deepEqual(restored.completed, draft.completed);
  assert.equal(restored.trip.id, draft.trip.id);
  assert.ok((await partial.page.locator('.question-prompt').textContent()).includes(`（${draft.trip.draft}）`));
  await partial.page.close();

  const cleared = await session(base);
  await cleared.page.evaluate(key => {
    const completed = Object.fromEntries(SANGUO_DATA.chapters.map(c => [c.id, true]));
    localStorage.setItem(key, JSON.stringify({ completed, horse: 2 }));
  }, saveKey);
  await cleared.upgrade();
  assert.equal(await cleared.page.locator('.chapter-card.done:enabled').count(), oldChapters.length);
  await cleared.ride();
  assert.equal(Object.keys((await cleared.save()).completed).length, oldChapters.length);
  await cleared.page.close();
  console.log(`✓ 旧档升级、草稿、挑战、通关记录 ${base}`);
}

async function playThrough() {
  const { page, click, save } = await session();
  assert.equal(await page.locator('.app-version').textContent(), `版本 ${version === 'local' ? '开发版' : version}`);
  const count = await page.evaluate(() => SANGUO_DATA.chapters.length);
  assert.equal(await page.locator('.chapter-card:enabled').count(), 1);
  assert.equal(await page.locator('.chapter-card').count(), count);
  await click('[data-auto-voice]');
  await click('.chapter-card');
  let last;
  for (let chapter = 0; chapter < count; chapter++) {
    await click('[data-action=start-quiz]');
    const total = await page.evaluate(i => SANGUO_DATA.chapters[i].questions.length, chapter);
    for (let step = 0; step < total; step++) {
      assert.equal((await save()).trip.step, step);
      await solve(page);
      const motion = await page.locator('.victory').getAttribute('class');
      assert.notEqual(motion, last);
      last = motion;
      await page.locator('.quiz-actions button').evaluate(button => { button.click(); button.click(); });
      assert.equal(await page.locator('.arrive').count(), 1);
    }
    assert.ok(await page.locator('.star-rating.perfect').isVisible());
    assert.equal(Object.keys((await save()).completed).length, chapter + 1);
    if (chapter + 1 < count) await click('[data-action=next-chapter]');
  }
  assert.ok(await page.locator('.final-banner').isVisible());
  await click('[data-action=home]');
  await page.reload();
  assert.equal(await page.locator('.chapter-card.done:enabled').count(), count);
  assert.equal((await save()).trip, undefined);
  await page.close();
  console.log(`✓ ${count} 章逐题通关、动画、连点保护、英雄卡与刷新`);
}

async function scoring() {
  async function play(game, wrongSteps, reloadAfterSpelling = false) {
    for (let step = (await game.save()).trip.step; step < 8; step++) {
      if (wrongSteps.includes(step)) {
        if (step < 3) {
          await game.key('0');
          await game.click('.confirm');
        } else if (step === 6) {
          // Submit all letters with an incorrect first letter.
          await game.page.evaluate(() => {
            const tiles = [...document.querySelectorAll('.letter-tile')];
            tiles.find(tile => tile.textContent !== 'f').click();
            for (let i = 1; i < tiles.length; i++) document.querySelector('.letter-tile:not(:disabled)').click();
          });
          assert.ok(await game.page.locator('.feedback.wrong').isVisible());
          if (reloadAfterSpelling) {
            await game.page.reload();
            await game.ride();
            assert.equal((await game.save()).trip.misses, 1);
          }
        } else {
          await game.page.locator('.option').getByText('friendly', { exact: true }).click();
        }
      }
      if (step === 6 && !wrongSteps.length) {
        await game.click('.letter-tile');
        await game.click('button:text-is("清空重来")');
        assert.equal((await game.save()).trip.misses, 0);
      }
      await solve(game.page);
      await game.click('.quiz-actions button');
    }
  }
  const stars = game => game.page.locator('.star-rating span:not(.off)').count();
  for (const [wrong, expected] of [[[0, 1, 2, 6, 7], 1], [[0, 1, 2, 7], 2], [[0], 2], [[6], 2], [[7], 2], [[], 3]]) {
    const game = await session();
    await game.ride();
    if (!wrong.length) {
      // Editing is free, and refreshing before continuing cannot count a correct submission twice.
      await game.key('0');
      await game.click('button:text-is("撤回")');
      await solve(game.page);
      await game.page.reload();
      await game.ride();
      assert.equal((await game.save()).trip.firstTryCount, 0);
    }
    await play(game, wrong, wrong.length === 1 && wrong[0] === 6);
    assert.equal(await stars(game), expected, `评分用例 ${wrong}`);
    assert.equal(await game.page.locator('.star-rating.perfect').count(), Number(expected === 3));
    await game.page.close();
  }

  const legacy = await session(original);
  await legacy.ride();
  for (let step = 0; step < 6; step++) {
    if (step === 5) await legacy.page.locator('.option').getByText('刘备', { exact: true }).click();
    await solve(legacy.page);
    await legacy.click('.quiz-actions button');
  }
  await legacy.upgrade();
  await legacy.ride();
  assert.equal((await legacy.save()).trip.firstTryCount, null);
  await play(legacy, []);
  assert.equal(await stars(legacy), 1, '旧档用最后两题的连对数评星');
  await legacy.click('[data-action=replay]');
  assert.equal((await legacy.save()).trip.firstTryCount, 0);
  await play(legacy, [7]);
  assert.equal(await stars(legacy), 2, '重玩后按累计首次答对数评星');
  await legacy.page.close();
  console.log('✓ 累计评星、英语错误、刷新防重复计分、旧档评分及重玩');
}

async function experience() {
  const { page, click, key, ride } = await session();
  const sizes = [[320, 640], [375, 700], [820, 1180], [1180, 820]];
  async function layout(selector) {
    for (const [width, height] of sizes) {
      await page.setViewportSize({ width, height });
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${width}px 横向溢出`);
      const box = await page.locator(selector).first().boundingBox();
      assert.ok(box && box.width >= 44 && box.height >= 44 && box.x >= 0 && box.x + box.width <= width, `${selector} 触控区 ${width}px`);
    }
  }
  await layout('.chapter-card');
  await ride();
  await layout('.key');
  await page.setViewportSize({ width: 375, height: 700 });
  await page.evaluate(() => {
    const Audio = window.Audio;
    window.Audio = class extends Audio { constructor() { super(); window.lastAudio = this; } };
  });
  await click('[data-action=speak-question]');
  await page.waitForFunction(() => window.lastAudio?.currentTime > 0);
  await click('[data-auto-voice]');
  assert.ok(await page.evaluate(() => window.lastAudio.paused));
  for (let i = 0; i < 2; i++) {
    await key('0');
    await click('.confirm');
    assert.equal(await page.locator('.victory').count(), 0);
    assert.ok(await page.locator(i ? '.guide' : '.hint.shown').isVisible());
  }
  await page.reload();
  await ride();
  assert.ok(await page.locator('.guide').isVisible());
  assert.equal(await page.locator('[data-auto-voice]').getAttribute('aria-pressed'), 'false');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await solve(page);
  assert.equal(await page.locator('.victory span').evaluate(el => getComputedStyle(el).animationName), 'none');
  await click('.quiz-actions button');
  await page.evaluate(async () => {
    const context = new OfflineAudioContext(1, 1, 24000);
    for (const file of Object.values(VOICE_FILES)) {
      const audio = await context.decodeAudioData(await (await fetch(file)).arrayBuffer());
      if (audio.duration < 0.25 || !audio.getChannelData(0).some(x => Math.abs(x) > 0.01)) throw Error(file);
    }
  });
  await page.close();
  console.log(`✓ 手机和平板布局、重试与图解、减少动效、朗读和 ${jobs.length} 段音频解码`);
}

try {
  for (const base of bases) await compatibility(base);
  await playThrough();
  await scoring();
  await experience();
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
