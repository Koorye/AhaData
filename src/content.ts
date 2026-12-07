/**
 * Bilingual copy for the AhaData Group hub.
 *
 * Every string carries both locales side by side so they cannot drift apart.
 * Section ids here are the same ids the navigation and the page use; adding a
 * destination means adding one entry in `NAV` and one section with that id.
 */
import type { Bi } from './types'

export type { Bi, L } from './types'

export const SITE = {
  name: 'AhaData',
  group: 'AhaData Group',
  byline: 'BAAI · AhaData Group',
  email: 'gcyao1@baai.ac.cn',
  github: 'https://github.com/FlagOpen',
  humancoin: 'https://flagopen.github.io/HumanCOIN/',
  robocoin: 'https://flagopen.github.io/RoboCOIN/',
  dataManager: 'https://flagopen.github.io/HumanCOIN-DataManager',
  robocoinRepo: 'https://github.com/FlagOpen/RoboCOIN',
  robocoinPaper: 'https://arxiv.org/abs/2511.17441',
  robocoinDownload: 'https://flagopen.github.io/RoboCOIN-DataManager/',
  humancoinRepo: 'https://github.com/FlagOpen/HumanCOIN',
  humancoinDoc: 'https://flagopen.github.io/HumanCOIN-Doc/',
  arxiv: 'https://arxiv.org/abs/2611.26434',
  baai: 'https://www.baai.ac.cn/',
  egocapture: 'https://github.com/EgoOneLabs/Ego-Capture',
  egocaptureCalib: 'https://github.com/EgoOneLabs/Ego-Calib-Tools',
  egocaptureReleases: 'https://github.com/EgoOneLabs/Ego-Capture/releases',
  egocaptureTargets:
    'https://github.com/EgoOneLabs/Ego-Capture/tree/main/docs/calibration-targets',
  egocaptureDocs: 'https://github.com/EgoOneLabs/Ego-Capture/tree/main/docs',
  egocalibRelease:
    'https://github.com/EgoOneLabs/Ego-Calib-Tools/releases/tag/camera-easy-v1.9-bilingual',
} as const

export const UI = {
  skip: { en: 'Skip to content', zh: '跳到正文' },
  menu: { en: 'Open menu', zh: '打开菜单' },
  closeMenu: { en: 'Close menu', zh: '关闭菜单' },
  sections: { en: 'Sections', zh: '页面导航' },
  github: { en: 'AhaData on GitHub', zh: 'AhaData 的 GitHub' },
  themeToDark: { en: 'Switch to dark theme', zh: '切换到深色主题' },
  themeToLight: { en: 'Switch to light theme', zh: '切换到浅色主题' },
  language: { en: 'Switch to Chinese', zh: 'Switch to English' },
  toTop: { en: 'Back to top', zh: '回到顶部' },
} as const

export interface NavItem {
  id: string
  href: string
  label: Bi
}

export const NAV: NavItem[] = [
  { id: 'home', href: './', label: { en: 'Home', zh: '首页' } },
  { id: 'research', href: 'research.html', label: { en: 'Research', zh: '研究' } },
  { id: 'member', href: 'member.html', label: { en: 'Member', zh: '成员' } },
  { id: 'partners', href: 'partners.html', label: { en: 'Partners', zh: '合作' } },
]

export const SLOGAN = {
  kicker: 'BAAI · AHADATA GROUP',
  title: {
    en: 'Aha Data for Aha Moment.',
    zh: 'Aha Data for Aha Moment.',
  } satisfies Bi,
  footLeft: { en: 'Human intent / Robot action', zh: '人类意图 / 机器人动作' } satisfies Bi,
  footRight: { en: 'One protocol', zh: '同一套协议' } satisfies Bi,
  next: { en: 'Highlight', zh: '亮点' } satisfies Bi,
}

export const BELIEF = {
  kicker: { en: 'What we believe', zh: '我们相信' } satisfies Bi,
  statement: {
    en: 'Human intent is recorded before action. Robot action travels across bodies.',
    zh: '人的意图在动作之前被记录，机器人的动作跨越不同身体。',
  } satisfies Bi,
  caption: {
    en: 'HumanCOIN records the middle. RoboCOIN makes the action plural.',
    zh: 'HumanCOIN 记录中间层，RoboCOIN 让动作跨越不同身体。',
  } satisfies Bi,
  observe: { en: 'Observe', zh: '观察' } satisfies Bi,
  intent: { en: 'Intent', zh: '意图' } satisfies Bi,
  act: { en: 'Act', zh: '动作' } satisfies Bi,
  clock: { en: 'One clock', zh: '一个时钟' } satisfies Bi,
  signals: 'gaze · sEMG · EEG',
  embodiments: { en: '15 embodiments', zh: '15 种本体' } satisfies Bi,
}

export const HIGHLIGHT = {
  num: '01',
  kicker: { en: 'Highlight', zh: '亮点' } satisfies Bi,
  research: { en: 'Read the research', zh: '查看研究' } satisfies Bi,
}


