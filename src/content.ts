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
  lede: {
    en: 'We build the data layer that turns human intent and robot action into one continuous, readable signal.',
    zh: '我们构建一层数据基础设施，让人类的意图与机器人的动作成为同一条连续、可读的信号。',
  } satisfies Bi,
  scroll: { en: 'What we believe', zh: '我们相信' } satisfies Bi,
  footLeft: { en: 'Human intent / Robot action', zh: '人类意图 / 机器人动作' } satisfies Bi,
  footRight: { en: 'One protocol', zh: '同一套协议' } satisfies Bi,
}

export const BELIEF = {
  num: '01',
  kicker: { en: 'What we believe', zh: '我们相信' } satisfies Bi,
  title: { en: 'One signal. Two bodies.', zh: '一个信号，两种身体。' } satisfies Bi,
  aside: {
    en: 'Alignment is not a merge of datasets. It is a shared coordinate system for time, space and intent.',
    zh: '对齐不是把两个数据集拼在一起，而是让时间、空间与意图共享同一套坐标。',
  } satisfies Bi,
  body: {
    en: 'A human demonstration and a robot trajectory are not two separate worlds. They are one loop, observed from two sides. We record both under one protocol, so the hand, the signal and the machine can be read together.',
    zh: '人的演示与机器人的轨迹不是两个世界，而是同一个回路的两面。我们用一套协议记录两者，让手、信号与机器可以被同时阅读。',
  } satisfies Bi,
}

export const HIGHLIGHT = {
  num: '02',
  kicker: { en: 'Highlight', zh: '亮点' } satisfies Bi,
  title: { en: 'HumanCOIN + RoboCOIN.', zh: 'HumanCOIN + RoboCOIN。' } satisfies Bi,
  aside: {
    en: 'One human corpus, one robot corpus, one alignment.',
    zh: '一个人数据集，一个机器人数据集，一套对齐。',
  } satisfies Bi,
  research: { en: 'Read the research', zh: '查看研究' } satisfies Bi,
}


export const HERO = {
  kicker: 'BAAI · AHADATA GROUP',
  title: {
    en: 'A team for human and robot data.',
    zh: '一个做人类与机器人数据的团队。',
  } satisfies Bi,
  lede: {
    en: 'AhaData Group is a research team at BAAI. We build HumanCOIN and RoboCOIN — the physiological and physical sides of manipulation, recorded under one protocol.',
    zh: 'AhaData Group 是 BAAI 的一支研究团队。我们构建 HumanCOIN 与 RoboCOIN，记录操作中人的生理侧与真机的物理侧，并让它们共用一套协议。',
  } satisfies Bi,
  philosophy: {
    en: 'Real robot + human · Physical + physiological',
    zh: '真机 + 人类 · 物理 + 生理',
  } satisfies Bi,
  visit: { en: 'Visit site', zh: '访问站点' } satisfies Bi,
  hoverHint: { en: 'Hover for film', zh: '悬停看片' } satisfies Bi,
  filmLabel: { en: 'Dataset film', zh: '数据影片' } satisfies Bi,
  axis: {
    left: { en: 'Human · Physiological', zh: '人 · 生理' } satisfies Bi,
    right: { en: 'Real robot · Physical', zh: '真机 · 物理' } satisfies Bi,
    center: { en: 'One clock', zh: '一个时钟' } satisfies Bi,
  },
  intent: { en: 'Human intent', zh: '人类意图' } satisfies Bi,
  action: { en: 'Robot action', zh: '机器人动作' } satisfies Bi,
  protocol: { en: 'One protocol', zh: '一套协议' } satisfies Bi,
  ends: {
    human: {
      index: '01',
      name: 'HumanCOIN',
      stat: '12,500 h',
      note: {
        en: '3 tiers · gaze · sEMG · EEG · glove',
        zh: '三层 · 注视 · 肌电 · 脑电 · 手套',
      } satisfies Bi,
      href: SITE.humancoin,
      media: {
        src: 'film/humancoin-hover.mp4',
        poster: 'film/humancoin-hover.jpg',
      },
    },
    robot: {
      index: '02',
      name: 'RoboCOIN',
      stat: '180K+',
      note: {
        en: '15 platforms · 421 tasks · real robots',
        zh: '15 个平台 · 421 个任务 · 真机',
      } satisfies Bi,
      href: SITE.robocoin,
      media: {
        src: 'film/robocoin-hover.mp4',
        poster: 'film/robocoin-hover.jpg',
      },
    },
  },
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
    en: '12 universities and 34 companies. Four across, logos where available.',
    zh: '12 所高校、34 家企业。每排四个，优先使用机构 logo。',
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
    { label: { en: 'GitHub', zh: 'GitHub' }, href: SITE.github, external: true },
  ] as FooterLink[],
  rights: { en: 'Human intent, robot action.', zh: '人的意图，机器人的动作。' } satisfies Bi,
}
