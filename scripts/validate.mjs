// 题库校验脚本：node scripts/validate.mjs
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root = path.resolve(import.meta.dirname, '..');
const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(path.join(root, 'data.js'), 'utf8'), sandbox);

vm.runInContext(fs.readFileSync(path.join(root, 'practice.js'), 'utf8'), sandbox);
const data = sandbox.window.SANGUO_DATA;
const practice = sandbox.window.Practice;
let variantCount = 0;
const errors = [];
const seenIds = new Set();
const SUBJECT_QUOTA = { math: 3, chinese: 3, english: 2 };

if (!data || !Array.isArray(data.chapters) || data.chapters.length === 0) {
  errors.push('data.js 缺少 chapters');
}

(data?.chapters || []).forEach((ch, ci) => {
  const tag = `第 ${ci + 1} 章「${ch.title}」`;
  for (const field of ['id', 'title', 'emoji', 'story', 'card']) {
    if (!ch[field]) errors.push(`${tag}: 缺少字段 ${field}`);
  }
  if (!ch.card?.emoji || !ch.card?.name || !ch.card?.desc) {
    errors.push(`${tag}: card 需要 emoji/name/desc`);
  }

  const counts = {};
  (ch.questions || []).forEach((q, qi) => {
    const qtag = `${tag} 第 ${qi + 1} 题 (${q.id || '无 id'})`;
    if (!q.id) errors.push(`${qtag}: 缺少 id`);
    if (seenIds.has(q.id)) errors.push(`${qtag}: id 重复`);
    seenIds.add(q.id);

    if (!['math', 'chinese', 'english'].includes(q.subject)) errors.push(`${qtag}: subject 无效`);
    counts[q.subject] = (counts[q.subject] || 0) + 1;

    if (!q.prompt) errors.push(`${qtag}: 缺少 prompt`);

    if (q.subject !== 'english' && !q.hint) errors.push(`${qtag}: 缺少思路提示`);
    if (q.type === 'number') {
      if (typeof q.answer !== 'string' || !/^(0|[1-9]\d?|100)$/.test(q.answer) || typeof q.unit !== 'string') {
        errors.push(`${qtag}: 应为 0 至 100 的数字字符串并注明单位（可为空串）`);
      }
    } else if (q.type === 'pair') {
      if (q.prompt.split('（ ）').length !== 3 || !Array.isArray(q.answer) || q.answer.length !== 2 || new Set(q.answer).size !== 2 ||
          !Array.isArray(q.options) || q.options.length !== 3 || new Set(q.options).size !== 3 ||
          !q.options.every(s => typeof s === 'string' && s.length === 1) || !q.answer.every(s => q.options.includes(s))) {
        errors.push(`${qtag}: 双空题需要两个空、两个答案和三个不同的单字选项`);
      }
    } else if (q.type === 'choice') {
      if (!Array.isArray(q.options) || q.options.length < 2) errors.push(`${qtag}: options 至少 2 个`);
      if (!q.options.includes(q.answer)) errors.push(`${qtag}: answer 不在 options 中`);
      if (new Set(q.options).size !== q.options.length) errors.push(`${qtag}: options 有重复`);
    } else if (q.type === 'spell') {
      if (!q.word || !/^[a-zA-Z]+$/.test(q.word)) errors.push(`${qtag}: spell 题 word 必须是英文字母`);
      if (q.answer !== q.word) errors.push(`${qtag}: spell 题 answer 应等于 word`);
      if (!q.meaning) errors.push(`${qtag}: spell 题需要 meaning`);
    } else {
      errors.push(`${qtag}: 未知题型 ${q.type}`);
    }
  });

  ch.questions.forEach((base, i) => {
    if (base.subject === 'english') return;
    for (const mode of i === 2 || i === 5 ? ['guided', 'challenge'] : ['guided']) {
      const q = practice.select(ch, i, mode);
      const validAnswer = q.subject === 'math'
        ? q.type === 'number' && /^(0|[1-9]\d?|100)$/.test(q.answer) && typeof q.answer === 'string'
        : q.type === 'choice' && q.options.includes(q.answer) && new Set(q.options).size === q.options.length && q.options.length >= 2;
      if (q === base || q.subject !== base.subject || !q.prompt || !q.hint || !validAnswer ||
          (mode === 'guided' && (!Array.isArray(q.diagram) || q.diagram.length < 2))) {
        errors.push(`${tag} 第 ${i + 1} 题：${mode} 变式缺失或内容无效`);
      }
      variantCount++;
    }
  });

  for (const [subject, need] of Object.entries(SUBJECT_QUOTA)) {
    if ((counts[subject] || 0) !== need) {
      errors.push(`${tag}: ${subject} 应为 ${need} 题，实际 ${counts[subject] || 0} 题`);
    }
  }
});

if (errors.length) {
  console.error(`✗ 校验失败，共 ${errors.length} 个问题：`);
  errors.forEach((e) => console.error('  - ' + e));
  process.exit(1);
}

const totalQ = data.chapters.reduce((n, ch) => n + ch.questions.length, 0);
console.log(`✓ 题库校验通过：${data.chapters.length} 章，${totalQ} 题，另有 ${variantCount} 道变式`);
