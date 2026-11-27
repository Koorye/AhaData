export type UsageDirection = 'vla' | 'wam' | 'wm' | 'benchmark' | 'other'

export interface UsageWork {
  id: string
  name: string
  direction: UsageDirection
  org: string
}

export const DIRECTION_LABEL: Record<UsageDirection, string> = {
  vla: 'VLA',
  wam: 'WAM',
  wm: 'World model',
  benchmark: 'Benchmark',
  other: 'Other',
}

export const DIRECTION_ORDER: UsageDirection[] = ['vla', 'wam', 'wm', 'benchmark', 'other']

/**
 * 82 documented usages of RoboCOIN, grouped only by model direction.
 * This is a record count, not a deduplicated work count: the two RoboHarness
 * entries and the two Verdi/VERDI entries are kept as they appear in the
 * source. Institutions are the main paper affiliations, abbreviated by hand.
 */
export const USAGE: UsageWork[] = [
  // VLA — 29 training records
  { id: 'tf2-steering', name: 'TF²-Steering', direction: 'vla', org: 'Zhejiang University; Shanghai Innovation Institute; Westlake University; Fudan University' },
  { id: 'a1', name: 'A1', direction: 'vla', org: 'Sun Yat-sen University; MBZUAI; Spatialtemporal AI' },
  { id: 'activescale', name: 'ActiveScale', direction: 'vla', org: 'Carnegie Mellon University; HKUST (Guangzhou)' },
  { id: 'atom-ego', name: 'AtomEgo', direction: 'vla', org: 'INFIFORCE; Lionrock AI Lab; The University of Hong Kong; Tongji University; Huazhong University of Science and Technology' },
  { id: 'being-h05', name: 'Being-H0.5', direction: 'vla', org: 'BeingBeyond Team' },
  { id: 'beyond-data-scaling', name: 'Beyond Data Scaling', direction: 'vla', org: 'StarVLA' },
  { id: 'champ', name: 'CHAMP', direction: 'vla', org: 'D-Robotics; Institute of Automation, CAS' },
  { id: 'from-pixels-to-actions', name: 'From Pixels to Actions', direction: 'vla', org: 'S-Lab, Nanyang Technological University; SenseTime Research; Ropedia' },
  { id: 'h-vla', name: 'H-VLA', direction: 'vla', org: 'Samsung R&D Institute China-Beijing; Samsung AI Center' },
  { id: 'hex', name: 'HEX', direction: 'vla', org: 'Beijing Innovation Center of Humanoid Robotics; Xi’an Jiaotong University; Nankai University; Peking University' },
  { id: 'joyai-ra', name: 'JoyAI-RA 0.5', direction: 'vla', org: 'Joy Future Academy, JD' },
  { id: 'machenbodied-u0', name: 'MachEmbodied-U0', direction: 'vla', org: 'Li Auto Inc.' },
  { id: 'meituan-robotics-0', name: 'Meituan-Robotics-0', direction: 'vla', org: 'Meituan Robotics Team' },
  { id: 'mm-abc', name: 'MM-ABC', direction: 'vla', org: 'Xspark AI; HKUST (Guangzhou); Tsinghua University; The University of Hong Kong' },
  { id: 'native-video-action', name: 'Native Video-Action Pretraining', direction: 'vla', org: 'Robbyant Technology' },
  { id: 'one-policy', name: 'One Policy, Many Embodiments', direction: 'vla', org: 'Xiaomi Embodied Intelligence Team; University of Macau' },
  { id: 'pdrvla', name: 'PDRVLA', direction: 'vla', org: 'Peking University; JD.com' },
  { id: 'qwen-robotmanip', name: 'Qwen-RobotManip', direction: 'vla', org: 'Qwen Team, Alibaba Group' },
  { id: 'qwen-vla', name: 'Qwen-VLA', direction: 'vla', org: 'Qwen Team, Alibaba Group' },
  { id: 'reki', name: 'REKI', direction: 'vla', org: 'Kyutai; Inria; École nationale des ponts et chaussées' },
  { id: 'rotvla', name: 'RotVLA', direction: 'vla', org: 'Wangxuan Institute, Peking University; Xiaomi Robotics; Institute of Automation, CAS' },
  { id: 'rynnunify', name: 'RynnUnify', direction: 'vla', org: 'DAMO Academy, Alibaba Group; Hupan Lab' },
  { id: 'rynnvla-latent', name: 'RynnVLA-Latent', direction: 'vla', org: 'DAMO Academy, Alibaba; Hong Kong Embodied AI Lab; CUHK; Hupan Lab; PUMC' },
  { id: 'scap', name: 'SCAP', direction: 'vla', org: 'Tongji University; Peking University; Fudan University; JD Future Academy' },
  { id: 'sla', name: 'SLA', direction: 'vla', org: 'HKUST (Guangzhou); OLA Dimensions; Beijing Academy of Artificial Intelligence; Tsinghua University' },
  { id: 'thinkworld', name: 'ThinkWorld', direction: 'wam', org: 'NVIDIA; KAIST' },
  { id: 'vpp2', name: 'Video Prediction Policy 2', direction: 'wam', org: 'Robotera; Tsinghua University; HKUST (Guangzhou); UC Berkeley; Shanghai Jiao Tong University' },
  { id: 'vlaflow', name: 'VLAFlow', direction: 'vla', org: 'Li Auto Inc.; Beijing University of Posts and Telecommunications; CUHK' },
  { id: 'wall-oss', name: 'Wall-OSS-0.5', direction: 'vla', org: 'X Square Robot Team' },

  // WAM — 18 training records
  { id: 'abot-m05', name: 'ABot-M0.5', direction: 'wam', org: 'AMAP CV Lab, Alibaba Group' },
  { id: 'aha-wam', name: 'AHA-WAM', direction: 'wam', org: 'Shanghai Jiao Tong University; Shanghai AI Laboratory; Baidu AI Cloud; The University of Hong Kong' },
  { id: 'deltawam', name: 'DeltaWAM', direction: 'wam', org: 'Peking University; AI2 Robotics' },
  { id: 'ewam', name: 'EWAM', direction: 'wam', org: 'Yinwang Intelligent Technology Co. Ltd' },
  { id: 'greenwam', name: 'GreenWAM', direction: 'wam', org: 'Brain Team, Sber Robotics Center' },
  { id: 'rift', name: 'Keep the Future, Drop the Rollout (RIFT)', direction: 'wam', org: 'Australian National University; FreiNexus; Beijing Normal University' },
  { id: 'last05', name: 'LaST0.5', direction: 'wam', org: 'Peking University; CUHK; Simplexity Robotics' },
  { id: 'lda-1b', name: 'LDA-1B', direction: 'wam', org: 'Peking University; Galbot; Institute of Automation, CAS; BAAI; Tsinghua University; Sun Yat-sen University; NVIDIA' },
  { id: 'motionwam', name: 'MotionWAM', direction: 'wam', org: 'Mondo Robotics; HKUST (Guangzhou); HKUST' },
  { id: 'mv-wam', name: 'MV-WAM', direction: 'wam', org: 'Peking University; Beijing Institute for General Artificial Intelligence' },
  { id: 'openwam-composable', name: 'OpenWAM (composable framework)', direction: 'wam', org: 'Stanford University' },
  { id: 'openwam-nus', name: 'OpenWAM (pretraining exploration)', direction: 'wam', org: 'National University of Singapore; Tsinghua University; Peking University; The University of Hong Kong; Zhejiang University; CUHK; Shanghai Jiao Tong University' },
  { id: 'swam', name: 'SWAM', direction: 'wam', org: 'Shanghai Jiao Tong University; Shanghai Innovation Institute; Noematrix Ltd; Westlake University; Tongji University' },
  { id: 'uniflowwam', name: 'UniFlowWAM', direction: 'wam', org: 'MVIG, Shanghai Jiao Tong University; Shanghai Innovation Institute; Noematrix' },
  { id: 'uniwam', name: 'UniWAM', direction: 'wam', org: 'UniWAM Team' },
  { id: 'wla3', name: 'WLA3', direction: 'wam', org: 'Joy Future Academy, JD Group' },
  { id: 'worldbridge', name: 'WorldBridge', direction: 'wam', org: 'Joy Future Academy' },
  { id: 'zimablue', name: 'ZimaBlue', direction: 'wam', org: 'Joy Future Academy' },

  // WM — 12 training records
  { id: 'causal-world-modeling', name: 'Causal World Modeling for Robot Control', direction: 'wm', org: 'Robbyant (Ant Group)' },
  { id: 'causalwm', name: 'CausalWM', direction: 'wm', org: 'Aether AI; UC San Diego; Vanderbilt University' },
  { id: 'dreamx-phi', name: 'DreamX-Phi 1.0', direction: 'wm', org: 'DreamX Team, Alibaba (AMAP-ML)' },
  { id: 'learning-transferable-dynamics', name: 'Learning Transferable Dynamics Priors', direction: 'wm', org: 'Fudan University; Shanghai Innovation Institute; Shanghai Jiao Tong University; McGill University' },
  { id: 'paiworld', name: 'PAIWorld', direction: 'wm', org: 'Institute of AI for Industries, Chinese Academy of Sciences' },
  { id: 'primesim', name: 'PrimeSim', direction: 'wm', org: 'PrimeBot Research; Southeast University; Shanghai Jiao Tong University; CUHK; UCAS; Beihang University; Peking University; Shanghai Innovation Institute' },
  { id: 'proworld', name: 'ProWorld', direction: 'wm', org: 'Sun Yat-sen University; University of Macau; MBZUAI; Meituan; South China University of Technology' },
  { id: 'rethinking-video-autoencoders', name: 'Rethinking Video Autoencoders', direction: 'wm', org: 'Kyutai; LIGM, ENPC, IP Paris, CNRS, UGE; UC Berkeley' },
  { id: 'robocoach', name: 'RoboCoach', direction: 'wm', org: 'Renmin University of China; Tsinghua University; University of Nottingham; BAAI; Shanghai Qizhi Institute' },
  { id: 'viewdreamer', name: 'ViewDreamer', direction: 'wm', org: 'Meta AI; Imperial College London' },
  { id: 'worldline', name: 'WorldLine', direction: 'wm', org: 'HKUST; Joy Future Academy; Peking University; CUHK' },
  { id: 'xiaomi-robotics-u0', name: 'Xiaomi-Robotics-U0', direction: 'wm', org: 'Xiaomi Robotics' },

  // Tokenizer / value / harness — 5 training records
  { id: 'nat', name: 'NAT', direction: 'vla', org: 'The University of Texas at Dallas; Stanford University' },
  { id: 'x-tokenizer', name: 'X-Tokenizer', direction: 'other', org: 'X Square Robot; City University of Hong Kong; Tsinghua University' },
  { id: 'rynnvalue', name: 'RynnValue', direction: 'other', org: 'DAMO Academy, Alibaba Group; Hupan Lab' },
  { id: 'roboharness-1', name: 'RoboHarness (v1)', direction: 'other', org: 'Zhejiang University' },
  { id: 'roboharness-2', name: 'RoboHarness (v2)', direction: 'other', org: 'Zhejiang University' },

  // Base data / secondary builds — 11 records
  { id: 'abot-m0', name: 'ABot-M0', direction: 'vla', org: 'AMAP CV Lab, Alibaba Group' },
  { id: 'abot-physworld', name: 'ABot-PhysWorld', direction: 'wam', org: 'AMAP CV Lab, Alibaba Group' },
  { id: 'dataclaw0', name: 'DataClaw0', direction: 'other', org: 'Xi’an Jiaotong University; UCAS; Shenzhen University of Advanced Technology; Tsinghua University' },
  { id: 'predictive-long-horizon', name: 'Predictive Long-Horizon Progress Modeling', direction: 'wm', org: 'RIMBOT; Tsinghua University; Peking University' },
  { id: 'qwen-robotworld', name: 'Qwen-RobotWorld', direction: 'wm', org: 'Qwen Team, Alibaba Group' },
  { id: 'roboatom', name: 'RoboAtom', direction: 'vla', org: 'Shanghai Artificial Intelligence Laboratory; Zhejiang University; Fudan University; Tsinghua University; Shanghai Jiao Tong University' },
  { id: 'robogene', name: 'RoboGene', direction: 'other', org: 'Peking University; Beijing Institute of Technology; Beihang University' },
  { id: 'rxbrain', name: 'RxBrain', direction: 'wam', org: 'Tencent Robotics X; Futian Laboratory, Tencent; Tencent Hunyuan Team' },
  { id: 'rynnworld-4d', name: 'RynnWorld-4D', direction: 'wm', org: 'DAMO Academy, Alibaba Group; Hong Kong Embodied AI Lab; CUHK; Hupan Lab' },
  { id: 'worldolympiad', name: 'WorldOlympiad', direction: 'benchmark', org: 'Zhejiang University; DAMO Academy, Alibaba Group; HKUST; Monash University; TRE, Alibaba Group' },
  { id: 'zero-wam', name: 'Zero-WAM', direction: 'wam', org: 'Robbyant; HKUST (Guangzhou); HKUST' },

  // Benchmarks — 5 records
  { id: 'lary', name: 'LARY', direction: 'benchmark', org: 'Meituan' },
  { id: 'verdi', name: 'Verdi: Retrieval Is Not Transfer', direction: 'benchmark', org: 'Tsinghua University; BAAI; University of Macau; University of Electronic Science and Technology of China; Zhejiang University' },
  { id: 'verdi-verified', name: 'VERDI: Verified Contradictions', direction: 'benchmark', org: 'Tsinghua University' },
  { id: 'world-models-native-lam', name: 'World Models as Native Latent Action Models', direction: 'wm', org: 'SenseTime Research; S-Lab, Nanyang Technological University; ACE Robotics' },
  { id: 'world-value-models', name: 'World Value Models', direction: 'wm', org: 'ByteDance Seed; Peking University; Tsinghua University' },

  // Fine-tune data — 2 records
  { id: 'beyond-viewpoint', name: 'Beyond Viewpoint Generalization', direction: 'other', org: 'HKUST (Guangzhou); Shenzhen University; Beijing Jiaotong University; CUHK' },
  { id: 'repwam', name: 'RepWAM', direction: 'wam', org: 'Institute of Trustworthy Embodied AI, Fudan University; Robbyant, Ant Group; HKUST' },
]
