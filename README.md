# AhaData Group — group hub

以 [HumanCOIN 项目页](https://flagopen.github.io/HumanCOIN/) 的设计语言做的团队首页：
顶部是团队封面（**A team for human and robot data.** + 两位负责人）和 **HumanCOIN ↔ RoboCOIN** 轴，
下面数据、影响、成员、合作四节。
**Vue 3 + TypeScript + Vite**，结构参照 `/home/baai/Projects/HumanCOIN-homepage`。

## 页面结构

```
Hero       A team for human and robot data.
           The group · Guocai Yao / Shihan Wu
           Human · Physiological  ←→  Real robot · Physical
           双联静帧 + Human intent → One protocol → Robot action 桥接线
01 Data    HumanCOIN / RoboCOIN 两张详细卡
02 Impact  RoboCOIN / HumanCOIN 下载趋势 + 登记地图 + VLA / WAM / WM / Benchmark 精选 + 完整清单
04 Member  两位负责人（无头像）
05 Partners  Universities → Companies，logo 网格，一排四个
Footer     品牌 + HumanCOIN / RoboCOIN / GitHub
```

- 封面先回答“这是谁”，再进入数据：团队名、mission、两位负责人和 Member 入口都在
  首屏；HumanCOIN / RoboCOIN 的轴仍保留，作为团队正在做的事。
- HumanCOIN 与 RoboCOIN 在一条轴上：左侧是人的生理侧（gaze、sEMG、EEG），
  右侧是真机的物理侧（双臂轨迹、平台、任务）。
- 全站使用同一张纸面底色，不再做白色 / 浅蓝 section 交替；分隔只靠细线。

## 技术选择

- **Vue 3 `<script setup>` + TS + Vite 6**，无 UI 框架、无路由库；样式用 tokens + scoped CSS。
- **Usage 是 Vite MPA**：`usage/index.html` 有独立静态 title/description，深链接天然可用。
- **自托管字体**：Jost（正文）与 Montserrat（字标），中文回退系统 CJK。
- **深浅色 + 中英双语**：`useTheme` / `useI18n`，与 HumanCOIN 的交互一致。

## 运行

需要 Node 20+ 与 pnpm。

```bash
pnpm install
pnpm dev       # http://127.0.0.1:5180
pnpm build     # vue-tsc --noEmit && vite build → dist/
pnpm downloads:sync  # 手动刷新下载快照（每日 Action 也会自动执行）
pnpm preview   # 预览 dist/
```

### 下载数据每日同步

`.github/workflows/sync-downloads.yml` 每天 **09:17（Asia/Shanghai）** 自动：

1. 从 RoboCOIN / HumanCOIN stats API 拉取最新累计下载序列
2. 更新 `src/data/download-trends.json`
3. 若快照有变化，提交回 `main`
4. 重新构建并更新 `gh-pages`

也可以在 Actions 页面手动 `Run workflow`。首次部署后无需每天手动 sync。

## 目录

```
index.html                     首页（静态 head + #app）
usage/                         完整使用清单（MPA）
  index.html
src/
  main.ts                      initTheme / initSeo / v-reveal / mount
  App.vue                      Hero → Data → Impact → Member → Partners
  content.ts                   首页全部双语文案（唯一文案来源）
  UsagePage.vue                /usage/ 完整清单页
  data/impact.ts               下载趋势、地图图例、精选工作
  data/download-trends.json    API 生成的下载序列（构建时静态使用）
  data/usage.ts                82 条使用记录
scripts/fetch-download-trends.mjs 从两个 stats API 生成下载序列
public/film/                   Hero hover 影片（5–6s 静音循环）与 poster
  components/                  SiteNav, SectionHead, CorpusText, TrendLine
  sections/                    Hero, Corpora, Impact, Member, Partners, SiteFooter
.github/workflows/             每日下载同步与 gh-pages 部署
  composables/                 useI18n, useTheme, useReveal, useScrollSpy, useSeo
  styles/                      tokens.css, base.css
  assets/fonts/                jost / montserrat variable woff2
public/
  img/                         BAAI 标志、HumanCOIN 封面、RoboCOIN 字标
  favicon.svg
  .nojekyll
vite.config.ts                 base: './' + 2 个 HTML entry
```

## 怎么改

### 团队封面

都在 `src/content.ts` 的 `HERO`：

- `title` / `lede`：团队名与 mission；默认是 **A team for human and robot data.**
- 封面不再显示团队条；两位负责人放在 Member 节。
- 团队条直接读 `PEOPLE.members`，显示 Guocai Yao（Team lead）和 Shihan Wu（Project lead），
  不重复写死在 HERO 里。
- `axis.left` / `axis.right` / `axis.center`：轴两端与中间标签。
- `ends.human` / `ends.robot`：两侧的名称、数字、注释、站外链接。

悬停 / 键盘聚焦时的对比态在 `HeroSection.vue` 里，由 `side` 控制：
未选中的一侧降到 35% 不透明度，对应端点放大；`prefers-reduced-motion` 下关闭过渡。

### 数据卡

`HUMAN_COIN` / `ROBO_COIN`：一句话、三个数字、链接、图注。改数字时同步
`HERO.ends` 里的摘要数字。

### 影响数据

- `IMPACT`（`src/content.ts`）现在只保留标题、三块标签和完整清单入口。
- 上方左侧是 **RoboCOIN / HumanCOIN 两条累计下载趋势**；右侧是 **使用登记地图**。
- 下方三列：**VLA / WAM / World models + Benchmarks**。VLA、WAM 各一列，
  World models 和 Benchmarks 在第三列上下排；每行是 logo、工作名、主要单位。
- 补充工作已并入对应方向：VLA 加 JoyAI-RA 0.5、Wall-OSS-0.5、RoboAtom、NAT；
  WAM 加 VPP2、RxBrain、OpenWAM、ABot-PhysWorld、ThinkWorld。
- World Value Models、World Models as Native LAM 归入 World models；Benchmarks 只留 LARY、VERDI。
  ThinkWorld 用 NVIDIA · KAIST，归 WAM；X Square、上海人工智能实验室、UC Berkeley、Tencent
  都换成了真实 logo。
- 精选在 `src/data/impact.ts` 的 `IMPACT_BRANCHES`；82 条完整记录在 `src/data/usage.ts`。
- 公司 logo 自托管在 `public/img/companies/`，保留品牌色；深色模式给 logo 一小块浅色底板，避免深色字标消失。Aether
  这类没有稳定公开小标的，用 monogram fallback，不伪造 logo；D-Robotics 用 Horizon 的几何标。
- 下载趋势：RoboCOIN 98.98M，HumanCOIN 508.5K（API 最新 2026-11-27）。累计序列取 running max，消除接口偶发的向下修正。
  RoboCOIN 为 6.87M HF + 92.11M MS；HumanCOIN 为 439.4K HF + 69.2K MS。
  右侧登记：909 条、361 家机构、63 个国家/地区。地图和论文单位是两套口径，不混用。

### 团队 / 合作

- `PEOPLE.members`：`{ name, role, bio, email?, home? }`；无头像。`home` 会让名字和 Homepage 链接跳到主页，`email` 仍是 mailto。封面和 Member 节都读这份数据。
- `PARTNERS.groups`：保留 `universities` → `companies` 两组；
  每组是 `{ id, label, items: PartnerItem[] }`，每个 item 是 `{ name, logo?, mark }`。
  Universities 12、Companies 34，共 46 个条目，按 4 列 logo 网格排列，名字在 logo 右侧。
- 46 个机构全部使用 `public/img/partners/` 里的公开合作 logo；Lab 组已移除。
- 深色模式下 logo 后加一块小浅色底板，保留品牌色；`PARTNERS.lede` 显示数量，`host` 是 BAAI host 行。

### Impact 图表 / 完整清单

- `src/data/impact.ts`：下载趋势、地图图例、三列方向和 23 个精选工作。
- `src/data/download-trends.json`：从 API 生成的逐日累计下载序列；`pnpm downloads:sync` 重新抓取。
- `src/data/usage.ts`：82 条已记录使用，只按 `vla / wam / wm / benchmark / other`
  分类，不再区分 direct training / base data / fine-tune / benchmark。
- `src/assets/usage-map.svg`：Natural Earth 110m land 生成的 dot-matrix 地图；
  63 个国家/地区点来自 `/api/v1/stats` 的 `by_country`，每个点带 `data-code` / `data-count`，
  hover 时显示国家代号和登记数。
- `src/components/TrendLine.vue`：无图表库的累计下载 sparkline；两条趋势各自归一化。
- `src/UsagePage.vue` + `usage/index.html` + `src/usage-main.ts`：
  完整清单页，支持 `?direction=vla|wam|wm|benchmark|other`，中英切换、深浅色切换。
- 完整清单保留 82 条记录、未去重：RoboHarness 两个版本、Verdi/VERDI 两个版本都在；
  单位来自论文首页，一条工作可有多家机构。
- NAT 是 VLA 的动作 tokenizer，归在 VLA 方向；它没有硬塞进 WM/WAM，但也不单独开栏目。

### 主题与语言

- 默认英文；`?lang=zh` 或右上角切换，选择存 `localStorage`。
- 默认跟随系统；`?theme=dark` / `?theme=light` 可直接预览，切换后记住选择。

### 部署

```bash
pnpm build
# 把 dist/ 发布到 GitHub Pages 的 gh-pages 分支（或任意静态托管）
```

- `base: './'`，放在 `/AhaData/` 这类子路径下不用改配置。
- `public/.nojekyll` 已加。
- 目前没有 canonical / OG 图；域名确定后补 `index.html` 的 head。

## 内容状态（发布前请确认）

- 封面已经是团队优先：标题、mission、两位负责人、Member 入口都在首屏；下方才是两条数据线。
- Member 只列两位负责人：Guocai Yao（团队负责人）、Shihan Wu（项目负责人）；无头像。Shihan 的邮箱为 `shihan.wu.koorye@outlook.com`，名字和 Homepage 跳到 `https://koorye.github.io/home/`。
- 合作机构不再分 HumanCOIN / RoboCOIN；Universities 12、Companies 34，共 46 个条目，按 4 列 logo 网格排列。
  Ant Digital 在两个项目页各出现一次，合并为 “Ant Digital Technologies · Ant Group”。
- 没有 Contact section，也没有 nav / footer 的 Contact 链接；联系入口保留在 Member 的邮箱里。
- Impact 的登记数（909 / 361 / 63）来自 `/api/v1/stats`，地图上的 63 个点就是它的 `by_country`；下载趋势由每日 Action 从 RoboCOIN / HumanCOIN stats API 同步到静态 JSON，与 82 条论文使用记录是另一套口径。
- 完整清单 `/usage/` 不再按 training / base / fine-tune / benchmark 分角色；只按 VLA / WAM / World models / Benchmarks / Other 分方向。
- 地图展示全部 63 个国家/地区点；点的大小按登记数缩放，hover 时显示国家代号和登记数。
- 外链已核对：HumanCOIN / RoboCOIN / DataManager / arXiv / GitHub / BAAI / HumanCOIN-Collect 均 200。
- 预览图：`preview.png`（整页）、`preview-top.png`（团队封面）、`preview-hover.png`（HumanCOIN hover 影片）、`preview-data.png`（01 Data 的两张说明图与按钮）、`preview-impact.png`（影响章节：下载趋势 + 地图 + 四方向精选）、`preview-usage.png`（完整使用清单）、`preview-member.png`（成员）、`preview-partners.png`（合作 logo 网格）、`preview-footer.png`（页脚）、`preview-dark.png`（深色）。

## 设计说明

- 颜色、字号、间距、圆角、动效时长全部来自 `tokens.css`；强调色是低饱和雾蓝 / 灰青 / 燕麦，不使用深蓝、深青或深棕金；深色只换颜色 token，不换布局。
- 避免深色块：主按钮改为浅雾蓝底 + 墨字；Hero 的双联影像保持原始素材，但用低饱和滤镜压向纸面；文字放在图片外的纸面上，不再用深色遮罩。深色只保留正文、BAAI 标志和第三方品牌/影像素材。
- 封面先给团队身份，再给数据轴：团队条和 Member 入口解决“点进来不像团队页”的问题；轴仍是团队工作的证据。
- 章节眉标 `01 / 数据`、细线分隔、无头像成员卡，都是 HumanCOIN 的语法。
- 未发布项不假装成已完成；首页保留四节（Data / Impact / Member / Partners），Works 已移除，不再有 Contact。
- Hero 加一层冷色渐变（雾蓝→灰青→纸白），只在开头出现，到 Data 之前淡出；深色模式对应更淡的雾蓝/灰青。
- Hero 是 HumanCOIN / RoboCOIN 的双联静帧，中间用 `Human intent → One protocol → Robot action` 的桥接线把两张图连成一套系统；左侧第一人称操作，右侧真机。hover / focus 时在对应图片内播放 muted film，另一侧和桥接标签退后。影片预加载为 none，离开暂停；减少动效时只显示静帧；窄屏叠为上下两张，桥接线保留。
- Impact 是连续的 hairline 指标带：左上两条累计下载趋势、右上世界 dot map（63 个国家/地区点，hover 显示代号和登记数）；下方三列 VLA / WAM / World models+Benchmarks（彩色 logo + 工作名 + 单位），底部是左侧的纯文字完整清单链接；无引用图表、无卡片边框。
- Partners 是 Universities → Companies 的 logo 网格，一排四个，名字在 logo 右侧；Works 章节已移除。
- Masthead 是全宽 header，左右各 48px gutter；品牌与章节链接靠左，GitHub / 主题 / 语言靠右，与 HumanCOIN 的导航对齐。
- 页脚只保留三个必要入口（HumanCOIN / RoboCOIN / GitHub）；章节链接、DataManager、BAAI、arXiv 收掉；底部保留版权、rights 和 back-to-top。

## 素材来源

- BAAI 标志、HumanCOIN 封面、RoboCOIN 字标来自各自公开项目页；浅色 plate 使用反向的深色字标版本。
- 合作方名单与 logo 来自 HumanCOIN / RoboCOIN 项目页的公开合作标识；Impact 里出现的公司 logo 只对应论文工作，不代表合作背书。
- 公司 logo 来自 Simple Icons（CC0）、Wikimedia Commons 的公开品牌文件，以及 CMU / Stanford / JD / Horizon 的官方 favicon，仅用于识别；Aether 使用文字 monogram fallback，Galbot 使用官网 meta icon，D-Robotics 使用 Horizon 几何标。
- Hero 影片：HumanCOIN 的 L3 左侧视角片段与 RoboCOIN overview 片段，截取 6s / 5s，静音循环，自托管在 `public/film/`；仅作首页预览。
- 世界地图底图由 Natural Earth 110m land（public domain）离线生成 dot matrix；运行时不需要地图服务。
- Jost / Montserrat 为 SIL Open Font License，woff2 取自 HumanCOIN 仓库。
