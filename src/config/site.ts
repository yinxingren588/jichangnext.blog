export interface PresetGoal {
  id: string;
  title: string;
  metric: string;
  description: string;
  actionItems: string[];
}

export const SITE_CONFIG = {
  name: "next机场",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://jichangnext.blog",
  title: "next机场 — 机场怎么选？哪一个才是首选",
  description:
    "聚焦机场选购指南、线路对比、晚高峰实测与首选推荐，帮你避开跑路与超售坑，找到真正适合自己的主力方案。",
  tagline: "少走弯路，选对你的主力机场",
  navLinks: [
    { href: "/", label: "首页" },
    { href: "/picks", label: "首选榜单" },
    { href: "/posts", label: "全部文章" },
    { href: "/about", label: "预设目标 & 关于" },
  ],
  categories: ["全部", "选购指南", "首选推荐", "横向对比", "深度评测"] as const,
};

export const PRESET_GOALS: PresetGoal[] = [
  {
    id: "goal-authority",
    title: "目标一：建立“选机场”决策标尺",
    metric: "核心转化：回答“怎么选”",
    description:
      "不堆砌晦涩网络术语，用晚高峰测速、流媒体/AI解锁、倍率规则与客服响应四个硬指标，让新手 5 分钟看懂机场好坏。",
    actionItems: [
      "维护 1 篇置顶《机场选购总纲》作为全站流量入口",
      "所有评测统一使用同一套测速时段与打分标准",
    ],
  },
  {
    id: "goal-top-pick",
    title: "目标二：给出清晰的“首选”结论",
    metric: "核心转化：回答“选哪一个”",
    description:
      "拒绝“全都挺好”的模棱两可，按预算（入门性价比 / 稳定主力 / 高端专线）与场景（AI 工具 / 流媒体 / 远程办公）给出唯一首选与备选。",
    actionItems: [
      "每月更新一次《首选榜单》对比矩阵，淘汰掉队商家",
      "为每个首选方案标注明确适用人群与不适用人群",
    ],
  },
  {
    id: "goal-trust",
    title: "目标三：长期口碑与防跑路预警",
    metric: "核心留存：读者信任与回访",
    description:
      "坚持不接无底线软广，公开记录跑路前兆、节点缩水与限速套路，用真实长期跟踪建立“next机场”的独立评测口碑。",
    actionItems: [
      "设置“月付优先 / 避坑清单”提醒，降低读者沉没成本",
      "建立订阅或书签回访机制，定期复测老牌机场",
    ],
  },
  {
    id: "goal-seo",
    title: "目标四：长尾搜索流量闭环",
    metric: "核心增长：自然搜索精准获客",
    description:
      "围绕“机场推荐”“性价比机场”“稳定机场首选”“ChatGPT 解锁机场”等高频搜索词持续产出结构化文章，形成稳定的自然流量池。",
    actionItems: [
      "每篇文章配备结构化摘要（TL;DR）与对比表格",
      "保持静态导出架构，确保极速加载与搜索引擎友好",
    ],
  },
];
