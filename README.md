# 三国小英雄 🏮

给 7 岁小朋友的三国主题闯关答题游戏，纯静态网页，托管在 GitHub Pages：
**https://sanguo.laolijia.site/**

产品目标、需要保留的体验和待确认事项见 [产品需求与设计意图](docs/product-intent.md)。

[开发里程碑](docs/product-intent.md#开发里程碑) 已确认，依次为 `v0.2.0` 稳定发布、`v0.3.0` 第二辑冒险、`v0.4.0` 爸爸的秘密信箱、`v0.5.0` 小马养成与存档保护。

## 内容

故事顺序按 **凯叔《三国演义》第一辑《群雄逐鹿》** 的时间线，从桃园结义讲到官渡之战，共 10 章 80 题（每章：数学 3 + 语文 3 + 英语 2）：

| # | 章节 | 英雄卡 |
|---|------|--------|
| 1 | 桃园结义 | 🍑 桃园结义 |
| 2 | 怒鞭督邮 | 📜 怒鞭督邮 |
| 3 | 孟德献刀 | 🗡️ 孟德献刀 |
| 4 | 温酒斩华雄 | 🍶 温酒斩华雄 |
| 5 | 三英战吕布 | ⚔️ 三英战吕布 |
| 6 | 连环计 | 🌸 连环计 |
| 7 | 煮酒论英雄 | 🫖 煮酒论英雄 |
| 8 | 白马坡 | 🏹 白马坡 |
| 9 | 千里走单骑 | 🐎 千里走单骑 |
| 10 | 官渡之战 | 🔥 官渡之战 |

难度：
- 数学：参考一年级下册常见内容，含 100 以内数的组成、进退位、整十数加减、人民币、规律、排队和两步应用题。
- 语文：参考一年级下册常见内容，含语境辨字、多音字、量词、句式、标点与短文推理。
- 英语：剑桥少儿英语一级（Starters / Pre-A1）

玩法：
- 在首页选小马直接送信，或从路线选关听故事。每完成一题，小马向城门前进一段；浏览器记录最近一次行程的题号和数字、双空题的作答草稿。
- 常规题中，30 道数学题用屏幕数字键填空，不显示备选答案；10 道语文双空题按顺序点字，20 道语文题单选。英语拼错时保留开头拼对的字母。
- 每关数学、语文分开计数。该科前两题均首次提交就正确，第三题变为「小军师挑战」。首次错误给提示，同题第二次错误换成同知识点的图解基础题，答对后照常前进。撤回未提交的内容不算答错；刷新和退出后续玩保留难度，换科、换关或重玩时重新计数。
- 另有 60 道图解基础题、20 道挑战题，替换当前题，不延长每关的 8 题流程。英语不参与调节。
- 每次答对都有小马、桃子、羽扇或夸夸信送来鼓励，连续两题不重复。点「继续赶路」或领卡时，下一张卡片会配合动画入场。
- 首次提交就答对时，题目卡片弹出星星并显示连对数；连对 3 题起放出彩带，提示音随连对数升高。需要提示或换题后才答对的，仍有鼓励特效但不计星。
- 关卡星级按**整关累计首次答对的题数**计算。8 题中首次答对 0～3 题得 1 星，4～7 题得 2 星，8 题得 3 星并显示「全对通关」。首次提交完整答案时出错会影响星级，包括英语拼错；修改或撤回尚未提交的内容不影响评分。通关有彩带雨，系统开启「减少动态效果」时停止动画。
- 升级前已开始的关卡沿用原来的连对评分直到通关，新开或重玩的关卡使用累计评分。
- 适配手机与 iPad Air 5：820×1180 竖屏用双列路线，1180×820 横屏分栏展示旅途和答题区。
- 答错不扣分，自动给提示、可以重试；答对有音效
- 故事、常规题、变式题和奖励使用预先生成的中英文 MP3，按需加载。首页和答题页可以关闭自动语音，手动朗读和原有提示音仍然可用。切题会停止上一次朗读。缺少音频或播放失败时尝试浏览器朗读，效果取决于设备。
- 过关收集英雄卡，集齐 10 张通关；进度存 localStorage，无后端、无追踪

## 本地预览

```bash
cd sanguo
python3 -m http.server 8000
# 打开 http://localhost:8000
```

也可以直接双击 `index.html`（不依赖 fetch，离线可用）。

## 修改 / 增加题目

题库在 `data.js`，结构见文件顶部注释。`number` 题使用不带单位的数字字符串作为答案，单位放在 `unit`；`pair` 题用两个 `（ ）` 表示空位，`answer` 是按顺序填写的两个字组成的数组。改完后校验：

```bash
node scripts/validate.mjs
```

校验内容：id 唯一、选择题答案在选项内、拼写题单词为纯英文字母、每章数学/语文/英语题量符合要求。

首页「爸爸施工中」预告了 `data-future.js` 中的四个故事。预告只展示标题和图标，题库仍未加载，不计入通关进度。后续更新须遵守 [存档兼容规约](AGENTS.md)。

## 本地更新配音

网页只用 `audio/` 下的 MP3 和 `manifest.js`，不需要安装模型。中文题目在本地用 [Qwen3-TTS 1.7B CustomVoice](https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-CustomVoice) 的 Serena 音色生成，轻读短词，突出人物和物品。故事、英语与鼓励语沿用 [Kokoro 1.1 中文版](https://huggingface.co/hexgrad/Kokoro-82M-v1.1-zh)。两款模型均为 Apache-2.0 许可。仅核验现有音频时，安装第一组 Python 依赖即可，无需下载模型。开发环境和模型放在仓库外。

```bash
TTS="$HOME/.cache/sanguo-tts"
mkdir -p "$TTS"
uv venv --python 3.12 "$TTS/venv"
uv pip install --python "$TTS/venv/bin/python" sherpa-onnx==2.0.4 numpy lameenc==1.9.0 soundfile==0.14.0

# 要生成中文题目时安装。以下为 Linux CPU 环境，模型约 4.5 GB。
uv pip install --python "$TTS/venv/bin/python" torch==2.8.0+cpu torchaudio==2.8.0+cpu --index https://download.pytorch.org/whl/cpu
uv pip install --python "$TTS/venv/bin/python" qwen-tts==0.1.1
"$TTS/venv/bin/hf" download Qwen/Qwen3-TTS-12Hz-1.7B-CustomVoice --local-dir "$TTS/qwen/large"

# 要生成故事、英语或鼓励语时下载。
curl -fL https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/kokoro-multi-lang-v1_1.tar.bz2 -o "$TTS/model.tar.bz2"
tar -xjf "$TTS/model.tar.bz2" -C "$TTS"
```

修改题目或 `narration.js` 后，运行下面两条命令。第一条只生成缺失的音频并更新索引，可以加 `--sample` 先试四种音色。第二条检查索引和每段音频能否解码，验证时不需要模型。

```bash
HF_HUB_OFFLINE=1 "$TTS/venv/bin/python" scripts/generate-tts.py --model "$TTS/kokoro-multi-lang-v1_1" --qwen-model "$TTS/qwen/large"
"$TTS/venv/bin/python" scripts/generate-tts.py --check
```

- 中文题目按朗读文本、模型、音色和语气指令生成文件名。`--batch-size` 控制中文题目每批数量，默认 8。重新合成可能因批次或采样产生差异，请试听数字、人名、多音字、填空停顿和「把、在、对、给」等短词的连读。
- 故事用 `zm_010`，英语用 `af_maple`（`five` 用 `bf_vale`，`hot` 慢读两遍），鼓励语用 `zf_002`。`scripts/extract-tts.mjs` 处理数字、空格和多音字，`scripts/lexicon-en.txt` 补充英语读法。调整词典后需删除受影响的生成文件再生成，试听确认数字、人名和多音字后一起提交 MP3 和索引。
- 集齐英雄卡时默认播放合成祝贺语。如需换成爸爸的真人配音，把**允许公开播放**的成品放入 `audio/dad/final.mp3` 并重新生成索引。请勿提交私人原始录音或声音模型。
- `sanguo-auto-voice` 只记录自动语音偏好，独立于游戏存档。网页不调用第三方语音 API。首次在线访问不会预下载整套 MP3，离线使用请保存完整目录。

## 版本与发布

普通提交、分支推送和合并到 `main` 都不会更新线上页面。GitHub Pages 使用 GitHub Actions 发布，`github-pages` 环境只允许 `v*.*.*` 标签。保持这两项设置，避免恢复分支自动部署。

只在准备正式发布时创建新的 `v主版本.次版本.修订号` 标签。修复递增修订号，新功能递增次版本，大版本调整递增主版本。所有版本都要兼容旧存档。测试标签、预发布后缀和带前导零的版本不能发布。

### 发布前检查

使用 Node.js 24 和完整的 Git 历史。在仓库根目录执行以下命令。普通开发可直接运行 `npm test`，默认以首个线上基准 `a3e3e08` 验证升级。发布前再用已登录的 GitHub CLI 取得最近成功部署的提交。

```bash
npm ci --ignore-scripts
npx playwright install --only-shell chromium
BASE_REV=$(bash scripts/production-base.sh) && BASE_REV="$BASE_REV" npm test
```

自动测试会检查产品意图文档及入口是否存在，并从旧版生成测试存档，在同源切换到候选版本，验证数字和双空草稿、难度、连对、小马、英雄卡与解锁状态。还会逐关答题、检查重试与图解、连点、动画、减少动态效果、触控尺寸、横向溢出和语音解码。意图是否与新需求冲突仍须由开发者判断，不能依靠文件检查。`_site/` 每次测试都会重建，仅用于放置待发布文件。

发布前在 `python3 -m http.server 8000 --directory _site` 预览的版本上人工体验，并把设备和结果记录在发布说明里。

- 用手机和 iPad 横竖屏试答长题、双空和拼写题，确认题干、按键和继续按钮容易看清、点击，切题不误触。
- 试听故事、人名、数字、英语和随机鼓励，开关自动语音并快速切题，确认没有重叠或残留朗读。
- 体验答错重试、连对、领卡与退出续玩，确认动画流畅且不会遮住操作。

### 正式发布

测试和体验检查通过后，确认工作区干净且 `HEAD` 是准备发布的提交。下面以 `v1.0.0` 为例，替换为新的版本号。

```bash
git tag -a v1.0.0 -m '发布 v1.0.0'
git push origin refs/tags/v1.0.0
```

[发布工作流](.github/workflows/release.yml) 只处理新建的标签，先校验版本号，重新取得线上基准并运行全部自动测试。只有验证成功的 `_site/` 才能进入部署任务。首页底部显示发布标签，本地直接预览显示「开发版」。通过 Actions 查看结果，部署后核对首页和线上 `/version.json` 的版本号和提交。任何检查失败都保留原线上版本。修复后用新标签，回退也要在当前发布流程中恢复目标代码、重测并发布新版本，避免移动旧标签。

## 文件结构

```
index.html            页面入口
style.css             样式
data.js               常规题库与章节数据
practice.js           按章节和题位对应的图解题与挑战题，调整原题时同步维护
cheer.js              答对和过关的星星、彩带特效
data-future.js        后续章节存档（未加载）
app.js                游戏逻辑
trail.js              小马与送信驿道 SVG
scripts/validate.mjs  题库校验脚本
scripts/release-test.mjs  发布产物与浏览器回归测试
scripts/production-base.sh  查找上一次成功部署的提交
audio.js / narration.js  播放管理和配音文案
audio/                朗读索引与成品 MP3
```
