// 检查意图文档与入口仍然存在；语义冲突由开发者对照用户决定和代码判断。
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const rules = readFileSync('AGENTS.md', 'utf8');
const readme = readFileSync('README.md', 'utf8');
const intent = readFileSync('docs/product-intent.md', 'utf8');
for (const [name, text] of [['AGENTS.md', rules], ['README.md', readme]]) {
  assert.ok(text.includes('(docs/product-intent.md)'), `${name} 缺少产品意图入口`);
}
for (const heading of ['## 目的与受众', '## 需要保留的体验', '## 持久性与交付意图', '## 建议与未决事项']) {
  assert.ok(intent.includes(heading), `产品意图文档缺少 ${heading}`);
}
console.log('✓ 产品意图文档及入口存在');