export const HERO = {
  philosophy: {
    en: 'Real robot + human · Physical + physiological',
    zh: '真机 + 人类 · 物理 + 生理',
  } satisfies Bi,
} as const

export const DATA_HEAD = {
  num: '01',
  kicker: { en: 'Data', zh: '数据' } satisfies Bi,
  title: { en: 'Two corpora, one loop.', zh: '两个数据集，一个闭环。' } satisfies Bi,
  aside: {
    en: 'Human intent and robot execution, recorded under one protocol. Each corpus stands on its own; together they close the loop from intention to action.',
    zh: '人的意图与机器人的执行，在同一套采集协议下被记录。各自独立，合起来才构成从意图到动作的完整回路。',
  } satisfies Bi,
}

export interface CorpusStat {
  value: string
  label: Bi
}

export interface CorpusLink {
  label: Bi
  href: string
  primary?: boolean
  external?: boolean
}

export interface CorpusFigure {
  alt: Bi
  caption: Bi
  meta: string
}

export interface CorpusBase {
  id: string
  variant: 'human' | 'robot'
  kicker: Bi
  name: string
  lede: Bi
  stats: CorpusStat[]
  links: CorpusLink[]
  figure: CorpusFigure
}

export interface HumanCorpus extends CorpusBase {
  variant: 'human'
  src: string
}

export interface RobotCorpus extends CorpusBase {
  variant: 'robot'
  src: string
}

export const HUMAN_COIN = {
  id: 'humancoin',
  variant: 'human',
  kicker: { en: 'Corpus 01 — Human', zh: '数据集 01 — 人' },
  name: 'HumanCOIN',
  lede: {
    en: '12,500 hours of egocentric manipulation with gaze, sEMG, EEG and glove kinematics — three tiers that make the intent behind an action observable.',
    zh: '12,500 小时第一人称操作数据，同步记录 gaze、sEMG、EEG 与手套运动学；三层信号让动作背后的意图变得可观测。',
  },
  stats: [
    { value: '12,500 h', label: { en: 'Recording volume', zh: '录制时长' } },
    { value: '38', label: { en: 'Scene classes', zh: '场景类别' } },
    { value: '3', label: { en: 'Intent tiers', zh: '意图层级' } },
  ],
  links: [
    { label: { en: 'Site', zh: '站点' }, href: SITE.humancoin, primary: true, external: true },
    { label: { en: 'Paper', zh: '论文' }, href: SITE.arxiv, external: true },
    { label: { en: 'Download', zh: '下载' }, href: SITE.dataManager, external: true },
    { label: { en: 'GitHub', zh: 'GitHub' }, href: SITE.humancoinRepo, external: true },
    { label: { en: 'Doc', zh: '文档' }, href: SITE.humancoinDoc, external: true },
  ],
  figure: {
    alt: {
      en: 'HumanCOIN cover: L1 gaze, L2 sEMG and L3 EEG traces beside the HumanCOIN rig and scene grid',
      zh: 'HumanCOIN 封面：L1 gaze、L2 sEMG、L3 EEG 信号与采集设备、场景网格',
    },
    caption: {
      en: 'Fig. 01 — Three intent tiers, one recording',
      zh: '图 01 — 三层意图信号，同一次采集',
    },
    meta: '12,500 h · L1–L3',
  },
  src: 'img/humancoin-diagram.webp',
} satisfies HumanCorpus

export const ROBO_COIN = {
  id: 'robocoin',
  variant: 'robot',
  kicker: { en: 'Corpus 02 — Robot', zh: '数据集 02 — 机器人' },
  name: 'RoboCOIN',
  lede: {
    en: 'An open-sourced bimanual manipulation corpus: 180,000+ real-world trajectories across 15 robot platforms, annotated at trajectory, segment and frame level.',
    zh: '开源双臂操作数据集：15 个机器人平台、180,000+ 条真实轨迹，按轨迹、片段、帧三级标注。',
  },
  stats: [
    { value: '180K+', label: { en: 'Trajectories', zh: '真实轨迹' } },
    { value: '15', label: { en: 'Platforms', zh: '机器人平台' } },
    { value: '16', label: { en: 'Scenarios', zh: '场景' } },
  ],
  links: [
    { label: { en: 'Site', zh: '站点' }, href: SITE.robocoin, primary: true, external: true },
    { label: { en: 'Paper', zh: '论文' }, href: SITE.robocoinPaper, external: true },
    { label: { en: 'Download', zh: '下载' }, href: SITE.robocoinDownload, external: true },
    { label: { en: 'GitHub', zh: 'GitHub' }, href: SITE.robocoinRepo, external: true },
  ],
  figure: {
    alt: {
      en: 'RoboCOIN cover: 15 bimanual embodiments and 180K+ real-world trajectories across home, kitchen and industrial scenes',
      zh: 'RoboCOIN 封面：15 个双臂本体，以及家庭、厨房、工业场景中的 180K+ 真实轨迹',
    },
    caption: {
      en: 'Fig. 02 — 15 embodiments · 421 tasks',
      zh: '图 02 — 15 个本体 · 421 个任务',
    },
    meta: 'RoboCOIN · 2026',
  },
  src: 'img/robocoin-grid.webp',
} satisfies RobotCorpus

