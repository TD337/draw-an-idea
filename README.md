# 抽个灵感 · Draw an Idea

> 给“想用 AI 做项目，但没灵感、不知道做什么”的人：抽四张牌，把四个不相关的词撞成一个让你想动手的小项目。

支持 **中文 / English / Français / Русский / Español** 五种语言，右上角一键切换。

在线体验：<https://td337.github.io/draw-an-idea/> · 源码：<https://github.com/TD337/draw-an-idea>

![抽个灵感页面截图](docs/screenshot.png)

灵感枯竭的时候，最难的不是“不会用 AI”，而是“根本不知道要做什么”。

「抽个灵感」用随机组合的约束代替空白大脑：**做成什么 × 解决什么 × 加个限制 × 限时多久**，把四个不相关的词撞在一起，让大脑自动寻找它们之间的联系。它不是提示词生成器，也不会替你完成项目——它只负责抛出一个让你觉得“哎，这个好像真能做”的灵感火花。

## English

Draw an Idea is a tiny static web app for people who want to build something with AI but have no idea where to start. Draw four cards — a project form, a real-life problem, a constraint, and a time limit — and collide them into a small project idea that makes you think, “Wait, I could actually build that.”

Live demo: <https://td337.github.io/draw-an-idea/>

- Five languages: 中文 · English · Français · Русский · Español
- Lock cards you like, reroll the rest, try the daily draw, or keep favorites
- Copy an idea, share a permalink to the exact combination, or save a share image
- Ships a portable Agent Skill (`skills/draw-an-idea/SKILL.md`) with per-language decks and Node.js / Python draw scripts
- Zero dependencies, works offline, no backend, no tracking
- Code under MIT; card content under CC0

Open `index.html` to run it, or deploy it with GitHub Pages. See [CONTRIBUTING.md](CONTRIBUTING.md) to add cards or languages.

## 为什么是随机组合？

- 空白画布让人焦虑，限制反而让人开始。
- 越不搭的组合，越可能逼出意想不到的点子；如果抽到一组特别顺的组合，就把它收藏起来。
- 项目很小、限制很具体，灵感不会停留在“以后再说”。

## 怎么玩

1. 打开页面，抽四张牌，得到一句“项目灵感”。
2. 喜欢哪个词就点「锁定」，它会留在原处；不喜欢的点「换一张」，或者点「再撞一组」换掉所有没锁的牌。
3. 多换几组，直到有一组让你心里一动。
4. 有感觉就点「收藏这个灵感」「复制灵感」「复制链接」或「保存为图片」；想偷懒就点「今日一签」，每天固定一组（同一天内每次打开都一样）。
5. 想给灵感加点紧迫感，可以按下内置计时器，先试一个小实验或做一个第一版。

> 灵感不必等，多撞几次总会有的。

## 功能

- **五语切换**：中文 / English / Français / Русский / Español；界面、卡牌、计时器、收藏和分享图都会跟着切换，并记住你的选择
- **四维抽卡**：32 种「做成什么」× 40 种「解决什么」× 40 种「加个限制」× 8 种时限，组合出 40 多万种灵感
- **锁卡与单张重抽**：保留最想要的词，其他随便换
- **今日一签**：根据日期生成，同一天抽到同一组，换语言也不会变
- **内置计时器**：自动匹配抽到的时间，支持暂停、继续、重置；切换语言不会打断计时
- **收藏夹**：保存在浏览器本地，只记录卡牌 ID；切换语言后收藏会自动显示成当前语言，可一键载入、复制、删除
- **分享链接**：当前组合会写进地址栏；复制链接发给朋友，对方打开后看到同一组卡牌，并自动显示成对方选择的语言
- **复制灵感 / 分享图**：一键复制当前灵感，或生成 1080 × 1440 的灵感图片，按当前语言排版
- **通用 AI Skill**：同一套卡牌也打包成标准 Agent Skill（`skills/draw-an-idea/`），任何支持 SKILL.md 的 AI 都可以直接加载，不绑定模型或平台
- **零依赖、纯静态、无追踪**：双击 `index.html` 就能离线使用；没有后端、没有账号、不收集数据
- **移动端适配**：手机、平板、电脑都能用；尊重「减少动态效果」系统设置

### 多语言

![English interface](docs/screenshot-en.png)

第一次打开时会根据浏览器语言自动选择；也可以随时点右上角的语言切换。五个语言版本的名字分别是：抽个灵感、Draw an Idea、Pioche une idée、Вытяни идею、Saca una idea。

### 分享图示例

![分享图示例](docs/share-example.png)

点「保存为图片」会得到一张 1080 × 1440 的灵感卡片，可以直接发到社交平台或班级群。

