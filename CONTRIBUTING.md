# 参与贡献

谢谢你愿意一起让「抽个灵感」变得更好玩！

不需要是专业开发者：**加一张卡、改一句文案、修一个错别字，都是很棒的贡献。**

## 这个项目要解决什么

「抽个灵感」给“想用 AI 做项目，但没灵感、不知道做什么”的人使用。它**不是提示词生成器**，也不是项目生成器：它用四张随机卡牌的碰撞制造意外的联系，帮助灵感枯竭的人找到“哎，这个好像真能做”的起点。

所以写卡牌时，请记住：**给的是灵感与约束，不是完整方案或给 AI 的指令。**

## 贡献卡牌内容

所有卡牌都在 [`deck.js`](deck.js) 里，按四个维度分组：

| 维度 | 键名 | 写法 | 作用 |
| --- | --- | --- | --- |
| 做成什么 | `form` | `{ id, zh, en, fr, ru, es }` | 项目的形态或产出 |
| 解决什么 | `spark` | `{ id, zh, en, fr, ru, es }` | 一个具体的问题或生活场景 |
| 加个限制 | `constraint` | `{ id, zh, en, fr, ru, es }` | 项目边界或意外要求 |
| 限时多久 | `time` | `{ id, minutes, zh: { text, note }, en: { … }, fr: { … }, ru: { … }, es: { … } }` | 时间限制 |

### 加卡示例

```js
form: [
  // …
  {
    id: "idea-inbox",
    zh: "做一个能随手记下灵感的页面",
    en: "Build a quick-capture idea inbox page",
    fr: "Crée une page pour noter tes idées à la volée",
    ru: "Сделай страницу, чтобы быстро записывать идеи",
    es: "Haz una página para apuntar ideas al vuelo",
  },
],
```

注意：

- `id` 只能用小写英文字母、数字和连字符（如 `idea-inbox`），同一维度内不能重复。
- **`id` 一旦发布就不要再改**：收藏夹只记录 `id`，改了会导致旧收藏失效。
- 五种语言必须同时填写，意思保持一致；界面文案在 [`i18n.js`](i18n.js) 中维护。

### 限时卡的格式

```js
time: [
  {
    id: "25-min",
    minutes: 25,
    zh: { text: "25 分钟", note: "一次专注冲刺" },
    en: { text: "25 min", note: "One focus sprint" },
    fr: { text: "25 min", note: "Un sprint de concentration" },
    ru: { text: "25 мин", note: "Один рывок концентрации" },
    es: { text: "25 min", note: "Un sprint de concentración" },
  },
  {
    id: "unlimited",
    minutes: null,
    zh: { text: "不限时", note: "做到能发给朋友用" },
    en: { text: "No limit", note: "Until you'd share it with a friend" },
    fr: { text: "Sans limite", note: "Jusqu'à pouvoir l'envoyer à un ami" },
    ru: { text: "Без лимита", note: "Пока не отправишь другу" },
    es: { text: "Sin límite", note: "Hasta que se lo enviarías a un amigo" },
  },
],
```

- `text`：显示在卡牌和灵感句子里，例如 `25 分钟`。
- `note`：显示在卡牌上的小字说明，可留空字符串。
- `minutes`：必须是非负数字或 `null`（不限时）；`null` 会自动禁用计时器。
- 时间卡片的 `id` 也要稳定且唯一。

### 各语言的句子模板

页面会把四张卡拼成一句话。为了让任意组合都通顺，写卡时请对照模板：

| 语言 | 模板（由 `app.js` 自动拼接，请勿把标点写进卡牌） |
| --- | --- |
| 中文 | `{form}，解决「{spark}」。限制：{constraint}。{time}。` |
| English | `{form}. Problem: “{spark}”. Rule: {constraint}. {time}.` |
| Français | `{form}. Problème : « {spark} ». Règle : {constraint}. {time}.` |
| Русский | `{form}. Проблема: «{spark}». Правило: {constraint}. {time}.` |
| Español | `{form}. Problema: «{spark}». Regla: {constraint}. {time}.` |

因此：

- **form**：一个项目形态或产出，开头首字母按该语言习惯大写，**末尾不要加句号**；例如「做一个单页小工具」「写一个小脚本」。
- **spark**：一个具体的生活问题或场景，写成自然的句子或短语；引号（`「」` / `“”` / `« »`）由程序自动添加，**自己不要加引号**，末尾不要加句号。
- **constraint**：一个独立的限制或要求，**末尾不要加句号**；尽量只描述边界、交互、规模或意外要求，不要写成完整技术方案或给 AI 的具体指令。
- **time**：由 `minutes` 驱动计时；`text` 会自动代入 `{time}`，无时限时使用 `i18n.js` 中的 `timeUnlimited` 文案。
- 法语、俄语、西班牙语的引号和句子分隔符由界面文案决定，不要手动改动空格或标点。

### 写卡牌文案的小原则

1. **短、具体、有画面感**：一张卡只抛出一个词或一个场景，别写成需求文档。
2. **能激发联想，而不是给出答案**：最好的卡牌让人看完会在脑子里自动冒出“一个能……的页面/脚本”。不要写完整的实现步骤、功能清单或提示词。
3. **限制要有张力**：可以是有趣的边界（只能用一个文件、只能有 3 个输入、必须有一个让人会心一笑的细节），而不是空泛的“做好看一点”。
4. **适合任何小项目**：同一条限制尽量能搭配网页、脚本、小游戏等不同形态；如果实在难套用，用更中性的说法。
5. **面向想做 AI 项目的新手**：不默认读者会写代码，尽量不使用生僻技术术语；需要时用普通词描述。
6. **不重复**：添加前先搜一下有没有意思相近的卡；同义改写不算新卡。
7. **五种语言一一对应**：不要漏翻，也不要机翻后不检查；保持语气自然，长度适合卡牌和分享图。
8. **友好、安全**：不包含广告、联系方式、隐私信息、歧视、暴力、惊吓或让人不适的内容；不要使用未授权的他人作品原文。
9. **原创或公共领域**：贡献的文案默认以 CC0 1.0 发布；不要搬运有版权保护的句子或整段列表。