export const CORPORA = [HUMAN_COIN, ROBO_COIN]

export interface ImpactCardCopy {
  label: Bi
  note: Bi
  hint?: Bi
}

export const IMPACT = {
  num: '02',
  kicker: { en: 'Impact', zh: '影响' } satisfies Bi,
  title: { en: 'Used, not just downloaded.', zh: '不只是被下载。' } satisfies Bi,
  aside: {
    en: '82 documented usages across VLA, WAM, world models and benchmarks — from Qwen and Samsung to Galbot, Baidu, Ant and Meta.',
    zh: '82 条已记录用法，覆盖 VLA、WAM、世界模型与评测基准；从 Qwen、三星，到银河通用、百度、蚂蚁和 Meta。',
  } satisfies Bi,
  cards: {
    downloads: {
      label: { en: 'Downloads', zh: '下载' },
      note: { en: 'Cumulative, 2026', zh: '累计下载，2026' },
    } satisfies ImpactCardCopy,
    map: {
      label: { en: 'Registered use', zh: '使用登记' },
      note: {
        en: '909 registrations · 361 organizations · 63 countries & regions',
        zh: '909 条登记 · 361 家机构 · 63 个国家/地区',
      },
      hint: {
        en: 'Hover a point for country · registrations',
        zh: '悬停查看国家代号 · 登记数',
      },
    } satisfies ImpactCardCopy,
    branches: {
      label: { en: 'Documented research use', zh: '论文中的使用' },
      note: { en: '23 selected from the 82 documented usages', zh: '82 条已记录用法中精选 23 个' },
    } satisfies ImpactCardCopy,
  },
  branchLink: { en: 'View all', zh: '查看全部' } satisfies Bi,
  allLink: { en: 'All 82 documented usages', zh: '全部 82 条使用记录' } satisfies Bi,

}

export interface Person {
  name: string
  role: Bi
  bio: Bi
  email?: string
  home?: string
}

export const PEOPLE = {
  num: '03',
  kicker: { en: 'Member', zh: '成员' } satisfies Bi,
  title: { en: 'The members.', zh: '成员。' } satisfies Bi,
  lede: {
    en: 'Two leads at BAAI. 51 authors on HumanCOIN and 80+ on RoboCOIN; the papers carry the full lists.',
    zh: '两位负责人来自 BAAI。HumanCOIN 51 位作者、RoboCOIN 80+ 位作者；完整名单见论文。',
  } satisfies Bi,
  homeLabel: { en: 'Homepage', zh: '主页' } satisfies Bi,
  members: [
    {
      name: 'Guocai Yao',
      role: { en: 'Team lead', zh: '团队负责人' },
      bio: {
        en: 'Data access, collaboration and release logistics.',
        zh: '负责数据获取、合作与发布事务。',
      },
      email: SITE.email,
    },
    {
      name: 'Shihan Wu',
      role: { en: 'Project lead', zh: '项目负责人' },
      bio: {
        en: 'HumanCOIN and RoboCOIN. Data engine and manipulation learning.',
        zh: 'HumanCOIN 与 RoboCOIN，关注数据引擎与操作学习。',
      },
      email: 'shihan.wu.koorye@outlook.com',
      home: 'https://koorye.github.io/home/',
    },
  ] satisfies Person[],
}

export interface PartnerItem {
  name: string
  logo?: string
  mark: string
}

export interface PartnerGroup {
  id: 'universities' | 'companies'
  label: Bi
  items: PartnerItem[]
}