## 适合谁

- **想用 AI 做项目的人**：一直想动手，却不知道做什么；抽几组，让四个随机词帮你打开思路。
- **学生**：课间 10 分钟、一节课 45 分钟都可以用来碰撞出一个练习项目。适合编程启蒙、社团活动、创客课或班会破冰。
- **独立开发者与创作者**：想找点新方向、新玩具、新工具练手，或者只是需要一点意外的输入。
- **非中文使用者**：英语、法语、俄语、西班牙语都可以直接使用，也欢迎帮忙改进翻译。

## AI Skill（跨平台通用）

网站的核心也被打包成了一个通用的 **Agent Skill**。完整的简介、FAQ 与标签见 [`skills/draw-an-idea/README.md`](skills/draw-an-idea/README.md)。

```text
skills/draw-an-idea/
├── SKILL.md              # 标准 Agent Skill：抽卡规则、引导流程、语气与边界
├── data/
│   ├── deck.zh.json      # 每种语言一份 120 张牌的完整卡组
│   ├── deck.en.json
│   ├── deck.fr.json
│   ├── deck.ru.json
│   └── deck.es.json
├── scripts/
│   ├── draw.mjs          # Node.js 抽卡脚本
│   └── draw.py           # Python 3 抽卡脚本（同参数、同 JSON 输出）
└── references/
    └── examples.md       # 示例对话，帮助 AI 掌握节奏
```

这个 Skill 不只是“把卡组丢给 AI”，而是教 AI 怎么当一个**灵感陪跑者**：

- 不直接丢出一堆项目点子，也不写提示词或完整方案
- 先抽四张牌，把卡片原文交给用户看
- 让用户自己决定锁定哪张、换掉哪张
- 用少量、一次一个的问题，引导用户说出自己的联想
- 当用户眼睛一亮时，帮他把想法收束成一句话，然后停下来

### 跨平台兼容

- 只有 `SKILL.md` + JSON + 标准库脚本，**不依赖任何模型、API 或平台专用工具名**
- 有 Node.js 18+ 时运行 `node scripts/draw.mjs`；有 Python 3 时运行 `python3 scripts/draw.py`；两者输出相同的 JSON 结构
- 两者都没有、但 AI 能读文件时：直接读取 `data/deck.<lang>.json` 并在需要的分类里均匀随机抽取
- 连文件也读不到时：Skill 会要求用户提供四个随机词（或从身边随便一页取四个词），代替卡牌继续同样的碰撞流程，而不是假装有卡组
- 内置中文、English、Français、Русский、Español 卡组；其他语言会让 AI 使用英文卡牌并自然翻译

### 怎么使用

1. 把整个 `skills/draw-an-idea/` 目录复制到你使用的 AI 客户端的 skills 目录，或按该客户端的 Skill 导入方式上传。
2. 如果客户端不支持 Skill 目录，也可以把 `SKILL.md` 放进系统提示/自定义指令，并把 `data/` 和 `scripts/` 作为附件一起提供。
3. 然后直接对 AI 说：

   > 我没灵感，想用 AI 做点东西。

   或：

   > 我想给班级做点有用的工具，但不知道做什么。

卡片数据由 `deck.js` 生成。修改卡牌后运行 `node scripts/sync-skill-deck.mjs` 同步 Skill 数据。

## 本地运行

下载或 clone 本项目后，直接双击 `index.html` 即可，完全离线可用。

如果想用本地服务器预览：

```bash
python -m http.server 8000
```

然后打开 <http://localhost:8000>。

检查卡牌数据、五种语言文案、Skill 数据是否完整（同时会试跑 Skill 的 Node 抽卡脚本）：

```bash
node scripts/validate.mjs
```

修改 `deck.js` 后，记得同步 Skill 的按语言卡组：

```bash
node scripts/sync-skill-deck.mjs
```

`复制链接` 需要站点运行在 `http://` 或 `https://` 下（例如本地服务器或 GitHub Pages）；直接双击本地 HTML 文件时，会提示部署到线上后使用。

## 发布到 GitHub Pages

1. 在 GitHub 新建一个仓库，例如 `draw-an-idea`。
2. 在本地初始化并推送本项目：

   ```bash
   git init
   git add .
   git commit -m "feat: 抽个灵感初版"
   git branch -M main
   git remote add origin https://github.com/<你的用户名>/draw-an-idea.git
   git push -u origin main
   ```

3. 打开仓库的 **Settings → Pages**，在 **Build and deployment** 里选择：
   - Source：`Deploy from a branch`
   - Branch：`main` / `/ (root)`
4. 保存后等待一两分钟，访问 `https://<你的用户名>.github.io/draw-an-idea/`。

