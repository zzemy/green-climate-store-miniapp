export const userProfile = {
  name: "绿色行动伙伴",
  level: "气候行动支持者",
  greenPoints: 1280,
  carbonReduction: "86kg",
  joinedDays: 142,
};

export const userOrders = [
  {
    id: "ORD-202603-001",
    title: "地球呼吸香薰礼盒",
    status: "待发货",
    amount: "¥129",
    items: ["地球呼吸香薰礼盒 × 1"],
    consignee: "绿色行动伙伴",
    address: "待完善的默认地址信息",
    note: "希望使用环保包装，减少一次性填充物。",
  },
  {
    id: "ORD-202603-002",
    title: "森林共生手账本",
    status: "已完成",
    amount: "¥49",
    items: ["森林共生手账本 × 1"],
    consignee: "绿色行动伙伴",
    address: "示例地址：上海市静安区绿色路 88 号",
    note: "用于自然教育活动记录。",
  },
];

export const userActions = [
  {
    title: "我的心愿单",
    description: "查看已收藏的绿色商品与公益联名单品。",
    href: "/wishlist",
  },
  {
    title: "我的购物车",
    description: "管理待结算商品，后续可接入下单和地址信息。",
    href: "/cart",
  },
  {
    title: "公益参与记录",
    description: "查看你支持过的项目、传播活动与减碳行动足迹。",
    href: "/projects",
  },
  {
    title: "我的订单",
    description: "查看订单进度、公益回执与后续反馈。",
    href: "/orders",
  },
];
