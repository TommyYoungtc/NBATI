/* ============================================================
   HoopType 32 — script.js
   题目数据 · 结果映射 · 渲染引擎 · 交互逻辑
   ============================================================ */

// ===================== QUESTIONS =====================

const questions = [
  {
    id: 1,
    text: "比赛还剩最后 2 分钟，你的球队落后 3 分。你会怎么做？",
    options: [
      { label: "A", text: "我要球，自己创造投篮机会，这是领袖该做的", scores: { C: 1, S: 1, X: 1, F: 1 } },
      { label: "B", text: "观察防守，找到被放空的队友，相信团队", scores: { C: 1, P: 1, X: 1, I: 1 } },
      { label: "C", text: "打一个最稳的战术配合，降低失误风险", scores: { R: 1, P: 1, E: 1, I: 1 } },
      { label: "D", text: "加速节奏，用冲击力撕开防守，打乱对手", scores: { R: 1, S: 1, T: 1, F: 1 } }
    ]
  },
  {
    id: 2,
    text: "面对一个高强度的防守者，你更倾向：",
    options: [
      { label: "A", text: "用华丽的运球和假动作晃开他，展示技术", scores: { C: 1, S: 1, X: 1, F: 1 } },
      { label: "B", text: "呼叫挡拆，逼对手换防，制造错位机会", scores: { C: 1, P: 1, X: 1, I: 1 } },
      { label: "C", text: "用最简洁的动作完成终结——一步过、急停跳投", scores: { R: 1, S: 1, E: 1, I: 1 } },
      { label: "D", text: "把球传给空位更好的队友，让防守轮转自乱", scores: { R: 1, P: 1, E: 1, H: 1 } }
    ]
  },
  {
    id: 3,
    text: "队友连续打铁，情绪低落。你如何回应？",
    options: [
      { label: "A", text: "大声激励全队，用情绪点燃每个人", scores: { C: 1, S: 1, T: 1, F: 1 } },
      { label: "B", text: "主动把球传给手感不好的队友，帮他找回节奏", scores: { C: 1, P: 1, H: 1, I: 1 } },
      { label: "C", text: "自己扛起进攻，减少传球，直到队友回暖", scores: { R: 1, S: 1, E: 1, H: 1 } },
      { label: "D", text: "继续跑战术不变，相信系统会调整回来", scores: { R: 1, P: 1, E: 1, I: 1 } }
    ]
  },
  {
    id: 4,
    text: "你更喜欢哪种得分方式？",
    options: [
      { label: "A", text: "后撤步三分、急停跳投——自己创造投篮空间", scores: { C: 1, S: 1, X: 1, T: 1 } },
      { label: "B", text: "快攻暴扣、转换中完成——把节奏推起来", scores: { R: 1, S: 1, X: 1, T: 1 } },
      { label: "C", text: "接球定点投篮、空切上篮——靠战术跑出机会", scores: { R: 1, P: 1, E: 1, H: 1 } },
      { label: "D", text: "背身单打、低位翻身——在阵地战中一寸一寸吃对手", scores: { C: 1, S: 1, E: 1, H: 1 } }
    ]
  },
  {
    id: 5,
    text: "你的团队正陷入混乱，你需要：",
    options: [
      { label: "A", text: "大声喊战术，亲自指挥每个人的位置", scores: { C: 1, P: 1, X: 1, F: 1 } },
      { label: "B", text: "自己先打出气势，用表现带动队友", scores: { C: 1, S: 1, T: 1, F: 1 } },
      { label: "C", text: "稳住节奏，慢慢来，不犯错误最重要", scores: { R: 1, P: 1, E: 1, I: 1 } },
      { label: "D", text: "靠近教练组，理解最新调整，再传达给队友", scores: { R: 1, P: 1, H: 1, I: 1 } }
    ]
  },
  {
    id: 6,
    text: "你传球的首要目标是：",
    options: [
      { label: "A", text: "找到最有机会得分的人，终结优先", scores: { C: 1, P: 1, T: 1, F: 1 } },
      { label: "B", text: "让每个队友都摸到球，保持全队节奏", scores: { C: 1, P: 1, H: 1, I: 1 } },
      { label: "C", text: "用传球拉开防守，为自己创造后续进攻空间", scores: { C: 1, S: 1, X: 1, F: 1 } },
      { label: "D", text: "安全第一，传给最稳妥的接应点", scores: { R: 1, P: 1, E: 1, I: 1 } }
    ]
  },
  {
    id: 7,
    text: "你更享受哪种比赛风格？",
    options: [
      { label: "A", text: "快节奏、高得分、不停转换——跑起来打", scores: { R: 1, S: 1, X: 1, T: 1 } },
      { label: "B", text: "慢下来磨，每一次攻防都像下棋", scores: { C: 1, P: 1, E: 1, H: 1 } },
      { label: "C", text: "爆发的短时间高潮——一波流带走比赛", scores: { C: 1, S: 1, X: 1, T: 1 } },
      { label: "D", text: "控制比赛节奏，想快就快，想慢就慢", scores: { R: 1, P: 1, E: 1, H: 1 } }
    ]
  },
  {
    id: 8,
    text: "对待赛前准备，你更接近：",
    options: [
      { label: "A", text: "研究对手弱点，针对性地打，找最有效的方式", scores: { R: 1, P: 1, E: 1, I: 1 } },
      { label: "B", text: "准备几套创意打法，临场看对手反应再调整", scores: { C: 1, S: 1, X: 1, F: 1 } },
      { label: "C", text: "相信自己的本能——到了场上自然知道怎么做", scores: { C: 1, S: 1, X: 1, T: 1 } },
      { label: "D", text: "严格执行教练布置，执行力就是一切", scores: { R: 1, P: 1, E: 1, I: 1 } }
    ]
  },
  {
    id: 9,
    text: "你如何处理防守端的协防任务？",
    options: [
      { label: "A", text: "主动出击，用侵略性抢断和补位点燃防守", scores: { C: 1, S: 1, T: 1, F: 1 } },
      { label: "B", text: "阅读进攻者的习惯，预判他的动作再下手", scores: { C: 1, P: 1, X: 1, H: 1 } },
      { label: "C", text: "站在正确的防守位置，不轻易失位", scores: { R: 1, P: 1, E: 1, I: 1 } },
      { label: "D", text: "用身体优势和对抗压制对手", scores: { R: 1, S: 1, E: 1, F: 1 } }
    ]
  },
  {
    id: 10,
    text: "如果教练给你一个全新的战术角色，你：",
    options: [
      { label: "A", text: "兴奋，新的挑战意味着新的发挥空间", scores: { C: 1, S: 1, X: 1, T: 1 } },
      { label: "B", text: "谨慎评估，先搞清楚风险再执行", scores: { R: 1, P: 1, E: 1, I: 1 } },
      { label: "C", text: "先试试看，灵活应变，不行再调整", scores: { C: 1, P: 1, X: 1, H: 1 } },
      { label: "D", text: "核心原则不变——用自己的方式融入新角色", scores: { R: 1, S: 1, E: 1, H: 1 } }
    ]
  },
  {
    id: 11,
    text: "队友和你发生矛盾，你更倾向：",
    options: [
      { label: "A", text: "当面说清楚，甚至可以激烈争论，但说完就翻篇", scores: { C: 1, S: 1, X: 1, F: 1 } },
      { label: "B", text: "冷静下来后再找他谈，用数据和事实说话", scores: { C: 1, P: 1, E: 1, I: 1 } },
      { label: "C", text: "用行动证明——打场上说话，打好自然没问题", scores: { R: 1, S: 1, E: 1, H: 1 } },
      { label: "D", text: "找第三方（教练/老将）调解，避免冲突升级", scores: { R: 1, P: 1, T: 1, I: 1 } }
    ]
  },
  {
    id: 12,
    text: "你最喜欢的进攻起手方式：",
    options: [
      { label: "A", text: "弧顶持球，拉开单打，清空一侧", scores: { C: 1, S: 1, X: 1, F: 1 } },
      { label: "B", text: "把球给低位，然后无球跑动寻找机会", scores: { R: 1, P: 1, X: 1, H: 1 } },
      { label: "C", text: "手递手接球，借掩护直接出手或突破", scores: { R: 1, S: 1, E: 1, T: 1 } },
      { label: "D", text: "高位挡拆，阅读防守，做出最佳决策", scores: { C: 1, P: 1, E: 1, I: 1 } }
    ]
  },
  {
    id: 13,
    text: "一场重要比赛前，你的心理状态更接近：",
    options: [
      { label: "A", text: "兴奋到有点坐不住，恨不得马上上场", scores: { C: 1, S: 1, T: 1, F: 1 } },
      { label: "B", text: "平静专注，脑中在过比赛脚本", scores: { R: 1, P: 1, H: 1, I: 1 } },
      { label: "C", text: "有一点紧张，但转化为专注和动力", scores: { R: 1, S: 1, E: 1, F: 1 } },
      { label: "D", text: "极度专注，外界一切都不存在了", scores: { C: 1, P: 1, E: 1, I: 1 } }
    ]
  },
  {
    id: 14,
    text: "你如何定义个人进步？",
    options: [
      { label: "A", text: "不断尝试新技巧，即使有时会失败", scores: { C: 1, S: 1, X: 1, F: 1 } },
      { label: "B", text: "把已有的技术打磨到极致——少而精", scores: { R: 1, S: 1, E: 1, T: 1 } },
      { label: "C", text: "全面均衡，没有明显短板就是最好的进步", scores: { R: 1, P: 1, E: 1, H: 1 } },
      { label: "D", text: "学别人不会的东西，形成自己的独有武器库", scores: { C: 1, P: 1, X: 1, I: 1 } }
    ]
  },
  {
    id: 15,
    text: "看到对手打出精彩好球，你的第一反应是：",
    options: [
      { label: "A", text: "🔥 下次防住他，用更强回应让他闭嘴", scores: { C: 1, S: 1, T: 1, F: 1 } },
      { label: "B", text: "🤔 研究他是怎么做到的，想想怎么破解", scores: { R: 1, P: 1, X: 1, H: 1 } },
      { label: "C", text: "👍 好球，但我的任务就是不让这种事再发生", scores: { R: 1, P: 1, E: 1, I: 1 } },
      { label: "D", text: "💪 提升自己的比赛，把标准拉到更高", scores: { C: 1, S: 1, E: 1, I: 1 } }
    ]
  },
  {
    id: 16,
    text: "你更希望你被队友记住为：",
    options: [
      { label: "A", text: "那个关键时刻永远敢站出来的狠人", scores: { C: 1, S: 1, X: 1, F: 1 } },
      { label: "B", text: "那个让每个人变得更棒的团队核心", scores: { C: 1, P: 1, E: 1, H: 1 } },
      { label: "C", text: "那个永远可靠、从不掉链子的队友", scores: { R: 1, P: 1, E: 1, I: 1 } },
      { label: "D", text: "那个技术华丽、总能带来惊喜的球员", scores: { R: 1, S: 1, X: 1, T: 1 } }
    ]
  },
  {
    id: 17,
    text: "输掉一场本该赢的比赛后，你：",
    options: [
      { label: "A", text: "火冒三丈，情绪写在脸上，需要时间冷静", scores: { C: 1, S: 1, T: 1, F: 1 } },
      { label: "B", text: "默默回看录像，分析问题出在哪里", scores: { R: 1, P: 1, H: 1, I: 1 } },
      { label: "C", text: "立即召集队友复盘——不把问题留到明天", scores: { C: 1, P: 1, X: 1, F: 1 } },
      { label: "D", text: "转化成训练动力——下次赢回来就是", scores: { R: 1, S: 1, E: 1, I: 1 } }
    ]
  },
  {
    id: 18,
    text: "在团队中，你更容易扮演什么角色？",
    options: [
      { label: "A", text: "灵魂人物——大家看我的情绪和状态", scores: { C: 1, S: 1, T: 1, F: 1 } },
      { label: "B", text: "战术大脑——我来发起进攻、分配球权", scores: { C: 1, P: 1, H: 1, I: 1 } },
      { label: "C", text: "定海神针——稳定输出，大家信赖的依靠", scores: { R: 1, P: 1, E: 1, I: 1 } },
      { label: "D", text: "X 因素——爆发力强，关键时刻能改变比赛", scores: { R: 1, S: 1, X: 1, T: 1 } }
    ]
  },
  {
    id: 19,
    text: "对于球场上的「垃圾话」，你的态度是：",
    options: [
      { label: "A", text: "主动出击——用垃圾话建立心理优势", scores: { C: 1, S: 1, T: 1, F: 1 } },
      { label: "B", text: "用表现回应——得分后一个眼神就够了", scores: { R: 1, S: 1, E: 1, I: 1 } },
      { label: "C", text: "完全无视——专注比赛，不被外界干扰", scores: { R: 1, P: 1, E: 1, I: 1 } },
      { label: "D", text: "笑着回一句——把一切当成游戏的一部分", scores: { C: 1, P: 1, X: 1, F: 1 } }
    ]
  },
  {
    id: 20,
    text: "用一句话总结你的球场哲学，最接近：",
    options: [
      { label: "A", text: "「我来解决」——把球队扛在肩上", scores: { C: 1, S: 1, X: 1, F: 1 } },
      { label: "B", text: "「让每个人变得更好」——胜利是系统工程", scores: { C: 1, P: 1, H: 1, I: 1 } },
      { label: "C", text: "「稳定压倒一切」——不犯错就是最大的贡献", scores: { R: 1, P: 1, E: 1, I: 1 } },
      { label: "D", text: "「速度与激情」——用能量改变比赛节奏", scores: { R: 1, S: 1, X: 1, T: 1 } }
    ]
  }
];

