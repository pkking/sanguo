# 三国小英雄 🏮

给 7 岁小朋友的三国主题闯关答题游戏，纯静态网页，托管在 GitHub Pages：
**https://pkking.github.io/sanguo/**

## 内容

- 5 个三国故事章节：桃园结义 → 三顾茅庐 → 草船借箭 → 赤壁之战 → 空城计
- 每章 8 题，共 40 题：数学 3 + 语文 3 + 英语 2
- 难度：
  - 数学：小学一年级（20 以内加减、凑十、钟表、简单应用题）
  - 语文：小学一年级上册（拼音、量词、反义词、偏旁、古诗/对韵歌填空）
  - 英语：剑桥少儿英语一级（Starters / Pre-A1）
- 答对推进剧情，过关收集一张英雄卡；答错不扣分，会给提示、可以重试
- 点选作答，不需要打字；英语题带朗读（浏览器语音合成）
- 进度保存在浏览器本地（localStorage），无需登录、无后端、无追踪

## 本地预览

```bash
cd sanguo
python3 -m http.server 8000
# 打开 http://localhost:8000
```

也可以直接双击 `index.html`（不依赖 fetch，离线可用）。

## 修改 / 增加题目

题库在 `data.js`，结构见文件顶部注释。改完后校验：

```bash
node scripts/validate.mjs
```

校验内容：id 唯一、选择题答案在选项内、拼写题单词为纯英文字母、每章数学/语文/英语题量符合要求。

## 部署到 GitHub Pages

1. 推送代码到 `main` 分支：
   ```bash
   git add -A && git commit -m "feat: 三国小英雄闯关游戏" && git push -u origin main
   ```
2. 打开仓库 **Settings → Pages**，Source 选择 **Deploy from a branch**，Branch 选 `main`、目录选 `/ (root)`，保存。
3. 等 1～2 分钟，访问 https://pkking.github.io/sanguo/

之后每次 `git push` 到 `main`，页面会自动更新。

## 文件结构

```
index.html            页面入口
style.css             样式
data.js               题库与章节数据（改内容只需改这里）
app.js                游戏逻辑
scripts/validate.mjs  题库校验脚本
```