export const PARTNERS = {
  num: '04',
  kicker: { en: 'Partners', zh: '合作' } satisfies Bi,
  title: { en: 'Built together.', zh: '一起完成。' } satisfies Bi,
  lede: {
    en: '12 universities and 34 companies. Three across, with larger marks and names.',
    zh: '12 所高校、34 家企业。每排三个，logo 与名称更大。',
  } satisfies Bi,
  groups: [
    {
      id: 'universities',
      label: { en: 'Universities', zh: '高校' },
      items: [
        { name: 'Peking University', logo: 'img/partners/pku.png', mark: 'PKU' },
        { name: 'University of Science and Technology of China', logo: 'img/partners/ustc.png', mark: 'USTC' },
        { name: 'Tsinghua University', logo: 'img/partners/thu.png', mark: 'THU' },
        { name: 'Fudan University', logo: 'img/partners/fudan.png', mark: 'FD' },
        { name: 'Beihang University', logo: 'img/partners/beihang.png', mark: 'BUAA' },
        { name: 'University of Electronic Science and Technology of China', logo: 'img/partners/uestc.png', mark: 'UESTC' },
        { name: 'Beijing University of Posts and Telecommunications', logo: 'img/partners/bupt.png', mark: 'BUPT' },
        { name: 'Renmin University of China', logo: 'img/partners/ruc.png', mark: 'RUC' },
        { name: 'Huazhong University of Science and Technology', logo: 'img/partners/hust.png', mark: 'HUST' },
        { name: 'Southwest Jiaotong University', logo: 'img/partners/swjtu.png', mark: 'SWJTU' },
        { name: 'Stanford University', logo: 'img/partners/stanford.png', mark: 'SU' },
        { name: 'University of California, Berkeley', logo: 'img/partners/berkeley.png', mark: 'UCB' },
      ],
    },
    {
      id: 'companies',
      label: { en: 'Companies', zh: '企业' },
      items: [
        { name: 'JD Cloud', logo: 'img/partners/jdcloud.png', mark: 'JD' },
        { name: 'Maniformer', logo: 'img/partners/mifeng.png', mark: 'MF' },
        { name: 'Ant Digital Technologies · Ant Group', logo: 'img/companies/ant.png', mark: 'AN' },
        { name: 'Lightwheel AI', logo: 'img/partners/guanglun.png', mark: 'LW' },
        { name: 'GenRobot AI', logo: 'img/partners/jianzhi.png', mark: 'GR' },
        { name: 'GigaAI', logo: 'img/partners/jijia.png', mark: 'GIGA' },
        { name: 'BODEN AI', logo: 'img/partners/boden.png', mark: 'BDN' },
        { name: 'Anyverse Dynamics', logo: 'img/partners/wujie.png', mark: 'AV' },
        { name: 'ATTA Labs', logo: 'img/partners/qiyi.png', mark: 'ATTA' },
        { name: 'Gentelli Robots', logo: 'img/partners/jiazi.png', mark: 'GT' },
        { name: 'HuaZhi.AI', logo: 'img/partners/huazhi.png', mark: 'HZ' },
        { name: 'ArcheBase', logo: 'img/partners/zhiyu.png', mark: 'AB' },
        { name: 'IO-AI Tech', logo: 'img/partners/ioai.png', mark: 'IO' },
        { name: 'Magine AI', logo: 'img/partners/maiqing.png', mark: 'MG' },
        { name: 'DamonGroup', logo: 'img/partners/damon.png', mark: 'DG' },
        { name: 'LuMiWorld', logo: 'img/partners/lingmei.png', mark: 'LM' },
        { name: 'PRT', logo: 'img/partners/purity.png', mark: 'PRT' },
        { name: 'Synapath', logo: 'img/partners/shutu.png', mark: 'SP' },
        { name: 'TARS', logo: 'img/partners/tashi.png', mark: 'TARS' },
        { name: 'SynapX', logo: 'img/partners/octopus.png', mark: 'SX' },
        { name: 'LIVSYN', logo: 'img/partners/lingsheng.png', mark: 'LS' },
        { name: 'SomaxLeap', logo: 'img/partners/zhiyue.png', mark: 'SL' },
        { name: 'Omni-Intelligence', logo: 'img/partners/quanyu.png', mark: 'OI' },
        { name: 'Fistar', logo: 'img/partners/feiyuxing.png', mark: 'FS' },
        { name: 'Galbot', logo: 'img/partners/galbot.png', mark: 'G' },
        { name: 'Galaxea', logo: 'img/partners/galaxea.png', mark: 'GX' },
        { name: 'LEJU Robotics', logo: 'img/partners/leju.png', mark: 'LEJU' },
        { name: 'Agilex Robotics', logo: 'img/partners/agilex.png', mark: 'AGX' },
        { name: 'Tianqing', logo: 'img/partners/tianqing.png', mark: 'TQ' },
        { name: 'AI2 Robotics', logo: 'img/partners/ai2.png', mark: 'AI2' },
        { name: 'Realman Intelligent', logo: 'img/partners/realman.png', mark: 'RM' },
        { name: 'Booster Robotics', logo: 'img/partners/booster.png', mark: 'BTR' },
        { name: 'PsiBot', logo: 'img/partners/psibot.png', mark: 'PSI' },
        { name: 'DORA Community', logo: 'img/partners/dora.png', mark: 'DORA' },
      ],
    },
  ] as PartnerGroup[],
  host: { en: 'Hosted at BAAI · Beijing', zh: '由 BAAI 支持 · 北京' } satisfies Bi,
  source: {
    en: 'Names and logos compiled from the HumanCOIN and RoboCOIN project pages.',
    zh: '名单与 logo 整理自 HumanCOIN、RoboCOIN 项目页。',
  } satisfies Bi,
}

export interface FooterLink {
  label: Bi
  href: string
  external?: boolean
}

export const FOOTER = {
  tagline: {
    en: 'Human and robot manipulation data, made observable.',
    zh: '让人类与机器人的操作数据变得可观测。',
  } satisfies Bi,
  linksLabel: { en: 'Elsewhere', zh: '其他' } satisfies Bi,
  links: [
    { label: { en: 'HumanCOIN', zh: 'HumanCOIN' }, href: SITE.humancoin, external: true },
    { label: { en: 'RoboCOIN', zh: 'RoboCOIN' }, href: SITE.robocoin, external: true },
    { label: { en: 'Ego-Capture', zh: 'Ego-Capture' }, href: 'hardware/ego-capture.html' },
    { label: { en: 'GitHub', zh: 'GitHub' }, href: SITE.github, external: true },
  ] as FooterLink[],
  rights: { en: 'Human intent, robot action.', zh: '人的意图，机器人的动作。' } satisfies Bi,
}

