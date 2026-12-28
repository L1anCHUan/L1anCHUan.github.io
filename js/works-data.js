/**
 * 作品数据配置文件
 * --------------------------------------------------
 * 以后替换真实作品只需要改这里：
 * 1. cover：把视频封面截图放进 assets/images/ 文件夹，
 *    然后把下面的 cover 改成 'assets/images/你的截图.jpg'
 * 2. url：填入作品原片链接（抖音分享链接、B站 BV 链接、公众号/视频号文章链接均可）。
 *    填了 url 之后，作品弹窗里的「观看原片」按钮会自动点亮，可直接跳转。
 * 3. 想加新作品？直接复制一整段 { ... } 往下加即可。
 */
window.WORKS_DATA = [
  {
    id: "douyin-column",
    category: "short",
    featured: true,
    badge: "抖音 · 独立全流程",
    title: "游戏茶馆抖音短视频栏目",
    metric: "最高单条播放 120 万",
    subMetric: "累计独立产出 75 条",
    role: "选题挖掘 / 文案撰写 / 剪辑制作",
    cover: "assets/images/works/douyin-1.jpg",
    visual: {
      type: "film",
      bg: "#161823",
      frames: [
        { src: "assets/images/works/douyin-1.jpg", note: "2.7万赞" },
        { src: "assets/images/works/douyin-2.jpg", note: "1.8万赞" },
        { src: "assets/images/works/douyin-3.jpg", note: "3527赞" },
        { src: "assets/images/works/douyin-4.jpg", note: "4548赞" }
      ]
    },
    url: "", // TODO: 粘贴爆款视频或合集链接，例如 https://www.douyin.com/video/xxxx
    summary: "独立负责游戏茶馆抖音短视频栏目的选题挖掘、文案撰写与剪辑制作，累计产出 75 条视频，打造多条爆款内容，最高单条播放量达 120 万。",
    highlights: [
      "从选题源头介入，围绕游戏热点、玩家情绪与行业动态寻找高传播切口，而非只做剪辑执行。",
      "独立完成文案脚本与后期成片，熟悉抖音平台的快节奏叙事、前 3 秒留存与封面标题包装。",
      "栏目累计稳定产出 75 条视频，最高单条播放量突破 120 万，形成可复用的选题判断与制作流程。"
    ]
  },
  {
    id: "bilibili-longform",
    category: "long",
    featured: false,
    badge: "B 站 · 深度长视频",
    title: "游戏茶馆 B 站长视频栏目",
    metric: "参与视频播放量均破万",
    subMetric: "选题 · 文案 · 剪辑全链路参与",
    role: "选题构思 / 文案撰写 / 剪辑制作",
    cover: "assets/images/works/bili-card.jpg",
    visual: {
      type: "plate",
      theme: "plum",
      tag: "BILIBILI / UGC",
      title: "游戏茶馆君",
      lines: ["B 站深度长视频栏目", "选题 · 文案 · 剪辑"],
      image: "assets/images/works/bili-card.jpg"
    },
    url: "", // TODO: 粘贴 B 站代表作 BV 链接
    summary: "深度参与 B 站长视频栏目的选题构思、文案撰写与剪辑制作，参与制作的视频播放量均破万。",
    highlights: [
      "参与中长视频的选题论证与结构设计，兼顾游戏内容的深度拆解与观看节奏。",
      "承担文案撰写与成片剪辑工作，熟悉 B 站用户对内容密度、信息准确性与叙事逻辑的要求。",
      "参与制作的栏目视频播放量均破万，具备长视频从策划到落地的完整协作经验。"
    ]
  },
  {
    id: "industry-news",
    category: "news",
    featured: false,
    badge: "视频号 · To B 快讯",
    title: "游戏行业快讯制作",
    metric: "抖音向视频号转型期主力执行",
    subMetric: "面向 To B 持续稳定供稿",
    role: "快讯选题 / 视频制作 / 行业信息梳理",
    cover: "assets/images/works/wechat-card.jpg",
    visual: {
      type: "plate",
      theme: "wechat",
      tag: "WECHAT / 视频号",
      title: "行业快讯",
      lines: ["公众号与视频号矩阵", "To B 行业资讯窗口"],
      image: "assets/images/works/wechat-card.jpg"
    },
    url: "", // TODO: 粘贴视频号或相关链接
    summary: "在栏目重心由抖音转向微信视频号后，负责游戏行业快讯的选题与制作，为公司 To B 业务持续输出视频新闻快讯，积累了较强的游戏行业认知。",
    highlights: [
      "栏目重心从抖音转向微信视频号期间，快速适配新平台的节奏与受众差异。",
      "持续追踪游戏行业动态并完成快讯选题与制作，服务公司 To B 商业客户的资讯需求。",
      "在高频快讯生产中建立行业信息敏感度，对厂商动态、产品节点与市场趋势形成扎实认知。"
    ]
  },
  {
    id: "golden-tea-award",
    category: "project",
    featured: false,
    badge: "年末重点项目",
    title: "「金茶奖」宣传物料制作",
    metric: "公司年度核心活动支持",
    subMetric: "多线并行、如期保质交付",
    role: "活动宣传物料 / 视觉内容制作",
    cover: "assets/images/works/jincha-kv.jpg",
    visual: {
      type: "ambient",
      image: "assets/images/works/jincha-kv.jpg",
      bg: "#040E46"
    },
    url: "", // TODO: 粘贴金茶奖相关视频或报道链接
    summary: "在保障日常长视频栏目与游戏快讯制作的同时，高效完成公司年末核心活动「金茶奖」相关宣传物料，如期保质交付。",
    highlights: [
      "在游戏行业年度重要奖项「金茶奖」期间承担宣传物料制作任务。",
      "日常栏目更新与活动节点并行推进，具备较强的时间管理与多线任务执行能力。",
      "严格对齐公司品牌与活动调性，保障物料在宣传节点前如期、保质交付。"
    ]
  },
  {
    id: "if-game-show",
    category: "project",
    featured: false,
    badge: "To C 新业务",
    title: "「if游戏展」项目策划与宣传",
    metric: "参与新业务前期策划",
    subMetric: "策划与物料落地双线参与",
    role: "项目策划 / 宣传物料制作",
    cover: "assets/images/works/ifshow-poster.jpg",
    visual: {
      type: "poster",
      bg: "#1D1D1B",
      tag: "INFINITE FEST · 2026",
      title: "if",
      sub: "游戏展",
      lines: ["To C 项目策划", "宣传视觉落地"],
      image: "assets/images/works/ifshow-poster.jpg"
    },
    url: "", // TODO: 粘贴 if 游戏展宣传链接
    summary: "参与公司面向 C 端的「if游戏展」项目策划，并承担相关宣传物料的制作，助力新业务宣传落地。",
    highlights: [
      "参与公司从媒体内容向线下/展会业务延伸的 To C 新项目「if游戏展」前期策划。",
      "不仅负责执行物料，更介入前期策划讨论，理解面向普通玩家群体的展会卖点与传播逻辑。",
      "独立完成相关宣传物料的制作与落地，推动新业务宣传从概念走向实际触达。"
    ]
  },
  {
    id: "shishan-festival",
    category: "project",
    featured: false,
    badge: "校园影展实践",
    title: "「狮山影像节」筹备与策划",
    metric: "电影节策划全流程实践",
    subMetric: "广播电视编导专业实践",
    role: "影展筹备 / 策划执行",
    cover: "assets/images/works/shishan-film.jpg",
    visual: {
      type: "blend",
      tag: "FILM FESTIVAL",
      title: "狮山影像节",
      lines: ["影展筹备与策划执行"],
      image: "assets/images/works/shishan-film.jpg"
    },
    url: "", // TODO: 如有影展推文或海报链接可填入
    summary: "参与筹划「狮山影像节」，在电影节筹备与策划工作中深度投入执行，对影展筹备策划的全流程与协作方式有较强的理解和实践积累。",
    highlights: [
      "在校期间深度参与「狮山影像节」的筹备与策划执行工作。",
      "了解影展从主题策划、片单组织到宣传落地的协作方式与基本流程。",
      "结合广播电视编导专业背景，将影视制作知识延伸至线下文化活动的整体运营。"
    ]
  }
];

window.WORK_CATEGORIES = [
  { key: "all", label: "全部项目" },
  { key: "short", label: "抖音短视频" },
  { key: "long", label: "B 站长视频" },
  { key: "news", label: "行业快讯" },
  { key: "project", label: "活动与展会" }
];
