export type Project = {
  slug: string;
  name: string;
  progress: string;
  description: string;
  detail: string;
  metrics: {
    label: string;
    value: string;
  }[];
};

export const projects: Project[] = [
  {
    slug: "campus-nature-education",
    name: "校园自然教育包",
    progress: "已覆盖 12 所学校",
    description: "将订单收益的一部分投入环保课程与气候认知活动。",
    detail:
      "围绕校园自然教育、低碳生活方式和环保传播设计课程包，让孩子和教师都能在可参与的活动中理解气候行动。",
    metrics: [
      { label: "覆盖学校", value: "12 所" },
      { label: "参与学生", value: "3,200+" },
      { label: "课程场次", value: "86 场" },
    ],
  },
  {
    slug: "community-carbon-action",
    name: "社区减碳倡议",
    progress: "累计触达 4,600+ 人",
    description: "以线上传播和线下工作坊结合的方式推动低碳实践。",
    detail:
      "通过社区活动、居民工作坊与线上传播计划，推动低碳出行、垃圾减量和绿色消费成为长期习惯。",
    metrics: [
      { label: "触达人次", value: "4,600+" },
      { label: "线下活动", value: "31 场" },
      { label: "志愿者", value: "180+" },
    ],
  },
  {
    slug: "public-benefit-cobrand-plan",
    name: "公益联名计划",
    progress: "已有 8 个长期项目",
    description: "与公益机构、设计师、企业共同开发可持续文创产品。",
    detail:
      "让可持续商品不只是售卖终点，而是机构传播、品牌共创与公众参与的入口，形成商品、传播、项目反馈闭环。",
    metrics: [
      { label: "合作项目", value: "8 个" },
      { label: "联名商品", value: "26 件" },
      { label: "合作伙伴", value: "14 家" },
    ],
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