/* ================================================================
   Ego-Capture — the group's hardware work
   ----------------------------------------------------------------
   A small project page of its own, plus one row on the research
   page. The copy is outward-facing: concept, technical detail and
   the community around the repository, not an operating manual.
   ================================================================ */

/** The fields a work row needs; HUMAN_COIN and ROBO_COIN satisfy it too. */
export interface WorkCopy {
  kicker: Bi
  name: string
  lede: Bi
  stats: CorpusStat[]
  links: CorpusLink[]
}

export interface HardwareWork extends WorkCopy {
  id: string
  figure: CorpusFigure
  src: string
}

export const HARDWARE: HardwareWork = {
  id: 'ego-capture',
  kicker: { en: 'Work 03 — Hardware', zh: '工作 03 — 硬件' },
  name: 'Ego-Capture',
  lede: {
    en: 'An open stereo headband for egocentric capture: a commodity UVC module, a printed shell and an Android phone, with the capture app, the calibration toolkit and the CAD published alongside.',
    zh: '一台可自行装配的第一人称双目头环：通用 UVC 模组、3D 打印外壳与一台 Android 手机；采集 App、标定工具与结构文件一并公开。',
  },
  stats: [
    { value: '2 × 1920×1080', label: { en: 'Stereo views', zh: '双目画面' } },
    { value: 'USB-C · UVC', label: { en: 'No driver', zh: '免驱动' } },
    { value: 'STEP + STL', label: { en: 'Printed shell', zh: '打印外壳' } },
  ],
  links: [
    { label: { en: 'Project page', zh: '项目页' }, href: 'hardware/ego-capture.html', primary: true },
    { label: { en: 'GitHub', zh: 'GitHub' }, href: SITE.egocapture, external: true },
  ],
  figure: {
    alt: {
      en: 'Ego-Capture headband: a printed frame with two cameras on the front and the BAAI mark',
      zh: 'Ego-Capture 头环：打印框架正面装有两颗相机，印有 BAAI 标志',
    },
    caption: {
      en: 'Fig. 03 — The trial build: printed frame, two cameras',
      zh: '图 03 — 试装件：打印框架与两颗相机',
    },
    meta: 'Open hardware · 2026',
  },
  src: 'img/egocapture-teaser-headband.webp',
}

export const HARDWARE_HEAD = {
  num: '02',
  kicker: { en: 'Hardware', zh: '硬件' } satisfies Bi,
  title: { en: 'A headband you can build.', zh: '可以自己做出来的头环。' } satisfies Bi,
  aside: {
    en: 'Egocentric capture needs a camera where the eyes are. Ego-Capture is a wearable rig built from a catalogue stereo module, a printed shell and a phone — with the app, the calibration tools and the CAD published.',
    zh: '第一人称采集需要把相机放在眼睛的位置。Ego-Capture 用货架上的双目模组、打印外壳和一台手机拼出可穿戴的采集装置；App、标定工具与结构文件都已公开。',
  } satisfies Bi,
}

export interface HardwareFact {
  key: Bi
  value: Bi
}

export interface HardwareSpec {
  label: Bi
  value: Bi
}

export interface HardwareRepo {
  name: string
  desc: Bi
  href: string
}

export interface HardwareKitItem {
  name: Bi
  note: Bi
  tag: Bi
}

export interface HardwareKitLink {
  label: Bi
  href: string
  size?: string
  external?: boolean
}

export interface HardwareKitFile {
  name: Bi
  meta: Bi
  links: HardwareKitLink[]
}