// ===================== RESULTS =====================

const results = {
  "C-S-X-T-F": {
    name: "Russell Westbrook",
    code: "C-S-X-T-F",
    title: "能量风暴",
    tagline: "你像一股不可阻挡的飓风——激情、冲劲、每场比赛都在燃烧全部能量。",
    traits: ["爆炸力「, 」无所畏惧「, 」竞争狂「, 」永不减速「, 」情绪领袖"],
    strengths: [
      "拥有改变比赛节奏的能力，能用一己之力掀起高潮",
      "竞争心极强，从不畏惧大场面",
      "全能输出——得分、篮板、助攻一手抓",
      "越被质疑越强，逆境中反而爆发"
    ],
    blindspots: [
      "情绪波动大，有时会做出非理性决策",
      "持球时间过长可能影响队友节奏",
      "执着于证明自己，偶尔会用力过猛"
    ],
    workStyle: "高能量、高投入。需要挑战和舞台来保持专注，不适合沉闷、重复的任务环境。适合冲劲十足的创业团队或高强度竞争行业。",
    relationshipStyle: "直来直去，藏不住话。你是团队的情绪引擎，但也需要被理解和包容。队友们嘴上不说，但知道有你在就安心。",
    keywords: "爆发 · 能量 · 毫不妥协",
    gradient: "linear-gradient(135deg, #0a0a2e, #1a1a4e, #cc2233)",
    emoji: "⚡",
    shareText: "🏀 我的 HoopType 人格是：Russell Westbrook（C-S-X-T-F）⚡\n「能量风暴」——用激情改变比赛！\n测测你的 NBA 球星人格 👉 HoopType 32"
  },
  "C-S-X-T-I": {
    name: "Derrick Rose",
    code: "C-S-X-T-I",
    title: "风城玫瑰",
    tagline: "你拥有罕见的爆发力与优雅——沉默中爆发，低调中璀璨。",
    traits: ["爆炸第一步「, 」坚韧「, 」优雅暴烈「, 」少年感「, 」沉默领袖"],
    strengths: [
      "天赋异禀的速度和变向能力，让防守无从判断",
      "外表温和但内心极其坚韧，扛过逆境",
      "能在高速中保持身体控制，完成高难度终结",
      "深受队友爱戴，不靠吼靠表现赢得尊重"
    ],
    blindspots: [
      "过于依赖身体爆发，容易忽视节奏控制",
      "不善言辞，有时心事太重独自消化",
      "需要学会在巅峰和低谷间找到平衡"
    ],
    workStyle: "天赋型选手，但在背后下了人们看不到的苦功。适合需要爆发力和个人创造力的岗位。不善于抛头露面，但结果会替你说话。",
    relationshipStyle: "安静但有温度。不热衷社交，但对真正信任的人毫无保留。队友会被你的坚持和真诚打动。",
    keywords: "速度 · 优雅 · 涅槃",
    gradient: "linear-gradient(135deg, #1b1b2f, #ba0c2f, #e8a838)",
    emoji: "🌹",
    shareText: "🏀 我的 HoopType 人格是：Derrick Rose（C-S-X-T-I）🌹\n「风城玫瑰」——沉默中爆发，低调中璀璨！\n测测你的 NBA 球星人格 👉 HoopType 32"
  },
  "C-S-X-H-F": {
    name: "Allen Iverson",
    code: "C-S-X-H-F",
    title: "街头之王",
    tagline: "你是反叛与天赋的化身——用最不可思议的方式在最高舞台证明自己。",
    traits: ["杀手本能「, 」街头气质「, 」不妥协「, 」超级自信「, 」独创性"],
    strengths: [
      "史上最矮的得分王，证明身高从不是障碍",
      "一对一能力顶级，防守者根本无法预测你的下一步",
      "越大的舞台越强，天生的聚光灯动物",
      "忠诚且真实——从不为了取悦别人改变自己"
    ],
    blindspots: [
      "训练态度有时随性，过于依赖天赋",
      "尖锐个性有时会与体系冲突",
      "不容易接受别人的建议，需要充分理由才能说服你"
    ],
    workStyle: "自由、反叛、才华横溢。你受不了死板的流程和官僚主义，需要足够的自主空间。给你一个目标然后别管我怎么完成。",
    relationshipStyle: "兄弟文化至上。你对「自己的人」极其忠诚，但对外界持怀疑态度。需要对方先证明自己配得上你的信任。",
    keywords: "自信 · 街头 · 永不退缩",
    gradient: "linear-gradient(135deg, #1a1a2e, #333355, #b8860b)",
    emoji: "👑",
    shareText: "🏀 我的 HoopType 人格是：Allen Iverson（C-S-X-H-F）👑\n「街头之王」——用天赋打破一切质疑！\n测测你的 NBA 球星人格 👉 HoopType 32"
  },
  "C-S-X-H-I": {
    name: "Kyrie Irving",
    code: "C-S-X-H-I",
    title: "神仙球艺术家",
    tagline: "你的技术让人瞠目结舌——每一次控球都在跳舞，每一记出手都是艺术品。",
    traits: ["极致球感「, 」创造力「, 」关键时刻杀手「, 」独树一帜「, 」哲学气质"],
    strengths: [
      "历史级的控球技术，防守者只能祈祷",
      "大心脏——越到关键时刻出手越冷静",
      "左右手无差别终结，进攻武器库深不可测",
      "独立思考者，有自己独特的世界观"
    ],
    blindspots: [
      "过于相信自己的判断，有时不易合作",
      "存在感时强时弱，出勤和稳定性有起伏",
      "有时过于追求「花哨」而非「简单有效」"
    ],
    workStyle: "你是一个纯粹的工匠——热爱打磨自己的技艺到炉火纯青。独立工作能力极强，但在团队协作中需要找到平衡。适合需要深度专业能力的工作。",
    relationshipStyle: "深邃、复杂、有边界感。你重视深度对话和精神共鸣，无法接受表面社交。和你做朋友的人会被你的才华和独特视角吸引。",
    keywords: "艺术 · 关键 · 独特",
    gradient: "linear-gradient(135deg, #0d1b2a, #1b3a4b, #6b8e23)",
    emoji: "🎯",
    shareText: "🏀 我的 HoopType 人格是：Kyrie Irving（C-S-X-H-I）🎯\n「神仙球艺术家」——每一记出手都是艺术品！\n测测你的 NBA 球星人格 👉 HoopType 32"
  },
  "C-S-E-T-F": {
    name: "Dwyane Wade",
    code: "C-S-E-T-F",
    title: "闪电侠",
    tagline: "你是锐利与激情的集合——用最快的方式解决问题，然后笑着享受胜利。",
    traits: ["效率杀手「, 」领袖气质「, 」无私「, 」关键先生「, 」冠军血统"],
    strengths: [
      "攻防一体，在进攻和防守两端都能统治比赛",
      "高效的决策者——很少做多余的运球或传球",
      "天生的赢家——愿意为胜利做任何牺牲",
      "兼顾个人统治力和团队协作，极其难得"
    ],
    blindspots: [
      "职业生涯三分不算强项，有些技术短板",
      "拼得太猛，身体消耗大，长期健康有隐忧",
      "有时太为团队牺牲自己数据，需要平衡"
    ],
    workStyle: "实干家——不废话、重效率、以结果说话。你是团队里那个既能独立扛活又能带着大家往前冲的人。适合管理岗或核心业务角色。",
    relationshipStyle: "热情且可靠。你是那种朋友遇到事第一时间想到的人。既有大哥的担当，又有兄弟的温度。",
    keywords: "闪电 · 效率 · 冠军心",
    gradient: "linear-gradient(135deg, #001f3f, #cc1122, #e8a838)",
    emoji: "⚡",
    shareText: "🏀 我的 HoopType 人格是：Dwyane Wade（C-S-E-T-F）⚡\n「闪电侠」——最快的方式解决问题！\n测测你的 NBA 球星人格 👉 HoopType 32"
  },
  "C-S-E-T-I": {
    name: "Michael Jordan",
    code: "C-S-E-T-I",
    title: "最后的杀手",
    tagline: "你为胜利而生——任何阻挡在你目标面前的东西都会被碾碎。",
    traits: ["杀手本能「, 」完美主义「, 」统治力「, 」极度好胜「, 」绝对自信"],
    strengths: [
      "拥有史上最强的竞争心——失败对你来说不是选项",
      "技术和身体的完美结合，几乎没有进攻死角",
      "关键时刻从不手软，历史级的终结能力",
      "能把自己和团队都推向极限，追求卓越"
    ],
    blindspots: [
      "对队友要求极高，有时过于苛刻",
      "好胜心可能让人感到压迫感",
      "很难接受自己不在最佳状态的事实"
    ],
    workStyle: "你是那个「要么做到最好，要么别做」的人。对细节极其挑剔，对自己和团队都有极高的标准。适合创业 CEO、顶级销售、竞技类职业。",
    relationshipStyle: "领袖优先。你需要尊重和追随，而非平等闲聊。但你也会用胜利回报所有跟随你的人。",
    keywords: "杀手 · 完美 · 不可阻挡",
    gradient: "linear-gradient(135deg, #1a1a1a, #cc0000, #444444)",
    emoji: "🐐",
    shareText: "🏀 我的 HoopType 人格是：Michael Jordan（C-S-E-T-I）🐐\n「最后的杀手」——为胜利而生的终极竞争者！\n测测你的 NBA 球星人格 👉 HoopType 32"
  },
  "C-S-E-H-F": {
    name: "Kobe Bryant",
    code: "C-S-E-H-F",
    title: "黑曼巴",
    tagline: "你没有天赋这回事——你用凌晨四点的汗水把自己变成了传奇。",
    traits: ["曼巴精神「, 」偏执「, 」技艺大师「, 」终极竞争者「, 」不屈意志"],
    strengths: [
      "历史上最勤奋的球员——用努力把自己推上神坛",
      "关键时刻的终极选择，防守者知道你要做什么也防不住",
      "脚步和假动作的艺术大师，精通每一个技术细节",
      "极端专注——为了目标可以排除一切干扰"
    ],
    blindspots: [
      "有时过于偏执，拒绝信任队友和妥协",
      "对自己和别人都近乎残酷的高标准",
      "退役后依然难以放下竞争心态"
    ],
    workStyle: "独狼式的工匠精神。你把工作当成艺术和修行，不相信捷径。在创意和技术密集型行业能发挥到极致。适合独立贡献者但有极高影响力的角色。",
    relationshipStyle: "苛刻但有爱。你选择的人必须和你一样不满足于平庸。一旦认定一个人，你会用尽全力成就对方。",
    keywords: "勤奋 · 偏执 · 传奇",
    gradient: "linear-gradient(135deg, #552200, #bb2222, #eebb00)",
    emoji: "🐍",
    shareText: "🏀 我的 HoopType 人格是：Kobe Bryant（C-S-E-H-F）🐍\n「黑曼巴」——用汗水把自己变成传奇！\n测测你的 NBA 球星人格 👉 HoopType 32"
  },
  "C-S-E-H-I": {
    name: "Kevin Durant",
    code: "C-S-E-H-I",
    title: "死神",
    tagline: "你是用技术与身高编织的终极难题——简单、高效、无法防守。",
    traits: ["无差别单打「, 」高效「, 」沉默杀手「, 」技术完美「, 」从容致命"],
    strengths: [
      "身高和技术的矛盾结合，对位任何人都是错位",
      "得分如呼吸般自然——从三分到突破无死区",
      "冷静到可怕，很少被情绪影响比赛",
      "在篮网/勇士等环境中证明自己能融入任何体系"
    ],
    blindspots: [
      "不太擅长表达情感，有时显得疏离",
      "对舆论敏感，内心比外表更在意别人的看法",
      "领袖气质不如得分能力突出"
    ],
    workStyle: "一个安静的偏执狂。你不需要聚光灯照亮你的工作成果，数据本身会说话。适合技术研发、创意策划等需要「硬实力」的岗位。",
    relationshipStyle: "慢热但有深度。你交友谨慎，需要时间去信任。一旦信任，你会非常忠诚。你需要的人不需要太多，但要真。",
    keywords: "死神 · 从容 · 无解",
    gradient: "linear-gradient(135deg, #001a33, #1a3a5c, #336633)",
    emoji: "💀",
    shareText: "🏀 我的 HoopType 人格是：Kevin Durant（C-S-E-H-I）💀\n「死神」——简单高效、无法防守！\n测测你的 NBA 球星人格 👉 HoopType 32"
  },
  // --- C-P group ---
  "C-P-X-T-F": {
    name: "Magic Johnson",
    code: "C-P-X-T-F",
    title: "表演大师",
    tagline: "你看比赛的维度和别人不同——传球和笑容就是你的武器。",
    traits: ["传奇视野「, 」感染力「, 」全能「, 」快乐篮球「, 」领袖魅力"],
    strengths: [
      "有史以来最华丽的传球手，让队友变得更简单",
      "能胜任场上任何位置，真正的全能战士",
      "微笑和感染力改变了篮球的娱乐属性",
      "天生领袖——能让每个队友都有参与感"
    ],
    blindspots: [
      "防守端有时过于松懈，依赖天赋而非努力",
      "过于追求华丽忽略基础细节",
      "情绪波动会直接影响场上表现"
    ],
    workStyle: "你是团队氛围的核心塑造者。在你看来，工作的快乐和结果同样重要。适合需要跨部门协调、团队氛围建设的角色。不适合严肃封闭的工作环境。",
    relationshipStyle: "阳光、慷慨、人人喜欢。你是社交磁铁，能轻松和任何人打成一片。但你也要学会给自己留空间。",
    keywords: "视野 · 快乐 · 全能",
    gradient: "linear-gradient(135deg, #002b7f, #d32f2f, #fdd835)",
    emoji: "✨",
    shareText: "🏀 我的 HoopType 人格是：Magic Johnson（C-P-X-T-F）✨\n「表演大师」——快乐和传球就是我的武器！\n测测你的 NBA 球星人格 👉 HoopType 32"
  },
  "C-P-X-T-I": {
    name: "Jason Kidd",
    code: "C-P-X-T-I",
    title: "场上教练",
    tagline: "你比任何人都先看到三步之后的局面——你是场上的教练。",
    traits: ["篮球智商「, 」节奏大师「, 」全能控卫「, 」防守洞察「, 」冷静指挥"],
    strengths: [
      "拥有天生的场上视野，传球像提前预写好剧本",
      "推进转换的节奏把控大师——知道何时加速何时减速",
      "防守端同样出色，用意识和预判弥补速度",
      "能让平庸的队友打出超水平表现"
    ],
    blindspots: [
      "个人得分能力不是顶级，关键时刻缺少终结手段",
      "有时过于追求「正确」而失去「果断」",
      "慢热型——需要时间理解和适应新环境"
    ],
    workStyle: "你是天生的战略家和组织者。你不追求个人英雄主义，而是享受用系统解决问题。适合项目管理、运营管理、团队领导等角色。",
    relationshipStyle: "有距离感的照顾者。你不会和你的人打成一片，但你会默默为他们安排好一切。可靠但节制。",
    keywords: "智慧 · 组织 · 全局",
    gradient: "linear-gradient(135deg, #003366, #0077b6, #e8a838)",
    emoji: "🧠",
    shareText: "🏀 我的 HoopType 人格是：Jason Kidd（C-P-X-T-I）🧠\n「场上教练」——比任何人都先看到三步之后的局面！\n测测你的 NBA 球星人格 👉 HoopType 32"
  },
  "C-P-X-H-F": {
    name: "Luka Doncic",
    code: "C-P-X-H-F",
    title: "魔术师二代",
    tagline: "你用一种老派而华丽的节奏统治比赛——不靠速度，靠智慧。",
    traits: ["节奏控制「, 」创造力「, 」大场面「, 」游戏一般的自信「, 」全能才华"],
    strengths: [
      "在慢节奏中用身体、假动作和节奏变化碾压防守",
      "挡拆阅读能力历史级，能找到每一次防守的裂缝",
      "越关键的比赛越兴奋，天生大舞台演员",
      "后撤步三分和突破终结的双重威胁无解"
    ],
    blindspots: [
      "身体素质不是顶级，到高端防守下效率会下滑",
      "防守端比较被动，容易被针对性攻击",
      "体能管理和专注力偶有波动"
    ],
    workStyle: "你看起来不太认真，但一到关键时刻谁都挡不住。你需要自由度和信任来发挥创造力。适合创意型、策略型、需要临场发挥的工作。",
    relationshipStyle: "外热内冷。和你刚认识会觉得你很放松有趣。深入了解会发现你有自己的节奏和边界。你的密友不多但关系很深。",
    keywords: "节奏 · 创造力 · 享受",
    gradient: "linear-gradient(135deg, #001f3f, #00509e, #b8860b)",
    emoji: "🎩",
    shareText: "🏀 我的 HoopType 人格是：Luka Doncic（C-P-X-H-F）🎩\n「魔术师二代」——不靠速度，靠智慧统治比赛！\n测测你的 NBA 球星人格 👉 HoopType 32"
  },
  "C-P-X-H-I": {
    name: "Nikola Jokic",
    code: "C-P-X-H-I",
    title: "约老师",
    tagline: "你看上去平平无奇，但你用篮球史上最独特的方式统治了比赛。",
    traits: ["独特「, 」篮球智商顶配「, 」非典型领袖「, 」无视评价「, 」全能控球中锋"],
    strengths: [
      "中锋位置上的历史级传球——能做出控卫才有的助攻",
      "对比赛的理解远超常人，永远在正确的位置",
      "不在乎数据和认可——但数据就是爆炸",
      "内线手感柔软，外线投射也在线"
    ],
    blindspots: [
      "运动能力和身体素质平平，高端防守下受限",
      "不太关心「形象管理」，容易让人误解为不在乎",
      "有时过于随性，缺乏紧迫感"
    ],
    workStyle: "你是一个隐藏的王牌。看起来漫不经心，但实际上是团队中不可或缺的大脑。适合需要高智商和策略判断的工作，但不适合强调「形式」和「形象」的环境。",
    relationshipStyle: "爱开玩笑但不轻易交心。你有一种独特的魅力和幽默感，但你真心信任的人不会很多。你的低调是一种选择。",
    keywords: "独特 · 智慧 · 随心所欲",
    gradient: "linear-gradient(135deg, #330011, #661122, #009944)",
    emoji: "🐻",
    shareText: "🏀 我的 HoopType 人格是：Nikola Jokic（C-P-X-H-I）🐻\n「约老师」——用史上最独特的方式统治比赛！\n测测你的 NBA 球星人格 👉 HoopType 32"
  },
  "C-P-E-T-F": {
    name: "LeBron James",
    code: "C-P-E-T-F",
    title: "全能皇帝",
    tagline: "你是力量、技术与大脑的终极结合——一个人就是一套体系。",
    traits: ["全能「, 」持久王者「, 」体系本身「, 」领袖「, 」商业头脑"],
    strengths: [
      "历史级的全面——得分、传球、防守、篮板样样精通",
      "篮球智商顶级，能记住对手所有战术",
      "职业生涯持久度惊人，年过三十仍处巅峰",
      "天生领袖，能让队友打得更好"
    ],
    blindspots: [
      "有时过于注重个人数据全面性",
      "关键时刻偶尔倾向于传球而非自己终结",
      "过于在意媒体和舆论评价"
    ],
    workStyle: "你是那个一加入就把整个系统提升一个档次的人。你是 CEO 型人才——既能亲自上阵，也能穿针引线。适合综合管理、创业者、需要影响力的岗位。",
    relationshipStyle: "你像一个大家长——照顾团队、提携后辈、维护每个人的权益。你有很清晰的个人品牌意识，但对你圈子里的人极度慷慨。",
    keywords: "全能 · 王者 · 体系",
    gradient: "linear-gradient(135deg, #5a2d0c, #b8860b, #fdd835)",
    emoji: "👑",
    shareText: "🏀 我的 HoopType 人格是：LeBron James（C-P-E-T-F）👑\n「全能皇帝」——一个人就是一套体系！\n测测你的 NBA 球星人格 👉 HoopType 32"
  },
  "C-P-E-T-I": {
    name: "Steve Nash",
    code: "C-P-E-T-I",
    title: "风之子",
    tagline: "你是用传球写诗的人——在你看来，让队友变好就是篮球最美的部分。",
    traits: ["无私「, 」精准「, 」推进节奏「, 」技术纯熟「, 」领导力"],
    strengths: [
      "发起快攻的顶级大脑——传球速度和准确度无与伦比",
      "投射精准——历史级的罚球和三分命中率",
      "自我牺牲精神，愿意做让队友发光的事",
      "用节奏和决策而非身体天赋统治比赛"
    ],
    blindspots: [
      "防守端是天然的弱点，容易被针对",
      "身体对抗能力一般，季后赛强度下受影响",
      "对体系要求高，不是那种「扔到场上就能赢」的类型"
    ],
    workStyle: "你是「让体系运转」的润滑剂。不追求个人功劳，但你不在的时候系统立刻出问题。适合需要协调和串联的角色——项目经理、产品经理、组织者。",
    relationshipStyle: "温和、谦逊、有人情味。你通过成就他人来获得满足。你的朋友和同事都觉得你靠谱、好说话、有智慧。",
    keywords: "无私 · 精准 · 创造",
    gradient: "linear-gradient(135deg, #1a3a3a, #227744, #f0c040)",
    emoji: "🌬️",
    shareText: "🏀 我的 HoopType 人格是：Steve Nash（C-P-E-T-I）🌬️\n「风之子」——让队友变好就是最美的篮球！\n测测你的 NBA 球星人格 👉 HoopType 32"
  },
  "C-P-E-H-F": {
    name: "Chris Paul",
    code: "C-P-E-H-F",
    title: "控卫之神",
    tagline: "你对细节的执着近乎偏执——每一个回合都要做到最正确的事。",
    traits: ["完美主义「, 」战术大脑「, 」控场大师「, 」竞争狂「, 」偏执狂"],
    strengths: [
      "控制比赛节奏的大师——知道每一秒该怎么用",
      "中距离跳投可能是史上最致命的武器之一",
      "防守端极其聪明，多次入选最佳防守阵容",
      "能把任何球队带到更高的水平（点石成金效应）"
    ],
    blindspots: [
      "打法过于稳妥，有时缺乏冒险精神",
      "身体耐操性一般，季后赛容易受伤",
      "要求极高，队友有时会觉得太严格"
    ],
    workStyle: "你是那种「每个细节都要到完美」的人。在你的词典里「差不多」就是「不合格」。适合需要精细把控的岗位——运营总监、系统架构、产品把控。",
    relationshipStyle: "严格但有爱。你是那种会记住队友习惯并悄悄调整传球角度的朋友。但你也会因为别人达不到你的标准而沮丧。",
    keywords: "控场 · 完美 · 细节",
    gradient: "linear-gradient(135deg, #003153, #b22222, #d4af37)",
    emoji: "🎯",
    shareText: "🏀 我的 HoopType 人格是：Chris Paul（C-P-E-H-F）🎯\n「控卫之神」——每一个回合都要做到最正确！\n测测你的 NBA 球星人格 👉 HoopType 32"
  },
  "C-P-E-H-I": {
    name: "John Stockton",
    code: "C-P-E-H-I",
    title: "隐形的刀",
    tagline: "你不声不响，但你的名字写在所有历史记录的顶端——稳定就是最可怕的武器。",
    traits: ["持久「, 」沉默高效「, 」挡拆大师「, 」极致纪律「, 」被低估的狠"],
    strengths: [
      "史上最耐久的控卫——几乎不缺席比赛",
      "助攻和抢断历史第一——几十年无人可破",
      "挡拆配合炉火纯青，和 Malone 成为史上最经典的二人组",
      "低调到极致，但效率高到可怕"
    ],
    blindspots: [
      "个人得分爆炸力不足，很少单场爆发",
      "防守靠小动作和预判，不是真正的一对一锁防",
      "过于低调，个人品牌和影响力远低于实力"
    ],
    workStyle: "你是那个「十年如一日」的可靠基石。不追求风光和关注，但你的产出让人无法忽视。适合需要长期专注和稳定输出的专业岗位。",
    relationshipStyle: "沉默、忠诚、经得起时间考验。你不会说什么甜言蜜语，但你能为一个朋友做二十年的事。",
    keywords: "持久 · 低调 · 基石",
    gradient: "linear-gradient(135deg, #1a1a40, #2c3e50, #8e44ad)",
    emoji: "🗡️",
    shareText: "🏀 我的 HoopType 人格是：John Stockton（C-P-E-H-I）🗡️\n「隐形的刀」——稳定就是最可怕的武器！\n测测你的 NBA 球星人格 👉 HoopType 32"
  },
  // --- R-S group ---
  "R-S-X-T-F": {
    name: "Giannis Antetokounmpo",
    code: "R-S-X-T-F",
    title: "希腊怪物",
    tagline: "你用超越常人的身体和一切压不垮的意志，把自己从无人知晓带到世界之巅。",
    traits: ["天赋异禀「, 」上升轨迹「, 」谦逊王者「, 」全能攻防「, 」超级驱动"],
    strengths: [
      "身体硬件是历史级的——身高、臂展、速度、力量的变态结合",
      "从落选秀一路走向 MVP 和总冠军，心理素质强大",
      "攻防转换中的冲击力几乎无法阻挡",
      "防守覆盖面积惊人，能从三分线护框到禁区"
    ],
    blindspots: [
      "投篮不稳定，三分和罚球是明显短板",
      "有时过于依赖身体冲击，遇到针对性防守会波动",
      "关键时刻容易被犯规战术限制"
    ],
    workStyle: "你是一个从底层一步步爬上来的人。你相信努力可以战胜一切。你的成长速度惊人——前一年还不会的事，下一年就变成了特长。适合快速上升期行业。",
    relationshipStyle: "你像一个大家庭的温暖支柱。你的成功从不让你忘记自己从哪来。你对团队忠诚，会为每个人庆祝。",
    keywords: "怪物 · 成长 · 谦逊",
    gradient: "linear-gradient(135deg, #001a1a, #00695c, #b8860b)",
    emoji: "🦌",
    shareText: "🏀 我的 HoopType 人格是：Giannis Antetokounmpo（R-S-X-T-F）🦌\n「希腊怪物」——用意志把自己带到世界之巅！\n测测你的 NBA 球星人格 👉 HoopType 32"
  },
  "R-S-X-T-I": {
    name: "Vince Carter",
    code: "R-S-X-T-I",
    title: "半人半神",
    tagline: "你是那个把篮球变成表演艺术的人——你的扣篮让世界暂停了好几次。",
    traits: ["爆发力「, 」艺术表演「, 」持久「, 」空中传奇「, 」跨时代适应"],
    strengths: [
      "史上最伟大的扣将——扣篮不仅是得分，更是艺术",
      "职业生涯超长并成功转型，从飞人到三分射手",
      "大场面不怯场，奥运会死亡之扣流传至今",
      "技术随着身体退化而进化，展现了适应力"
    ],
    blindspots: [
      "早期有时被认为打球不够「狠」，缺少杀手气质",
      "头几个赛季在猛龙未能带队突破季后赛瓶颈",
      "技术转型后不再是第一进攻选择"
    ],
    workStyle: "你拥有让人惊艳的天赋，但不依赖天赋生存。你知道如何适应变化和延长自己的职业生涯。适合需要创造力和长期发展的行业。",
    relationshipStyle: "你受人尊敬但不一定亲密。人们欣赏你的才华和职业精神。你的朋友圈广泛但不深交。你擅长在需要的时候「上节目」。",
    keywords: "飞翔 · 表演 · 持久",
    gradient: "linear-gradient(135deg, #0a0a2e, #1a1a6e, #b8860b)",
    emoji: "✈️",
    shareText: "🏀 我的 HoopType 人格是：Vince Carter（R-S-X-T-I）✈️\n「半人半神」——把篮球变成表演艺术！\n测测你的 NBA 球星人格 👉 HoopType 32"
  },
  "R-S-X-H-F": {
    name: "Joel Embiid",
    code: "R-S-X-H-F",
    title: "过程大帝",
    tagline: "你才华横溢、情绪丰富——能统治一场比赛，也能被自己的情绪吞没。",
    traits: ["统治力「, 」情绪化「, 」技术全面「, 」嘴炮天赋「, 」大个子演技"],
    strengths: [
      "7 尺身高 + 后卫技术——让大个子华丽回了球场",
      "攻防双向威胁——得分王级别的进攻和 DPOY 级别的防守",
      "低位脚步丰富，还有三分投射",
      "有强大的个人魅力，场内外都是焦点人物"
    ],
    blindspots: [
      "体能管理有问题，容易在季后赛后半段力不从心",
      "情绪波动大会影响比赛判断",
      "容易抱怨裁判而非专注于下一回合"
    ],
    workStyle: "你是一个天生的主角——有才华、有表现欲、有统治力。但你不擅长处理长期压力和逆境。适合需要短期爆发而非持久输出的角色。",
    relationshipStyle: "爱恨分明。你是媒体的金矿，也是对手的眼中钉。你能吸引一群人，也能赶走一群人。真实但不总是好相处。",
    keywords: "才华 · 情绪 · 焦点",
    gradient: "linear-gradient(135deg, #1a0033, #551166, #00ccbb)",
    emoji: "🤴",
    shareText: "🏀 我的 HoopType 人格是：Joel Embiid（R-S-X-H-F）🤴\n「过程大帝」——才华横溢、情绪丰富！\n测测你的 NBA 球星人格 👉 HoopType 32"
  },
  "R-S-X-H-I": {
    name: "Anthony Davis",
    code: "R-S-X-H-I",
    title: "双能巨兽",
    tagline: "你是现代篮球的完美答案——在防守端像噩梦，在进攻端像丝绸。",
    traits: ["攻防一体「, 」独角兽「, 」天赋机器「, 」高效终结「, 」战术支点"],
    strengths: [
      "防守端覆盖一切——能护框、能换防、能协防",
      "进攻端的中距离和面筐攻击几乎无解",
      "大学时期就展现了统治级天赋，进入 NBA 后持续进化",
      "和顶级搭档配合极其默契，是完美的二当家"
    ],
    blindspots: [
      "耐操度是最大的问题——小伤不断",
      "缺乏独立带队证明，尤其在鹈鹕时期",
      "关键时刻不是第一持球选择，依赖队友创造"
    ],
    workStyle: "你是一个高天赋、高效率的贡献者。你不需要成为核心也能发挥巨大价值。适合作为团队中的「技术尖兵」或「关键拼图」。需要好的系统来发挥。",
    relationshipStyle: "低调但有存在感。你不会成为人群的中心，但你的能力和重要性每个人都心知肚明。你需要一个值得信赖的搭档。",
    keywords: "全面 · 高效 · 独角兽",
    gradient: "linear-gradient(135deg, #0d1b2a, #1b3a4b, #9c27b0)",
    emoji: "🦄",
    shareText: "🏀 我的 HoopType 人格是：Anthony Davis（R-S-X-H-I）🦄\n「双能巨兽」——现代篮球的完美答案！\n测测你的 NBA 球星人格 👉 HoopType 32"
  },
  "R-S-E-T-F": {
    name: "Jimmy Butler",
    code: "R-S-E-T-F",
    title: "硬汉",
    tagline: "你用汗水和意志把自己从无名之辈变成了全明星——你的故事就是最好的励志片。",
    traits: ["坚韧「, 」逆袭「, 」铁血防守「, 」领袖「, 」最大心脏"],
    strengths: [
      "真正为自己争取到一切的球员——从首轮末到球队老大",
      "防守端是「恶犬」级别的存在，从不松懈",
      "季后赛升级——常规赛和季后赛判若两人",
      "硬仗中的硬仗——越大的压力发挥越好"
    ],
    blindspots: [
      "有时过于强硬导致和队友产生摩擦",
      "天赋上限有限，高端局中进攻手段不够丰富",
      "三分不稳定，投射需要对手放一步"
    ],
    workStyle: "你是「靠努力干翻一切」最好的代言人。你相信只要有足够多的汗水，就可以追上甚至超越天才。适合需要高强度投入和意志力的环境。",
    relationshipStyle: "不是每个人都受得了你的强度，但真正跟你共事过的人都会尊敬你。你用一种「逼你变好」的方式对待你重视的人。",
    keywords: "硬汉 · 逆袭 · 意志",
    gradient: "linear-gradient(135deg, #1a1a1a, #661111, #cc3333)",
    emoji: "🔥",
    shareText: "🏀 我的 HoopType 人格是：Jimmy Butler（R-S-E-T-F）🔥\n「硬汉」——用汗水和意志改写命运！\n测测你的 NBA 球星人格 👉 HoopType 32"
  },
  "R-S-E-T-I": {
    name: "Kawhi Leonard",
    code: "R-S-E-T-I",
    title: "沉默之爪",
    tagline: "你不说话，但你的手会说话——你用手从别人手中夺走了总冠军。",
    traits: ["机器人般的稳定「, 」沉默的杀手「, 」防守机器「, 」效率模范「, 」大心脏"],
    strengths: [
      "历史级的大手和防守直觉——从外线锁到内线",
      "攻防两端的平衡——最佳防守球员 + 进攻核心",
      "面无表情的杀手——情绪从不外露",
      "季后赛表现稳定提升，两次 FMVP 证明一切"
    ],
    blindspots: [
      "出勤率常年堪忧——负荷管理几乎成了你的标签",
      "太沉默——有时队友和教练不清楚你的想法",
      "缺乏持续的健康赛季来真正巩固历史地位"
    ],
    workStyle: "你是一个安静但致命的专业人士。你不需要热闹、不需要夸奖，你只需要你的工作。适合需要极致专注和独立完成的技术岗位。",
    relationshipStyle: "你很少主动联系别人，但如果你开口，一定是有价值的。你是那种存在感不强但不可或缺的人。人们尊重你的空间和你保持距离的方式。",
    keywords: "沉默 · 防守 · 致命",
    gradient: "linear-gradient(135deg, #111111, #222244, #777777)",
    emoji: "🤚",
    shareText: "🏀 我的 HoopType 人格是：Kawhi Leonard（R-S-E-T-I）🤚\n「沉默之爪」——不说话，但手会说话！\n测测你的 NBA 球星人格 👉 HoopType 32"
  },
  "R-S-E-H-F": {
    name: "Kevin Garnett",
    code: "R-S-E-H-F",
    title: "狼王",
    tagline: "你对胜利的渴望燃烧成了一种纯粹的激情——你会感染所有人，也会吞噬自己。",
    traits: ["激情四射「, 」防守灵魂「, 」话痨领袖「, 」完美主义「, 」垃圾话之王"],
    strengths: [
      "防守端的精神领袖——用喊叫和覆盖面积改变球队防守文化",
      "攻防两端都有影响力，能防守五个位置",
      "用激情扭转球队文化的代表——凯尔特人 08 冠军就是证明",
      "对自己和团队都有极高的标准"
    ],
    blindspots: [
      "过于情绪化，劣势时会「泄气」",
      "进攻单打能力不是历史顶级",
      "有时会对年轻队友过于严厉，产生反效果"
    ],
    workStyle: "你是团队文化的建立者和维护者。你不允许任何人降低标准。适合需要打造团队文化、激发战斗力的角色——军事、体育、创业团队。",
    relationshipStyle: "激烈、忠诚、不加掩饰。你要么是最佳队友，要么是最可怕的对手。你用 100% 的能量面对每一件事。",
    keywords: "激情 · 防守 · 狼性",
    gradient: "linear-gradient(135deg, #002b36, #005b44, #339933)",
    emoji: "🐺",
    shareText: "🏀 我的 HoopType 人格是：Kevin Garnett（R-S-E-H-F）🐺\n「狼王」——用激情感染一切！\n测测你的 NBA 球星人格 👉 HoopType 32"
  },
  "R-S-E-H-I": {
    name: "Dirk Nowitzki",
    code: "R-S-E-H-I",
    title: "德国战车",
    tagline: "你用一种前所未见的方式改变了篮球——大个子的跳投也是一个时代的开始。",
    traits: ["独门绝技「, 」忠诚「, 」谦逊「, 」关键时刻硬「, 」国际标杆"],
    strengths: [
      "金鸡独立后仰跳投——一个不可复制的标志性武器",
      "一个人带领小牛夺得队史首冠，季后赛表现堪称传奇",
      "职业生涯忠诚度极高——21 年一队",
      "重新定义了大个子的投射能力"
    ],
    blindspots: [
      "防守端速度和横向移动都不算好",
      "巅峰期被贴上「软」标签，直到夺冠才洗刷",
      "过分谦逊，有时缺少领袖的霸气"
    ],
    workStyle: "你用别人想不到的方式做到了极致。你不追随潮流，你创造潮流。适合需要独特专业能力和长期深耕的行业。",
    relationshipStyle: "友善、温暖、有风度。你是那种每个人都会说「他怎么这么好」的人。你的忠诚让别人无条件信任你。你是一个让人舒服的存在。",
    keywords: "独特 · 忠诚 · 传奇",
    gradient: "linear-gradient(135deg, #002d62, #0066b3, #ffcc00)",
    emoji: "🇩🇪",
    shareText: "🏀 我的 HoopType 人格是：Dirk Nowitzki（R-S-E-H-I）🇩🇪\n「德国战车」——用前所未见的方式改变了篮球！\n测测你的 NBA 球星人格 👉 HoopType 32"
  },
  // --- R-P group ---
  "R-P-X-T-F": {
    name: "Draymond Green",
    code: "R-P-X-T-F",
    title: "防守大脑",
    tagline: "你可能得分不多，但你是让一切运转的引擎——没了你，体系就散了。",
    traits: ["防守领袖「, 」激情引擎「, 」全能防守「, 」话多行动更多「, 」体系核心"],
    strengths: [
      "防守端的大脑——能指挥全队防守轮转",
      "罕见的防守多面手——从中锋防到控卫",
      "传球和策应能力远高于同位置",
      "永不停歇的激情和垃圾话能点燃全队"
    ],
    blindspots: [
      "个人进攻能力有限，容易被放空",
      "情绪有时失控，导致技术犯规或驱逐",
      "离开特定体系后能力会大幅下滑"
    ],
    workStyle: "你不是那个刷数据的人，但你是那个让系统正常运转的人。适合运营管理、团队协调、需要沟通和组织的岗位。",
    relationshipStyle: "直率到炸裂。你对朋友全力保护，对对手毫不留情。你可能会不小心越界，但你的出发点永远是团队利益。",
    keywords: "防守 · 组织 · 火力",
    gradient: "linear-gradient(135deg, #003066, #ffd700, #006633)",
    emoji: "🛡️",
    shareText: "🏀 我的 HoopType 人格是：Draymond Green（R-P-X-T-F）🛡️\n「防守大脑」——让一切运转的引擎！\n测测你的 NBA 球星人格 👉 HoopType 32"
  },
  "R-P-X-T-I": {
    name: "Manu Ginobili",
    code: "R-P-X-T-I",
    title: "妖刀",
    tagline: "你用最不寻常的方式打球——欧洲步、鬼魅传球、还有一颗为国争光的心。",
    traits: ["创造力「, 」欧洲步之父「, 」妖气「, 」第六人传奇「, 」阿根廷英雄"],
    strengths: [
      "创造力爆棚——欧洲步和背后传球改变了NBA得分方式",
      "从替补席站起来的传奇——最佳第六人的最高境界",
      "国际赛场不输任何美国球星——率阿根廷梦碎雅典",
      "关键时刻不手软，敢于做「不合理的事」"
    ],
    blindspots: [
      "打法过于冒险导致失误有时偏高",
      "身体素质一般，不是纯天赋型球员",
      "在体系端是完美配角但不是合格老大"
    ],
    workStyle: "你是一个超出模板的创意天才。你不会按常理出牌，但结果总是好的。适合创意行业、内容创作、需要跳出框架思考的岗位。最讨厌「以前都是这样做的」。",
    relationshipStyle: "有趣、鬼马、让人意想不到。你有一种特殊的幽默感和智慧。你总能用一种巧妙的方式让人佩服。你朋友不多但是真的铁。",
    keywords: "妖气 · 创意 · 金牌",
    gradient: "linear-gradient(135deg, #003333, #006666, #c9b037)",
    emoji: "🗡️",
    shareText: "🏀 我的 HoopType 人格是：Manu Ginobili（R-P-X-T-I）🗡️\n「妖刀」——用最不寻常的方式统治比赛！\n测测你的 NBA 球星人格 👉 HoopType 32"
  },
  "R-P-X-H-F": {
    name: "Larry Bird",
    code: "R-P-X-H-F",
    title: "大鸟传奇",
    tagline: "你用一种「我比你们都聪明」的方式打球——顺便用垃圾话告诉你结果。",
    traits: ["篮球智商「, 「垃圾话」, 」竞争心「, 」全面技术「, 」白人也能跳"],
    strengths: [
      "史上最聪明的白人球员之一——预判对手的每一步",
      "垃圾话和实力的结合体——不只是嘴上说，确实能做",
      "关键时刻的终结能力被严重低估——生涯多次绝杀",
      "全能前锋——得分、篮板、助攻、抢断都在顶级"
    ],
    blindspots: [
      "运动能力平平，靠技术和意识弥补",
      "背伤影响职业生涯长度和巅峰期",
      "区域防守出现后效率有一定影响"
    ],
    workStyle: "你是凭实力让别人闭嘴的那种人。你用结果说话，享受过程中的挑战和竞争。适合需要综合能力和战略思维的领导岗位。",
    relationshipStyle: "你需要匹配的对手而不是追随者。你通过竞争建立关系。你喜欢聪明、好胜、有自己想法的人。和你做朋友要有被怼的觉悟。",
    keywords: "聪明 · 垃圾话 · 竞争",
    gradient: "linear-gradient(135deg, #005533, #008844, #ffcc00)",
    emoji: "🦅",
    shareText: "🏀 我的 HoopType 人格是：Larry Bird（R-P-X-H-F）🦅\n「大鸟传奇」——我比你们都聪明！\n测测你的 NBA 球星人格 👉 HoopType 32"
  },
  "R-P-X-H-I": {
    name: "Pau Gasol",
    code: "R-P-X-H-I",
    title: "欧洲支柱",
    tagline: "你用优雅和技术证明了——内线不必粗鲁，温柔也能统治。",
    traits: ["技术流「, 」优雅「, 」团队优先「, 」高球商「, 」国际冠军"],
    strengths: [
      "欧洲内线的技术天花板——低位脚步和勾手柔和",
      "传球和策应能力远超同代中锋",
      "完美适配三角进攻，是加索尔兄弟的哥哥",
      "从孟菲斯到洛杉矶证明了自己在任何体系都能成功"
    ],
    blindspots: [
      "身体对抗能力中等，遇到纯力量型中锋吃亏",
      "防守端节奏偏慢，换防小个子吃力",
      "性格偏温和，缺少领袖的「凶狠」"
    ],
    workStyle: "你是一个团队至上的技术派。不争功、不贪球权，但数据会说话。适合需要专业技能和协作精神的环境——尤其在国际化团队中有优势。",
    relationshipStyle: "温和、周到、有教养。你是团队里那个让大家凝聚在一起的人。你不吼不叫，但大家都愿意听你的。你的朋友会说你是一个「让人舒服」的人。",
    keywords: "技术 · 团队 · 优雅",
    gradient: "linear-gradient(135deg, #0d1b2a, #1b3a4b, #6b8e23)",
    emoji: "🌍",
    shareText: "🏀 我的 HoopType 人格是：Pau Gasol（R-P-X-H-I）🌍\n「欧洲支柱」——温柔也能统治比赛！\n测测你的 NBA 球星人格 👉 HoopType 32"
  },
  "R-P-E-T-F": {
    name: "Klay Thompson",
    code: "R-P-E-T-F",
    title: "佛祖",
    tagline: "你不抢球权、不搞花哨——但当你拿球时，篮网就已经在期待被撕裂的声音。",
    traits: ["纯射手「, 」无球大师「, 」不占球权「, 」超级爆发「, 」防守铁闸"],
    strengths: [
      "历史上最纯粹的射手之一——接球投的节奏无人能及",
      "单节 37 分的神迹——爆发力深不见底",
      "不占球权的顶级三维球星（三分+防守+无球）",
      "防守端同样出色，是冠军级 3D 天花板"
    ],
    blindspots: [
      "持球进攻能力有限，不适合单独带队",
      "大伤后状态和移动能力有不可逆的下降",
      "发挥波动较大——可以 40 分也可以 4 分"
    ],
    workStyle: "你是团队中最可靠的专业贡献者。你不需要当领导，但你的专业能力无可替代。适合技术专家、核心执行者等角色。你的方式就是卓越。",
    relationshipStyle: "随和但有自己的世界。你不会和每个人都深交，但和你相处很轻松。你有你自己的悠闲节奏，不被外界打扰。",
    keywords: "专注 · 爆发 · 纯粹",
    gradient: "linear-gradient(135deg, #1a1a2e, #222244, #d4af37)",
    emoji: "☯️",
    shareText: "🏀 我的 HoopType 人格是：Klay Thompson（R-P-E-T-F）☯️\n「佛祖」——不抢球权，但篮网为我撕裂！\n测测你的 NBA 球星人格 👉 HoopType 32"
  },
  "R-P-E-T-I": {
    name: "Ray Allen",
    code: "R-P-E-T-I",
    title: "君子雷",
    tagline: "你的投篮像钟表一样精准——每一个动作都经过千锤百炼的打磨。",
    traits: ["精准「, 」自律「, 」职业精神「, 」史上最美跳投「, 」关键三分"],
    strengths: [
      "史上最标准的投篮姿势——教科书般的投射技术",
      "职业道德的标杆——训练狂，对自己极其严格",
      "大心脏——2013 年总决赛 G6 扳平三分载入史册",
      "职业生涯超长，状态保持能力一流"
    ],
    blindspots: [
      "不擅长创造自己的投篮机会，需要体系支持",
      "防守端不是最强项，速度一般",
      "个性独立，不太喜欢混圈子，有时会被孤立"
    ],
    workStyle: "你对「标准」二字的态度是——一丝不苟。你做每件事都有自己的流程和节奏。适合需要高度自律的职业——医生、工程师、飞行员、研究人员。",
    relationshipStyle: "自律、独立、有边界。你尊重别人所以希望你也被尊重。你不需要很多朋友，但你要求深度的质量。",
    keywords: "精准 · 自律 · 关键",
    gradient: "linear-gradient(135deg, #0a1628, #1a3a5c, #c0c0c0)",
    emoji: "🎯",
    shareText: "🏀 我的 HoopType 人格是：Ray Allen（R-P-E-T-I）🎯\n「君子雷」——千锤百炼的精准！\n测测你的 NBA 球星人格 👉 HoopType 32"
  },
  "R-P-E-H-F": {
    name: "Tim Duncan",
    code: "R-P-E-H-F",
    title: "石佛",
    tagline: "你是篮球史上最无情的稳定力量——从不慌乱、从不特别、但总是赢。",
    traits: ["稳定「, 」基石「, 」基本功「, 」沉默领袖「, 」胜利机器"],
    strengths: [
      "史上最稳定的大前锋——二十年如一日的高效表现",
      "防守端是真正的基石——盖帽和防守站位历史级别",
      "团队第一——为了胜利降薪、改变角色、从不抱怨",
      "赢家——五大核心冠军，真正的王朝基石"
    ],
    blindspots: [
      "媒体存在感极低，个人品牌营销几乎为零",
      "运动能力巅峰有限，不是飞天遁地型",
      "职业生涯末期移动速度大幅下滑"
    ],
    workStyle: "你是那种「往那儿一放就放心」的人。不耍花招、不抢功、不惹事，但事情到你手上就稳了。适合所有需要「可靠」的岗位——财务、法务、工程。",
    relationshipStyle: "安静但有趣。你以为他很无聊？那是你没听过他的更衣室冷笑话。他不争不抢，但所有人心里都有他的位置。不喧哗，但被尊重。",
    keywords: "稳定 · 基石 · 求胜",
    gradient: "linear-gradient(135deg, #1a1a2e, #2c3e50, #95a5a6)",
    emoji: "🗿",
    shareText: "🏀 我的 HoopType 人格是：Tim Duncan（R-P-E-H-F）🗿\n「石佛」——从不慌乱、但总是赢！\n测测你的 NBA 球星人格 👉 HoopType 32"
  },
  "R-P-E-H-I": {
    name: "Hakeem Olajuwon",
    code: "R-P-E-H-I",
    title: "大梦",
    tagline: "你的脚步如梦似幻——你教会了整个联盟什么叫内线艺术。",
    traits: ["梦幻脚步「, 」防守之神「, 」优雅「, 」勤奋「, 」技术 perfectionist"],
    strengths: [
      "梦幻脚步——史上最有影响力的低位技术",
      "盖帽历史第一——真正的防守端统治力",
      "1994 年单核带队夺冠，击败了一众伟大中锋",
      "职业生涯后期开发出稳定中投，持续进化"
    ],
    blindspots: [
      "早期有时过于依赖身体素质而非技术",
      "离开火箭后状态下降明显",
      "过于完美主义，对队友要求严苛"
    ],
    workStyle: "你把工作做成艺术。你相信技术可以超越天赋。你对自己的要求是「可以做得更好」。适合需要不断精进的技能型工作——手艺人、艺术家、工程师。",
    relationshipStyle: "严格但不缺乏温度。你期望每个人都能像你一样努力。你欣赏那些和你一样不断打磨自己的人。和你有共同追求的人会成为一生的朋友。",
    keywords: "脚步 · 防守 · 艺术",
    gradient: "linear-gradient(135deg, #001122, #003344, #cc0000)",
    emoji: "🔄",
    shareText: "🏀 我的 HoopType 人格是：Hakeem Olajuwon（R-P-E-H-I）🔄\n「大梦」——让脚步如梦似幻！\n测测你的 NBA 球星人格 👉 HoopType 32"
  }
};

