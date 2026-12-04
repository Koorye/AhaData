# AhaData Group — group hub

AhaData Group 团队主页：**Aha Data for Aha Moment**，以及我们相信的 **human + robot 无缝对齐**。
HumanCOIN / RoboCOIN 作为两个 highlight；Research、Member、Partners 是独立页面。
**Vue 3 + TypeScript + Vite**，沿用 HumanCOIN 项目页的纸面设计语言。

## 页面结构

```
/                  Loading cover — Aha Data for Aha Moment.
                   Observe → z → Act with rotating orbit
                   01 Highlight — HumanCOIN + RoboCOIN
/research.html     01 Data（HumanCOIN / RoboCOIN 详细说明）
/member.html       03 Member（两位负责人）
/partners.html     04 Partners（Universities / Companies）
Footer             品牌 + HumanCOIN / RoboCOIN / GitHub
```

- 首页是一个完整 cover：slogan + Observe/Intent/Act 视觉带 + Highlight；不放 Data / Member / Partners 的完整内容。
- 首次进入首页时，先在**正常位置**显示 cover 视觉：只有 AI 假人、机器人、直线轨道和 z 环，不显示标题、导航和底部内容。完成后在 sessionStorage 记标记；只有从 Research / Member / Partners 返回首页时才直接显示文字、不重播加载。直接进入首页或刷新仍会播放加载。
- 三个同心环在 0.12s / 0.42s / 0.72s 逐个出现，每环各有一个发光点旋转。
- 图片和字体就绪后，标题、标签、导航、底部数据和 Highlight 淡入；视觉不移动、不缩放，一直在最终位置；滚动解锁。
- 最终 cover 不再强制 100vh，高度由内容决定（1440 约 620px），避免上下大面积留白。
- Research 只保留 Data；Impact、下载趋势、登记地图和使用清单已移除。
- 导航为 **Home / Research / Member / Partners**；品牌标也回首页。
- MPA 站内跳转先覆盖一层纸色 veil，约 170ms 后导航；新页面 body 做 200ms 淡入，避免白屏闪烁。
- 支持 Speculation Rules 的浏览器会在 hover 时预渲染 Research / Member / Partners，点击时更快。
- `html { scrollbar-gutter: stable; }`，避免不同页面滚动条出现/消失导致正文和导航横向抖动。
- 导航背景按当前滚动位置在 cover 顶部蓝与 paper 之间插值，滚出 cover 后落到 paper。
- Highlight 沿用 Data 的左右交替布局：一段文字 + 一张横向画面 + 三个数字。

## 技术选择

- **Vue 3 `<script setup>` + TS + Vite 6**，无 UI 框架、无路由库；样式用 tokens + scoped CSS。
- **Vite MPA**：`research.html`、`member.html`、`partners.html` 都有独立静态 title/description。
- **自托管字体**：Jost（正文）与 Montserrat（字标），中文回退系统 CJK。
- **深浅色 + 中英双语**：`useTheme` / `useI18n`。
- `pnpm-workspace.yaml` 允许 esbuild 的安装脚本，保证 CI / 干净安装可构建。

## 运行

需要 Node 20+ 与 pnpm。

```bash
pnpm install
pnpm dev       # http://127.0.0.1:5180
pnpm build     # vue-tsc --noEmit && vite build → dist/
pnpm preview   # 预览 dist/
```

## 目录

```
index.html                     首页（slogan / belief / highlight）
research.html                  Research（Data）
member.html                    Member
partners.html                  Partners
src/
  main.ts                      initTheme / initSeo / v-reveal / mount
  App.vue                      Cover（loading）→ Highlight
  content.ts                   全部双语文案
  pages/                       PageShell / ResearchPage / MemberPage / PartnersPage
  *-main.ts                    research / member / partners 的 MPA entry
  components/                  SiteNav, SectionHead, CorpusText
  sections/                    Cover, Highlight, Corpora, People, Partners, SiteFooter
  composables/                 useI18n, useTheme, useReveal, useScrollSpy, useSeo
  styles/                      tokens.css, base.css
  assets/fonts/                jost / montserrat variable woff2
public/
  img/                         标志、Data 说明图、logo
  favicon.svg
  .nojekyll
vite.config.ts                 base: './' + 4 个 HTML entry
```

