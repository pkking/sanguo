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
        add(Narration.question(Practice.select(chapter, step, mode)), 'questions', 3, 0.91);
      }
    }
  });
}
for (const value of Object.values(Narration)) {
  if (typeof value !== 'function') for (const line of [value].flat()) add(line, 'reward', 4, 0.97);
}
console.log(JSON.stringify([...jobs.values()]));