### 添加新语言

如果你愿意加入新的语言（例如日语、韩语、德语……），需要同步修改四处：

1. `deck.js`：为四个维度添加语言标签，并给每张卡补充该语言字段。
2. `i18n.js`：复制一个完整的语言区块，翻译全部界面键（日期使用 `app.js` 中的 `LOCALE_BY_LANG`）。
3. `index.html`：在 `#lang-switch` 里加一个 `.lang-btn[data-lang]` 按钮。
4. `app.js`：把语言代码加入 `SUPPORTED_LANGS` 和 `LOCALE_BY_LANG`；确认该语言的四段拼接模板可以正常组合，并检查标题、卡片按钮在手机宽度下不溢出（必要时在 `style.css` 中为该语言调整标题字号）。

新语言最好先开一个 Issue 讨论，避免翻译到一半与已有 PR 冲突。

### 同步 AI Skill 数据

仓库里的 `skills/draw-an-idea/` 是一个不依赖模型或平台的通用 Agent Skill，其中的 `data/deck.<lang>.json` 由 `deck.js` 生成。每次修改 `deck.js` 后运行：

```bash
node scripts/sync-skill-deck.mjs
```

不要手动编辑 `skills/draw-an-idea/data/` 下的生成文件，否则校验脚本会报不一致。

## 贡献代码或设计

- 保持纯静态、零构建依赖：请继续使用原生 HTML / CSS / JavaScript，不引入需要安装步骤的框架或外部资源。
- 页面应继续支持直接双击 `index.html` 离线使用（所以不能依赖 `fetch` 读取本地数据；数据以 `<script>` 方式加载）。
- 交互和文案改动尽量保持简洁、清晰，照顾手机屏幕，并确保五种语言的布局都不溢出。
- 不添加追踪、统计、广告或任何向外部发送数据的逻辑。
- 如果改动较多，欢迎先开一个 Issue 说明想法，再提 PR。
- **AI Skill 保持通用**：`skills/draw-an-idea/` 只能包含纯 Markdown、JSON 和标准库脚本，不写死任何模型、API 或特定客户端；不依赖网络。Node.js 与 Python 脚本的参数和输出结构要保持一致。修改抽卡规则时，同时更新 `SKILL.md`、`references/examples.md` 和两个脚本。

## 本地检查

1. 双击打开 `index.html`（或运行 `python -m http.server 8000`）。
2. 检查以下操作是否正常：
   - [ ] 页面加载后出现四张牌和一句完整的项目灵感
   - [ ] 「换一张」只替换对应卡牌；「再撞一组」保留已锁定的卡
   - [ ] 锁定后「换一张」不可用，解锁后恢复
   - [ ] 「全部解锁」可以清除所有锁定状态
   - [ ] 「今日一签」同一天内重复点击不会变出不同的牌，换语言后仍是同一组
   - [ ] 计时器可以开始、暂停、继续、重置；「不限时」时禁用计时
   - [ ] 切换语言后界面、卡牌、提示文案都更新；刷新后仍记住语言选择
   - [ ] 计时进行中切换语言，计时不会重置或中断
   - [ ] 收藏、载入、删除在刷新页面后仍然有效；切换语言后收藏显示为当前语言
   - [ ] 「复制灵感」「复制链接」和「保存为图片」在每种语言下都能正常工作；分享链接打开后是同一组卡牌，分享图文字不溢出
   - [ ] 在五种语言下，手机宽度都没有横向滚动、卡片按钮不挤压或溢出，手机首屏能尽快看到灵感内容
3. 如果你是修改 `deck.js`，再检查每种语言有没有错别字、漏翻和重复，以及随机抽几组读起来是否通顺、有启发。
4. 如果修改了界面文案，确认 `i18n.js` 中五种语言的键完全一致。
5. 运行内容校验脚本（需要 Node.js 18+）：

   ```bash
   node scripts/validate.mjs
   ```

   GitHub Actions 会在每次 Push 和 PR 时自动运行同一项检查。

6. 如果改动了 AI Skill，再单独试一下两个抽卡脚本（结果应各有 4 张牌，且包含 `combo` 字段）：

   ```bash
   node skills/draw-an-idea/scripts/draw.mjs --lang zh --seed check
   python3 skills/draw-an-idea/scripts/draw.py --lang fr --categories spark --exclude vocabulary-habit --seed check
   ```

   重点确认：`--lang` 五种语言都能用、`--categories` 只返回指定维度、`--exclude` 不会返回被排除的 ID、两种语言的抽卡脚本行为一致。

## 提交 PR

- 一个 PR 尽量只做一件事：加卡就只加卡，改样式就只改样式。
- 标题写清楚改了什么，例如 `feat: 添加 10 张学生生活问题卡`、`fix: 修复手机上计时器溢出`。
- 说明里可以写一句「已按清单检查」，有截图更好。

## 许可

提交贡献即表示你同意：

- 卡牌文案（`deck.js` 与 Skill 数据，含五种语言）和示例灵感按 **CC0 1.0** 发布；
- 代码、界面文案（`i18n.js`）、AI Skill 说明与脚本（`skills/draw-an-idea/`）和文档修改按项目的 **MIT** 许可证发布。

谢谢你让更多人在今晚抽到一张好牌。
