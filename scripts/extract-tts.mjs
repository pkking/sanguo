import { existsSync } from 'node:fs';
import { createHash } from 'node:crypto';

globalThis.window = {};
await import('../data.js');
await import('../practice.js');
await import('../narration.js');
const { SANGUO_DATA, Practice, Narration } = window;
const jobs = new Map();

function number(value) {
  const digits = '零一二三四五六七八九';
  const n = Number(value);
  if (n < 10) return digits[n];
  if (n === 100) return '一百';
  if (n > 100) throw Error(`请确认数字读法 ${value}`);
  return (n < 20 ? '' : digits[Math.floor(n / 10)]) + '十' + (digits[n % 10] || '').replace('零', '');
}

function addQuestion(text) {
  const speaker = 'Serena';
  const instruct = '像跟身边七岁的小朋友一对一讲三国故事，轻松亲切，用日常普通话自然地说。短词轻轻带过，和后面的话一口气说完，重点放在物品和人物上。最后真诚地问孩子，留一点好奇。';
  // 调整合成输入，题库原文仍作索引。填空处不传答案给模型。
  // 「……着」容易被模型补成带答案的动词，明确读出空位。
  const spoken = text.replace(/\b2\s*(?=张|封|根|袋)/g, '两').replace(/\d+/g, number)
    .replace(/\s+/g, '').replace(/kē/g, '科')
    .replace(/（）(?=着)/g, '，空格，').replace(/（）、/g, '空格、')
    .replace(/接着填：(.+)、（）。$/g, '$1。接下来填几？')
    .replace(/（）/g, '……').replace('已有', '已经有')
    .replace('种到三十棵还要几棵', '再种几棵就有三十棵')
    .replace('营门的号码', '军营大门的号码')
    .replace('宝盒的密码是：', '有一个宝盒，密码是');
  const digest = createHash('sha256').update(JSON.stringify(['Qwen3-TTS-12Hz-1.7B-CustomVoice', spoken, speaker, instruct])).digest('hex').slice(0, 16);
  jobs.set(text, { text, spoken, speaker, instruct, file: `audio/questions/${digest}.mp3` });
}

function add(text, group, sid, speed) {
  // 只调整合成输入。用同音字固定模型容易读错的声调，界面和索引保留原文。
  // 两个短词单独校音，hot 连读两遍，five 使用英式音色。
  if (text === 'five') sid = 2;
  const spoken = text.replace(/^hot$/, 'Hot. Hot.').replace('Lü Bu', 'Lyu Bu').replace(/\b2\s*(?=张|封|根|袋)/g, '两')
    .replace(/\d+/g, number).replace(/（\s*）/g, '，空格，')
    .replace(/kē/g, '科').replace(/\s+/g, group === 'english' ? ' ' : '')
    .replace(/种满|种到|种了/g, s => '众' + s[1]).replace(/长刀/g, '常刀')
    .replace(/勇将/g, '勇匠').replace(/排成一行/g, '排成一航')
    .replace(/从([左右前后])数/g, '从$1鼠').replace('是干的', '是甘的')
    .replace('最后和王允一起', '最后和王允，一起').replace('大将颜良', '大匠颜良')
    .replace(/[“”‘’]/g, '').replace(/[，、]+空格[，、]*/g, '，空格，').replace(/，([。？！]|$)/g, '$1');
  const digest = createHash('sha256').update(JSON.stringify(['kokoro-1.1', spoken, sid, speed])).digest('hex').slice(0, 16);
  const recording = 'audio/dad/final.mp3';
  const file = text === Narration.special && existsSync(recording) ? recording : `audio/${group}/${digest}.mp3`;
  jobs.set(text, { text, spoken, sid, speed, file });
}
for (const chapter of SANGUO_DATA.chapters) {
  add(chapter.story, 'story', 59, 0.94);
  chapter.questions.forEach((original, step) => {
    if (original.subject === 'english') {
      add(Narration.question(original), 'english', 0, 0.84);
      if (original.word) add(original.word, 'english', 0, 0.84);
    } else {
      for (const mode of ['normal', 'guided', 'challenge']) {
        addQuestion(Narration.question(Practice.select(chapter, step, mode)));
      }
    }
  });
}
for (const value of Object.values(Narration)) {
  if (typeof value !== 'function') for (const line of [value].flat()) add(line, 'reward', 4, 0.97);
}
console.log(JSON.stringify([...jobs.values()]));