## 内容

- **首页 slogan**：`SLOGAN`
- **What we believe**：`BELIEF`；视觉带为 `observe → z → act`，左右用 AI 生成的假人 / 机器人图，中间是一个时钟节点。封面结构在 `CoverSection.vue`。
- **Highlight**：`HIGHLIGHT`；两个项目页读 `HUMAN_COIN` / `ROBO_COIN`
- **Research**：`DATA_HEAD` + `HUMAN_COIN` / `ROBO_COIN`
- **Member**：`PEOPLE`
- **Partners**：`PARTNERS`

首页组件：

- `src/sections/CoverSection.vue`（slogan + belief + loading）
- `src/sections/HighlightSection.vue`

独立页面由 `src/pages/PageShell.vue` 组合已有 section；`SiteNav` 用 `active` prop 标记当前页。

## 设计

- 颜色、字号、间距、圆角、动效时长全部来自 `tokens.css`；强调色是低饱和雾蓝 / 灰青 / 燕麦。
- 首页 cover：大字号 slogan + `Observe → z → Act` 视觉带（左侧无眼假人、右侧机器人、中央 z/clock）。
- 加载和完成后视觉都在正文宽度内，左右图与正文对齐，不贴屏幕边缘；中间是一条完全水平的 Observe–z–Act 线。
- 运动由 rAF 驱动：光点从 human 一侧出发，缓入 z，停顿后再加速射向 robot；时间轴扫描线与光点同步。
- 每环的入射 / 出射时刻直接从主光点与圆环左右交点的位置反解；主光点到达环左缘时才分出顺 / 逆时针两个光点，到环右缘时两边正好汇合并闪光。resize 时重新测量环半径与轨道宽度。
- 主光点与时间轴光点带拖尾；外圈 2px、中圈 1.5px、内圈 1px。`prefers-reduced-motion` 下停止并隐藏运动光点。
- 加载期间锁定滚动时按滚动条实际宽度给 body 补 padding，文字出现、滚动恢复时图片不会横向位移。
- 顶部是 slogan、What we believe、右侧 belief statement；底部是 HumanCOIN / RoboCOIN 指标、caption 和 Highlight 入口。
- Highlight 的图片不带框，文字在图片外；使用论文封面图，hover 恢复原色，不放大。
- Research 的 Data 图片同样无框；hover 恢复原色，不放大。
- Member 无头像、无卡片框；Partners 是一排三个的 logo 网格，名字在 logo 右侧；logo 和名称字号都放大了。
- Masthead 是全宽 header，品牌与页面链接靠左，GitHub / 主题 / 语言靠右。
- 页脚只保留 HumanCOIN / RoboCOIN / GitHub。

## 部署

```bash
pnpm build
# 把 dist/ 发布到 GitHub Pages 的 gh-pages 分支（或任意静态托管）
```

- `base: './'`，放在 `/AhaData/` 这类子路径下不用改配置。
- `public/.nojekyll` 已加。
- 线上：https://koorye.github.io/AhaData/

## 素材来源

- BAAI 标志来自公开项目页。
- Data 说明图由 HumanCOIN / RoboCOIN 项目资料提供。
- Highlight 使用 HumanCOIN / RoboCOIN 论文封面图，与 Research 的 Data 图一致；项目名称使用透明底 wordmark 图。
- 封面左侧假人和右侧机器人使用 AI 生成的独立素材（`public/img/cover-mannequin.jpg` / `cover-robot-ai.jpg`）。
- Highlight 项目 wordmark：`public/img/humancoin-wordmark.png` / `robocoin-wordmark.png`。
- 合作方名单与 logo 来自 HumanCOIN / RoboCOIN 项目页的公开合作标识。
- Jost / Montserrat 为 SIL Open Font License，woff2 取自 HumanCOIN 仓库。
