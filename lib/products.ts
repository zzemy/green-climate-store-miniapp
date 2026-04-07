export type ProductCategory =
  | "低碳出行"
  | "自然文创"
  | "公益联名"
  | "环保礼赠";

export type Product = {
  slug: string;
  name: string;
  price: number;
  tag: string;
  category: ProductCategory;
  impact: string;
  description: string;
  details: string[];
};

export const products: Product[] = [
  {
    slug: "carbon-trace-canvas-bag",
    name: "碳迹森林帆布袋",
    price: 59,
    tag: "再生棉",
    category: "低碳出行",
    impact: "每售出 1 件，支持低碳出行倡导与绿色生活传播。",
    description: "用可持续面料装下日常，也装下一次低碳出行的态度。",
    details: [
      "采用再生棉混纺面料，兼顾耐用性与环保表达。",
      "适合通勤、买菜、活动物料收纳等多场景使用。",
      "可用于公益活动伴手礼与绿色品牌联名传播。",
    ],
  },
  {
    slug: "climate-action-tumbler",
    name: "气候行动保温杯",
    price: 89,
    tag: "环保不锈钢",
    category: "低碳出行",
    impact: "帮助减少一次性杯具使用，强化日常减塑习惯。",
    description: "减少一次性杯具使用，把绿色生活变成每天的习惯。",
    details: [
      "双层保温设计，适合办公室、通勤和户外场景。",
      "可作为企业ESG活动和公益传播礼品。",
      "支持印制公益口号与项目视觉。",
    ],
  },
  {
    slug: "earth-breath-aroma-box",
    name: "地球呼吸香薰礼盒",
    price: 129,
    tag: "公益联名",
    category: "公益联名",
    impact: "每售出一份，即支持自然教育与社区减碳倡议。",
    description: "每售出一份，即支持公益机构开展自然教育与减碳倡议。",
    details: [
      "适合作为节日礼盒、公益众筹衍生品与品牌联名礼赠。",
      "礼盒内可附带公益项目介绍卡与行动倡议卡。",
      "强化购买者对公益去向与项目成效的感知。",
    ],
  },
  {
    slug: "city-cycling-reflector-sticker",
    name: "城市骑行反光贴",
    price: 39,
    tag: "绿色出行",
    category: "低碳出行",
    impact: "鼓励骑行通勤与低碳出行，提升城市安全与传播性。",
    description: "为通勤骑行者设计的环保反光贴，兼顾安全、识别与公益表达。",
    details: [
      "适用于自行车、头盔、电脑包与行李箱。",
      "低门槛、小体积，适合线下公益活动分发。",
      "兼具公共倡导和日常使用属性。",
    ],
  },
  {
    slug: "forest-symbiosis-notebook",
    name: "森林共生手账本",
    price: 49,
    tag: "FSC纸张",
    category: "自然文创",
    impact: "采用环保纸材，传递自然友好消费理念。",
    description: "记录生活、行动与灵感，也让纸张使用更接近可持续。",
    details: [
      "使用FSC认证纸张，面向自然教育与校园活动场景。",
      "适合作为志愿者记录本、活动打卡本与文创周边。",
      "可扩展成公益项目定制版本。",
    ],
  },
  {
    slug: "zero-waste-gift-set",
    name: "零废弃礼赠套装",
    price: 159,
    tag: "企业公益礼赠",
    category: "环保礼赠",
    impact: "适合活动礼赠与ESG传播，提升绿色行动可见度。",
    description: "面向企业与公益活动的成套礼赠方案，兼顾设计感与行动倡导。",
    details: [
      "可组合帆布袋、徽章、杯套、倡议卡等多个单品。",
      "适用于论坛、展会、公益活动和员工关怀场景。",
      "便于后续接入企业定制化配置与报价流程。",
    ],
  },
];

export const catalogCategories = [
  "全部",
  "低碳出行",
  "自然文创",
  "公益联名",
  "环保礼赠",
] as const;

export type SupportRoute = {
  category: ProductCategory;
  projectSlug: string;
  projectName: string;
  summary: string;
};

export const supportRoutes: SupportRoute[] = [
  {
    category: "低碳出行",
    projectSlug: "community-carbon-action",
    projectName: "社区减碳倡议",
    summary: "支持低碳出行倡导、减塑习惯养成和社区绿色行动。",
  },
  {
    category: "自然文创",
    projectSlug: "campus-nature-education",
    projectName: "校园自然教育包",
    summary: "支持校园环保课程、自然教育活动和气候认知传播。",
  },
  {
    category: "公益联名",
    projectSlug: "public-benefit-cobrand-plan",
    projectName: "公益联名计划",
    summary: "支持公益机构、设计师和企业共创长期可持续商品。",
  },
  {
    category: "环保礼赠",
    projectSlug: "public-benefit-cobrand-plan",
    projectName: "公益联名计划",
    summary: "支持活动礼赠合作、联名开发和长期公益协作计划。",
  },
] as const;

export const supportJourneySteps = [
  {
    title: "先按场景挑商品",
    description: "从通勤、自用、送礼或活动采购出发，更快缩小选择范围。",
  },
  {
    title: "每类商品对应公益方向",
    description: "商品详情会说明这笔订单优先连接到哪个项目或合作计划。",
  },
  {
    title: "项目页持续更新反馈",
    description: "下单后除了订单记录，还能继续看到项目进展与阶段结果。",
  },
] as const;

export const impactStats = [
  { value: "12,480kg", label: "预计年度减碳量" },
  { value: "36所", label: "自然教育支持学校" },
  { value: "8个", label: "长期合作公益项目" },
];

export const impactProjects = [
  {
    slug: "campus-nature-education",
    name: "校园自然教育包",
    progress: "已覆盖 12 所学校",
    description: "将订单收益的一部分投入环保课程与气候认知活动。",
  },
  {
    slug: "community-carbon-action",
    name: "社区减碳倡议",
    progress: "累计触达 4,600+ 人",
    description: "以线上传播和线下工作坊结合的方式推动低碳实践。",
  },
  {
    slug: "public-benefit-cobrand-plan",
    name: "公益联名计划",
    progress: "已有 8 个长期项目",
    description: "与公益机构、设计师、企业共同开发可持续文创产品。",
  },
];

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getSupportRouteByCategory(category: ProductCategory) {
  return supportRoutes.find((route) => route.category === category);
}