> 仓库改名后，页面地址里的路径也要跟着改；如果绑定自定义域名，直接在 Pages 设置里配置即可。

## 参与贡献

卡牌都在 [`deck.js`](deck.js) 里。每张卡有稳定的 `id` 和五种语言，例如：

```js
cards: {
  form: [
    {
      id: "single-html-tool",
      zh: "做一个只有一个 HTML 文件的小工具",
      en: "Build a tiny tool that fits in one HTML file",
      fr: "Crée un petit outil qui tient dans un seul fichier HTML",
      ru: "Сделай небольшой инструмент в одном HTML-файле",
      es: "Haz una herramienta pequeña que quepa en un solo archivo HTML",
    },
    // 新卡需要同时补齐 zh / en / fr / ru / es
  ],
},
```

限时卡的格式：

```js
cards: {
  time: [
    {
      id: "15-min",
      minutes: 15,
      zh: { text: "15 分钟", note: "先试一个小实验" },
      en: { text: "15 min", note: "Try a tiny experiment first" },
      fr: { text: "15 min", note: "D'abord une petite expérience" },
      ru: { text: "15 мин", note: "Сначала небольшой эксперимент" },
      es: { text: "15 min", note: "Primero un pequeño experimento" },
    },
    // minutes: null 表示不限时
  ],
},
```

界面文案在 [`i18n.js`](i18n.js) 中，AI Skill 在 [`skills/draw-an-idea/`](skills/draw-an-idea/) 中。修改卡牌后运行 `node scripts/sync-skill-deck.mjs` 同步 Skill 数据；提交 PR 时，GitHub Actions 会自动运行 [`scripts/validate.mjs`](scripts/validate.mjs)，检查卡牌 ID、五种语言、界面文案和 Skill 数据是否完整。也可以提 Issue 或 PR 改进交互、样式、翻译和卡牌文案，或者 fork 成自己的主题卡组（课堂版、写作版、周末项目版……）。详细规则见 [`CONTRIBUTING.md`](CONTRIBUTING.md)。

## 项目结构

```text
.
├── index.html          # 页面结构
├── style.css           # 样式与响应式布局
├── app.js              # 抽卡、锁定、计时、收藏、分享图、语言切换逻辑
├── deck.js             # 五语卡牌数据（社区贡献入口）
├── i18n.js             # 五语界面文案
├── favicon.svg         # 网站图标
├── .nojekyll           # 让 GitHub Pages 直接按静态站点发布
├── skills/
│   └── draw-an-idea/   # 跨平台通用 AI Skill（SKILL.md + 卡组 + 抽卡脚本）
├── scripts/
│   ├── validate.mjs       # 零依赖内容校验脚本
│   └── sync-skill-deck.mjs # 从 deck.js 同步 Skill 卡组数据
├── .github/
│   └── workflows/
│       └── validate.yml # PR 自动校验
├── docs/
│   ├── screenshot.png     # 中文页面截图
│   ├── screenshot-en.png  # 英文页面截图
│   └── share-example.png  # 分享图示例
├── CONTRIBUTING.md     # 贡献指南
├── LICENSE             # 代码许可证：MIT
└── LICENSE-CONTENT     # 卡牌内容许可证：CC0 1.0
```

## 设计原则

- **只给灵感火花，不替人写提示词、不替人完成作品**：这里没有“一键生成项目”或 AI 提示词，动手的人始终是你。
- **让限制激发而不是限制死**：每张卡都应该让没有专业知识的人也能立刻开始，尽量不需要昂贵材料或专业设备。
- **低门槛**：普通创作者、学生、第一次想试 AI 做项目的人都能直接玩。
- **轻量、私密**：不登录、不上传、不统计；收藏数据只存在你自己的浏览器里。
- **内容与代码分离**：不会写代码也能只改 `deck.js` / `i18n.js` 贡献新卡和文案。

未来可以继续做：打印版卡牌、更多语言与主题卡包、课堂/工作坊模式、更多无障碍优化。欢迎在 Issue 里补充你的想法。

## 许可证

- **代码与 Skill**（`index.html`、`style.css`、`app.js`、`i18n.js`、`skills/` 等）：[MIT](LICENSE)
- **卡牌内容**（`deck.js` 及 Skill 数据中五种语言的全部卡牌文案及示例灵感）：[CC0 1.0](LICENSE-CONTENT)，可随意复制、改编、商用，无需署名

「抽个灵感」这个名字和卡牌玩法来自本项目贡献者；更名或改编后，保留一份对本项目的链接会让后来的人更容易找到原版，但这只是礼貌请求，不是许可条件。
