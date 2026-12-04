# AhaData Group — group hub

AhaData Group 团队主页：**Aha Data for Aha Moment**，以及我们相信的 **human + robot 无缝对齐**。
HumanCOIN / RoboCOIN 作为两个 highlight；Research、Member、Partners 是独立页面。
**Vue 3 + TypeScript + Vite**，沿用 HumanCOIN 项目页的纸面设计语言。

## 页面结构

```
/                  Aha Data for Aha Moment.
                   01 What we believe — One signal. Two bodies.
                   02 Highlight — HumanCOIN + RoboCOIN
/research.html     01 Data（HumanCOIN / RoboCOIN 详细说明）
/member.html       03 Member（两位负责人）
/partners.html     04 Partners（Universities / Companies）
Footer             品牌 + HumanCOIN / RoboCOIN / GitHub
```

- 首页只负责 slogan、belief、highlight；不放 Data / Member / Partners 的完整内容。
- Research 只保留 Data；Impact、下载趋势、登记地图和使用清单已移除。
- 导航为 **Research / Member / Partners**；品牌标回首页。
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
  App.vue                      Slogan → Belief → Highlight
  content.ts                   全部双语文案
  pages/                       PageShell / ResearchPage / MemberPage / PartnersPage
  *-main.ts                    research / member / partners 的 MPA entry
  components/                  SiteNav, SectionHead, CorpusText
  sections/                    Slogan, Belief, Highlight, Corpora, People, Partners, SiteFooter
  composables/                 useI18n, useTheme, useReveal, useScrollSpy, useSeo
  styles/                      tokens.css, base.css
  assets/fonts/                jost / montserrat variable woff2
public/
  film/                        Highlight hover 影片与 poster
  img/                         标志、Data 说明图、logo
  favicon.svg
  .nojekyll
vite.config.ts                 base: './' + 4 个 HTML entry
```

## 内容

- **首页 slogan**：`SLOGAN`
- **What we believe**：`BELIEF`；桥接线使用 `HERO.intent` / `HERO.protocol` / `HERO.action`
- **Highlight**：`HIGHLIGHT`；两个项目页读 `HUMAN_COIN` / `ROBO_COIN`
- **Research**：`DATA_HEAD` + `HUMAN_COIN` / `ROBO_COIN`
- **Member**：`PEOPLE`
- **Partners**：`PARTNERS`

首页组件：

- `src/sections/SloganSection.vue`
- `src/sections/BeliefSection.vue`
- `src/sections/HighlightSection.vue`

独立页面由 `src/pages/PageShell.vue` 组合已有 section；`SiteNav` 用 `active` prop 标记当前页。

## 设计

- 颜色、字号、间距、圆角、动效时长全部来自 `tokens.css`；强调色是低饱和雾蓝 / 灰青 / 燕麦。
- 首页：大字号 slogan → 一条 `Human intent → One protocol → Robot action` 的 belief 桥接线 →
  HumanCOIN / RoboCOIN 左右交替的 highlight。
- Highlight 的图片不带框，文字在图片外；hover 时在图片内播放 muted film。
- Research 的 Data 图片同样无框；hover 恢复原色，不放大。
- Member 无头像、无卡片框；Partners 是一排四个的 logo 网格，名字在 logo 右侧。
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
- Highlight 使用项目影片的 poster；HumanCOIN 的 L3 左侧视角片段与 RoboCOIN overview 片段，
  截取 6s / 5s，静音循环，自托管在 `public/film/`。
- 合作方名单与 logo 来自 HumanCOIN / RoboCOIN 项目页的公开合作标识。
- Jost / Montserrat 为 SIL Open Font License，woff2 取自 HumanCOIN 仓库。