export const HARDWARE_PAGE = {
  meta: {
    kicker: { en: 'AhaData Group — Hardware', zh: 'AhaData Group — 硬件' } satisfies Bi,
    title: 'Ego-Capture',
    lede: {
      en: 'A stereo headband for egocentric capture: two synchronised cameras and an IMU on a printed frame, a phone as the recorder, a Linux desktop for calibration — and everything published.',
      zh: '一台用于第一人称采集的双目头环：两颗同步相机与一颗 IMU 装在可打印的框架上，手机负责录制，Linux 桌面负责标定——而且全部公开。',
    } satisfies Bi,
    meta: { en: 'Open hardware · 2026 · BAAI · AhaData Group', zh: '开源硬件 · 2026 · BAAI · AhaData Group' } satisfies Bi,
    figure: {
      src: 'img/egocapture-headband.webp',
      alt: {
        en: 'The Ego-Capture headband on a white ground: printed frame, two cameras, head strap and the BAAI mark',
        zh: '白底上的 Ego-Capture 头环：打印框架、两颗相机、头带与 BAAI 标志',
      },
      caption: {
        en: 'Fig. 01 — The trial build: printed frame, two cameras, one strap',
        zh: '图 01 — 试装件：打印框架、两颗相机、一条头带',
      },
      meta: 'Trial fit · 2026',
    },
    actions: [
      {
        label: { en: 'Repository', zh: '代码仓库' },
        href: SITE.egocapture,
        primary: true,
        external: true,
      },
      {
        label: { en: 'Calibration tools', zh: '标定工具' },
        href: SITE.egocaptureCalib,
        external: true,
      },
    ] as CorpusLink[],
  },

  diagram: {
    panels: [
      {
        num: '01',
        title: { en: 'Capture', zh: '采集' },
        value: { en: '2 × 1920 × 1080', zh: '2 × 1920 × 1080' },
        note: { en: 'MJPEG over UVC', zh: 'MJPEG over UVC' },
      },
      {
        num: '02',
        title: { en: 'Record', zh: '记录' },
        value: { en: 'video · IMU · time', zh: '视频 · IMU · 时间' },
        note: { en: 'one Android session', zh: '一个 Android 会话' },
      },
      {
        num: '03',
        title: { en: 'Calibrate', zh: '标定' },
        value: { en: 'camera · imu · joint', zh: '相机 · IMU · 联合' },
        note: { en: 'Kalibr · AprilGrid 6×6', zh: 'Kalibr · AprilGrid 6×6' },
      },
    ],
    arrows: [
      { en: 'USB-C · UVC', zh: 'USB-C · UVC' },
      { en: 'copy the folder', zh: '拷贝目录' },
    ],
    caption: {
      en: 'Fig. 02 — Capture, record, calibrate: the three parts of the rig',
      zh: '图 02 — 采集、记录、标定：整套装置的三段',
    },
    meta: 'USB-C · UVC · Kalibr',
  },

  concept: {
    num: '01',
    kicker: { en: 'Concept', zh: '出发点' } satisfies Bi,
    title: { en: 'The view is the data.', zh: '视角本身就是数据。' } satisfies Bi,
    aside: {
      en: 'A policy learns from what the operator sees — the hands entering the frame, the object being turned, the instant a grasp slips. The sensor has to go where the person looks.',
      zh: '策略学习的是操作者看到的东西——手进入画面、物体被转过来、抓取打滑的那一瞬。传感器必须长在人看的方向上。',
    } satisfies Bi,
    body: [
      {
        en: 'A tripod can record a scene, but not the point of view that made the decision. Ego-Capture puts the cameras on the head, so wherever the person turns, the recording turns with them and the hands stay in frame.',
        zh: '三脚架能记录场景，却记录不到做决定时的那个视角。Ego-Capture 把相机戴在头上：人转向哪里，记录就转向哪里，双手始终在画面里。',
      },
      {
        en: 'Everything else is chosen to be multiplied. The module is a catalogue part, the shell prints on a desktop printer, the recorder is an ordinary Android phone, and calibration runs on a standard Ubuntu desktop. No custom board, no capture box, no per-seat software.',
        zh: '其余部分都按「可复制」来选：模组是货架上的通用件，外壳用桌面打印机打印，录制端是一台普通 Android 手机，标定在一台标准 Ubuntu 桌面上完成。没有定制板、没有采集盒，也没有按席位收费的软件。',
      },
    ] as Bi[],
    facts: [
      {
        key: { en: 'Commodity', zh: '通用件' },
        value: { en: 'A catalogue UVC stereo module; no custom silicon.', zh: '货架上的 UVC 双目模组，不含定制芯片。' },
      },
      {
        key: { en: 'Printable', zh: '可打印' },
        value: { en: 'Designed for desktop FDM; STEP and STL published.', zh: '面向桌面 FDM 设计，STEP 与 STL 公开。' },
      },
      {
        key: { en: 'Phone-first', zh: '手机录制' },
        value: { en: 'Android records the session; the head carries no laptop.', zh: '录制由 Android 完成，头上不需要背一台电脑。' },
      },
    ] as HardwareFact[],
  },

  technical: {
    num: '02',
    kicker: { en: 'Technical', zh: '技术' } satisfies Bi,
    title: { en: 'Two eyes, one clock.', zh: '两只眼睛，同一个时钟。' } satisfies Bi,
    aside: {
      en: 'One cable carries both views and the IMU. The phone sees a camera; the desktop sees a calibration problem.',
      zh: '一根线同时传输两路画面与 IMU。手机看到的是一台相机，桌面端看到的是一个标定问题。',
    } satisfies Bi,
    body: [
      {
        en: 'The module exposes a 3840 × 1080 MJPEG stream over UVC — 1920 × 1080 per eye — and the IMU is read through the UVC extension unit, so the recorder sees a camera rather than a driver.',
        zh: '模组通过 UVC 输出 3840 × 1080 的 MJPEG 视频——左右各 1920 × 1080；IMU 经 UVC 扩展单元读取，录制端看到的是一台相机，而不是一个驱动。',
      },
      {
        en: 'Each take is written as one session folder: left and right video, IMU samples, timestamps and metadata, named by task and device. Copy the folder off the phone and the recording is complete.',
        zh: '每次录制写成一个会话目录：左右视频、IMU 采样、时间戳与元数据，按任务和设备编号命名。把目录从手机拷出来，记录就是完整的。',
      },
      {
        en: 'Calibration runs on Ubuntu. A bundled Kalibr image solves stereo geometry, IMU noise and the camera–IMU transform from an AprilGrid target, and writes the YAML and the report beside the raw data.',
        zh: '标定在 Ubuntu 上完成：随包的 Kalibr 镜像用一块 AprilGrid 标定板解出双目几何、IMU 噪声与相机–IMU 联合变换，并把 YAML 与报告写在原始数据旁边。',
      },
    ] as Bi[],
    specs: [
      {
        label: { en: 'Imaging', zh: '成像' },
        value: { en: '3840 × 1080 MJPEG · 2 × 1920 × 1080', zh: '3840 × 1080 MJPEG · 左右各 1920 × 1080' },
      },
      {
        label: { en: 'Interface', zh: '接口' },
        value: { en: 'USB-C · UVC; IMU via the extension unit', zh: 'USB-C · UVC；IMU 经扩展单元读取' },
      },
      {
        label: { en: 'Recorder', zh: '录制端' },
        value: { en: 'Android 12+ · arm64-v8a · USB host / OTG', zh: 'Android 12+ · arm64-v8a · USB Host / OTG' },
      },
      {
        label: { en: 'Calibration', zh: '标定' },
        value: { en: 'Ubuntu 22.04 / 24.04 · x86_64 · AprilGrid 6×6', zh: 'Ubuntu 22.04 / 24.04 · x86_64 · AprilGrid 6×6' },
      },
      {
        label: { en: 'Shell', zh: '外壳' },
        value: { en: '3D-printed · STEP + STL · two fit-trial versions', zh: '3D 打印 · STEP + STL · 两版试装结构' },
      },
      {
        label: { en: 'Published', zh: '公开内容' },
        value: { en: 'App source · calibration tools · CAD · targets · notes', zh: 'App 源码 · 标定工具 · 结构 · 标定板 · 说明' },
      },
    ] as HardwareSpec[],
  },

  open: {
    num: '03',
    kicker: { en: 'Open', zh: '社区' } satisfies Bi,
    title: { en: 'Published, not packaged.', zh: '公开，而不是封成一个黑盒。' } satisfies Bi,
    aside: {
      en: 'Nothing here depends on a part you cannot buy, print or inspect.',
      zh: '这里没有任何一环依赖你买不到、打印不了或无法检查的东西。',
    } satisfies Bi,
    body: [
      {
        en: 'The app, the calibration tools, both shell geometries, the target PDFs and the operating notes live in the repositories. The hardware is a module you can order and a case you can print; the software is there to be read, changed and rebuilt.',
        zh: 'App、标定工具、两版外壳、标定板 PDF 与操作说明都在仓库里。硬件是一个可以下单的模组加一个可以打印的外壳；软件则等着被阅读、修改和重新构建。',
      },
      {
        en: 'Both shells are still trial fits — a flat case and a 25° tilted ring — and they will keep changing as units are worn. If you print one, the fit notes are the useful contribution.',
        zh: '两版外壳都还在试装——一个是平壳，一个是 25° 倾角环——随着佩戴反馈还会继续调整。如果你打印了一版，磨合记录就是最有用的贡献。',
      },
    ] as Bi[],
    repos: [
      {
        name: 'Ego-Capture',
        desc: { en: 'Capture app, hardware notes, targets and documentation.', zh: '采集 App、硬件说明、标定板与文档。' },
        href: SITE.egocapture,
      },
      {
        name: 'Ego-Calib-Tools',
        desc: { en: 'The calibration application and its source.', zh: '标定程序及其源码。' },
        href: SITE.egocaptureCalib,
      },
      {
        name: 'Releases',
        desc: { en: 'The phone app and the Linux installer, as pre-releases.', zh: '手机 App 与 Linux 安装包的预发布版本。' },
        href: SITE.egocaptureReleases,
      },
      {
        name: 'AprilGrid targets',
        desc: { en: '6×6 targets as PDF and YAML, in two board sizes.', zh: '两种板型的 6×6 标定板 PDF 与 YAML。' },
        href: SITE.egocaptureTargets,
      },
    ] as HardwareRepo[],
    cta: {
      primary: { en: 'Build one', zh: '自己装一台' },
      secondary: { en: 'Read the notes', zh: '看操作说明' },
      primaryHref: SITE.egocapture,
      secondaryHref: SITE.egocaptureDocs,
    },

    photo: {
      alt: {
        en: 'The opened Ego-Capture trial build: printed shell, two camera modules, the mainboard and two ribbon cables',
        zh: '打开的 Ego-Capture 试装件：打印外壳、两颗相机模组、主板与两条排线',
      },
      caption: {
        en: 'Fig. 03 — The shell open: two camera modules, one board, two ribbon cables',
        zh: '图 03 — 打开的外壳：两颗相机模组、一块主板、两条排线',
      },
      meta: 'Trial fit · 2026',
      src: 'img/egocapture-open.webp',
    },
  },

  kit: {
    num: '04',
    kicker: { en: 'Kit', zh: '套件' } satisfies Bi,
    title: { en: 'The parts, and the files.', zh: '零件清单，和能带走的文件。' } satisfies Bi,
    aside: {
      en: 'One catalogue module, one printed frame, one phone. What is left is a shopping list and a handful of files.',
      zh: '一个货架模组、一个打印框架、一台手机；剩下的是一张清单和几个文件。',
    } satisfies Bi,
    hardwareLabel: { en: 'Hardware', zh: '硬件' } satisfies Bi,
    filesLabel: { en: 'Files', zh: '文件' } satisfies Bi,
    hardware: [
      {
        name: { en: 'Stereo module', zh: '双目模组' },
        note: { en: '2UQ2-class UVC camera; 3840 × 1080, IMU on the board', zh: '2UQ2 级 UVC 相机；3840 × 1080，主板带 IMU' },
        tag: { en: 'Catalogue', zh: '采购' },
      },
      {
        name: { en: 'Ribbon cables', zh: '排线' },
        note: { en: 'Two matched cables with locks', zh: '两条带锁扣的配套排线' },
        tag: { en: 'With the module', zh: '随模组' },
      },
      {
        name: { en: 'Printed frame', zh: '打印框架' },
        note: { en: 'Flat 1116 case or 25° ring; both trial fits', zh: '平壳 1116 版或 25° 环形版，两版都在试装' },
        tag: { en: '3D print', zh: '3D 打印' },
      },
      {
        name: { en: 'Strap and mount', zh: '头带与固定件' },
        note: { en: 'Head strap, tongue and screws', zh: '头带、舌片与螺丝' },
        tag: { en: 'Off the shelf', zh: '现成件' },
      },
      {
        name: { en: 'USB-C cable', zh: 'USB-C 线' },
        note: { en: 'Data-capable; OTG on the phone side', zh: '可传输数据；手机端需支持 OTG' },
        tag: { en: 'Off the shelf', zh: '现成件' },
      },
      {
        name: { en: 'Phone', zh: '手机' },
        note: { en: 'Android 12+, arm64-v8a, USB host', zh: 'Android 12+、arm64-v8a、USB Host' },
        tag: { en: 'You may have one', zh: '手边就有' },
      },
      {
        name: { en: 'AprilGrid target', zh: 'AprilGrid 标定板' },
        note: { en: 'A4 or 700 mm, printed at 100%', zh: 'A4 或 700 mm，按 100% 打印' },
        tag: { en: 'Print', zh: '打印' },
      },
    ] as HardwareKitItem[],
    files: [
      {
        name: { en: 'AprilGrid — A4', zh: 'AprilGrid — A4' },
        meta: { en: '25 mm tag edge · 100% print', zh: '标签黑框 25 mm · 按 100% 打印' },
        links: [
          { label: { en: 'PDF', zh: 'PDF' }, href: 'downloads/ego-capture/april_6x6_25mm_A4.pdf', size: '25 KB' },
          { label: { en: 'YAML', zh: 'YAML' }, href: 'downloads/ego-capture/april_6x6_25mm_A4.yaml', size: '0.2 KB' },
        ],
      },
      {
        name: { en: 'AprilGrid — 700 mm', zh: 'AprilGrid — 700 mm' },
        meta: { en: '88 mm tag edge · 100% print', zh: '标签黑框 88 mm · 按 100% 打印' },
        links: [
          { label: { en: 'PDF', zh: 'PDF' }, href: 'downloads/ego-capture/april_6x6_88mm_full.pdf', size: '26 KB' },
          { label: { en: 'YAML', zh: 'YAML' }, href: 'downloads/ego-capture/april_6x6_88mm.yaml', size: '0.2 KB' },
        ],
      },
      {
        name: { en: 'Both targets', zh: '两版标定板' },
        meta: { en: 'PDF and YAML in one archive', zh: 'PDF 与 YAML 打包' },
        links: [{ label: { en: 'ZIP', zh: 'ZIP' }, href: 'downloads/ego-capture/april_6x6_4x4.zip', size: '40 KB' }],
      },
      {
        name: { en: 'Calibration tool', zh: '标定工具' },
        meta: { en: 'Ubuntu 22.04 / 24.04 · camera.zip', zh: 'Ubuntu 22.04 / 24.04 · camera.zip' },
        links: [{ label: { en: 'Release', zh: '发布页' }, href: SITE.egocalibRelease, external: true }],
      },
      {
        name: { en: 'Capture app', zh: '采集 App' },
        meta: { en: 'Android 12+ · APK pre-release', zh: 'Android 12+ · APK 预发布' },
        links: [{ label: { en: 'Releases', zh: '发布页' }, href: SITE.egocaptureReleases, external: true }],
      },
    ] as HardwareKitFile[],
    note: {
      en: 'Shell files — STEP and STL for both trial geometries — are distributed with the kit; both versions are still being fitted.',
      zh: '外壳文件（两版 STEP / STL）随套件发布；两版结构仍在试装。',
    },
  },
}