// ===================== APP STATE =====================

let currentQuestion = 0;          // 0-indexed
let answers = new Array(questions.length).fill(null);  // stores selected option index
let totalQuestions = questions.length;

// DOM refs
const homePanel = document.getElementById('home');
const quizPanel = document.getElementById('quiz');
const resultPanel = document.getElementById('result');

const questionNumber = document.getElementById('question-number');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options');
const progressBar = document.getElementById('progress-bar');
const progressText = document.getElementById('progress-text');
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');
const btnStart = document.getElementById('btn-start');
const btnRetake = document.getElementById('btn-retake');
const btnCopy = document.getElementById('btn-copy');
const toast = document.getElementById('toast');

// ===================== RENDER FUNCTIONS =====================

function showPanel(panel) {
  [homePanel, quizPanel, resultPanel].forEach(p => p.classList.remove('active'));
  panel.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderQuestion(index) {
  const q = questions[index];
  questionNumber.textContent = `第 ${index + 1} 题`;
  questionText.textContent = q.text;

  // Progress
  const pct = ((index + 1) / totalQuestions) * 100;
  progressBar.style.width = pct + '%';
  progressText.textContent = `${index + 1} / ${totalQuestions}`;

  // Options
  optionsContainer.innerHTML = '';
  q.options.forEach((opt, optIndex) => {
    const div = document.createElement('div');
    div.className = 'option';
    if (answers[index] === optIndex) {
      div.classList.add('selected');
    }
    const labelSpan = document.createElement('span');
    labelSpan.className = 'option-label';
    labelSpan.textContent = opt.label;
    div.appendChild(labelSpan);
    div.appendChild(document.createTextNode(opt.text));
    div.dataset.index = optIndex;
    div.addEventListener('click', () => selectOption(index, optIndex));
    optionsContainer.appendChild(div);
  });

  // Nav buttons
  btnPrev.disabled = index === 0;
  if (index === totalQuestions - 1) {
    btnNext.textContent = '🏆 查看我的球星人格';
  } else {
    btnNext.textContent = '下一题 →';
  }
}

function selectOption(questionIdx, optionIdx) {
  answers[questionIdx] = optionIdx;
  // Update UI highlight
  const opts = optionsContainer.querySelectorAll('.option');
  opts.forEach((el, i) => {
    el.classList.toggle('selected', i === optionIdx);
  });
}

function calculateResult() {
  const scores = { C: 0, R: 0, S: 0, P: 0, X: 0, E: 0, T: 0, H: 0, F: 0, I: 0 };

  questions.forEach((q, qi) => {
    const chosen = answers[qi];
    if (chosen === null || chosen === undefined) return;
    const opt = q.options[chosen];
    for (const [dim, val] of Object.entries(opt.scores)) {
      if (scores[dim] !== undefined) scores[dim] += val;
    }
  });

  const code =
    (scores.C >= scores.R ? 'C' : 'R') + '-' +
    (scores.S >= scores.P ? 'S' : 'P') + '-' +
    (scores.X >= scores.E ? 'X' : 'E') + '-' +
    (scores.T >= scores.H ? 'T' : 'H') + '-' +
    (scores.F >= scores.I ? 'F' : 'I');

  return results[code] || results['C-S-E-H-F']; // fallback
}

function renderResult(data) {
  // Banner
  const banner = document.getElementById('result-banner');
  banner.style.background = data.gradient;

  document.getElementById('result-emoji').textContent = data.emoji;
  document.getElementById('result-player').textContent = data.name;

  const codeEl = document.getElementById('result-code');
  codeEl.textContent = data.code;

  // Cards
  document.getElementById('result-title').textContent = data.title;
  document.getElementById('result-tagline').textContent = data.tagline;

  // Traits
  const traitsEl = document.getElementById('result-traits');
  traitsEl.innerHTML = '';
  data.traits.forEach(t => {
    const span = document.createElement('span');
    span.className = 'trait-tag';
    span.textContent = t;
    traitsEl.appendChild(span);
  });

  // Strengths
  const strengthsEl = document.getElementById('result-strengths');
  strengthsEl.innerHTML = '';
  data.strengths.forEach(s => {
    const li = document.createElement('li');
    li.textContent = s;
    strengthsEl.appendChild(li);
  });

  // Blindspots
  const blindspotsEl = document.getElementById('result-blindspots');
  blindspotsEl.innerHTML = '';
  data.blindspots.forEach(b => {
    const li = document.createElement('li');
    li.textContent = b;
    blindspotsEl.appendChild(li);
  });

  document.getElementById('result-workStyle').textContent = data.workStyle;
  document.getElementById('result-relationshipStyle').textContent = data.relationshipStyle;
  document.getElementById('result-keywords').textContent = data.keywords;
}

// ===================== NAVIGATION =====================

function goToQuestion(index) {
  if (index < 0 || index >= totalQuestions) return;
  currentQuestion = index;
  renderQuestion(currentQuestion);
}

function goNext() {
  // Check answered
  if (answers[currentQuestion] === null) {
    showToast('请先选择一个选项');
    return;
  }

  if (currentQuestion === totalQuestions - 1) {
    // Calculate result
    const data = calculateResult();
    renderResult(data);
    showPanel(resultPanel);
  } else {
    goToQuestion(currentQuestion + 1);
  }
}

function goPrev() {
  if (currentQuestion > 0) {
    goToQuestion(currentQuestion - 1);
  }
}

function resetQuiz() {
  currentQuestion = 0;
  answers = new Array(totalQuestions).fill(null);
}

// ===================== SHARE =====================

function getShareText(data) {
  return data.shareText + '\n\n🏠 hoopytype-32.netlify.app';
}

async function copyShare() {
  const data = calculateResult();
  const text = getShareText(data);

  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      showToast('✅ 分享文案已复制到剪贴板！');
    } else {
      // Fallback
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      showToast('✅ 分享文案已复制到剪贴板！');
    }
  } catch {
    showToast('⚠️ 复制失败，请手动复制');
  }
}

// ===================== TOAST =====================

let toastTimer = null;

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2500);
}

// ===================== EVENT LISTENERS =====================

btnStart.addEventListener('click', () => {
  resetQuiz();
  goToQuestion(0);
  showPanel(quizPanel);
});

btnPrev.addEventListener('click', goPrev);

btnNext.addEventListener('click', goNext);

btnRetake.addEventListener('click', () => {
  resetQuiz();
  showPanel(homePanel);
});

btnCopy.addEventListener('click', copyShare);

// Keyboard support
document.addEventListener('keydown', (e) => {
  if (!quizPanel.classList.contains('active')) return;

  if (e.key === 'ArrowLeft') {
    goPrev();
  } else if (e.key === 'ArrowRight' || e.key === 'Enter') {
    goNext();
  } else if (e.key >= '1' && e.key <= '4') {
    const idx = parseInt(e.key) - 1;
    const opts = optionsContainer.querySelectorAll('.option');
    if (opts[idx]) {
      selectOption(currentQuestion, idx);
    }
  }
});

// ===================== INIT =====================
// Everything starts hidden; home panel is active by default in HTML
// This is just to ensure initial state

console.log('🏀 HoopType 32 loaded — enjoy!');
