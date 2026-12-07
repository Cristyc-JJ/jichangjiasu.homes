export interface NavChild {
  label: string;
  href: string;
  desc?: string;
}

export interface NavItem {
  label: string;
  href: string;
  description: string;
  children?: NavChild[];
}

export const SITE = {
  name: '机速研究所',
  englishName: 'JICHANG JIASU · SPEED LAB',
  domain: 'https://jichangjiasu.homes',
  tagline: '2026机场推荐、品牌评测、套餐价格与网络线路图谱',
  description:
    '机速研究所专注于机场推荐、机场品牌资料、套餐价格对比、网络线路知识和客户端使用指南，为用户提供结构化的网络加速服务选购参考。',
  lang: 'zh-CN',
  // 生产环境构建自动输出 index, follow；开发预览 (astro dev) 保持 noindex, nofollow
  isProductionIndexable: true,
  contactEmail: 'editorial@jichangjiasu.homes',
  lastUpdated: '2026-12-07',
  disclosureShort:
    '内容透明声明：本站部分注册入口包含推广合作链接，不会增加您的购买成本。推荐排序基于公开套餐架构、线路类型与编辑部资料分析，并非实时测速跑分；未进行实际测试的数据绝不虚构。',
} as const;

export const PRIMARY_NAV: NavItem[] = [
  {
    label: '2026推荐',
    href: '/recommend/',
    description: '2026机场推荐与分场景专题',
    children: [
      { label: '2026 机场推荐总览', href: '/recommend/', desc: '按真实需求 30 秒速选方案' },
      { label: '新手机场选购指南', href: '/guides/beginner-airport-buying-guide/', desc: '零基础 6 步核对清单' },
      { label: '月付 vs 年付成本对比', href: '/guides/monthly-vs-yearly-airport-plans/', desc: '周期风险与单价模型' },
      { label: '便宜机场避坑指南', href: '/articles/budget-airport-guide-2026/', desc: '10–20 元月付理性选购' },
    ],
  },
  {
    label: '排行榜',
    href: '/ranking/',
    description: '可筛选机场综合推荐榜',
    children: [
      { label: '2026 机场综合排行榜', href: '/ranking/', desc: '按线路、协议与月付价实时筛选' },
      { label: '机场品牌横向对比', href: '/compare/', desc: '双品牌参数并排对照矩阵' },
    ],
  },
  {
    label: '品牌档案',
    href: '/brands/',
    description: '12 家机场品牌资料档案库',
    children: [
      { label: '12 家品牌档案大全', href: '/brands/', desc: '全部入库机场独立档案入口' },
      { label: '边缘节点 EdgeNova', href: '/brands/bianyuanjiedian/', desc: '全线 IPLC · 200+ 节点' },
      { label: '极连云 JiLianYun', href: '/brands/jilianyun/', desc: '全 IPLC + 多站 BGP' },
      { label: '光年梯 Lightyear', href: '/brands/guangnianti/', desc: '全程 IPLC 物理专线' },
      { label: '可信云 Kosing Cloud', href: '/brands/kexinyun/', desc: 'IEPL + IPLC 专线架构' },
    ],
  },
  { label: '套餐价格', href: '/pricing/', description: '月付/年付/一次性流量价格对比' },
  { label: '品牌对比', href: '/compare/', description: '12 家品牌核心参数横向对比' },
  { label: '深度评测', href: '/reviews/', description: '单品牌 3000+ 字深度分析' },
  {
    label: '知识百科',
    href: '/knowledge/',
    description: '线路、协议、选购与排障',
    children: [
      { label: '网络加速知识库总览', href: '/knowledge/', desc: '线路、协议、基础与排障合集' },
      { label: 'IPLC 与 IEPL 专线区别', href: '/knowledge/iplc-vs-iepl-explained/', desc: '跨境专线架构详解' },
      { label: '2026 主流代理协议对比', href: '/knowledge/proxy-protocols-comparison-2026/', desc: 'VLESS / Trojan / Hy2' },
      { label: '机场流量倍率是什么意思', href: '/knowledge/airport-traffic-multiplier/', desc: '1x 与高倍率节点计算' },
      { label: '晚高峰速度慢故障排查', href: '/knowledge/evening-peak-troubleshooting/', desc: 'DNS、分流与节点排障' },
    ],
  },
  {
    label: '客户端教程',
    href: '/tutorials/',
    description: 'Clash Verge Rev / Shadowrocket / sing-box',
    children: [
      { label: '全部客户端教程', href: '/tutorials/', desc: '全平台客户端选型与配置' },
      { label: 'Clash Verge Rev 教程', href: '/tutorials/clash-verge-rev-guide/', desc: 'Windows / macOS / Linux' },
      { label: 'Shadowrocket iOS 教程', href: '/tutorials/shadowrocket-ios-guide/', desc: 'iPhone / iPad 小火箭配置' },
      { label: 'sing-box & Mihomo 教程', href: '/tutorials/sing-box-client-guide/', desc: '现代多端内核进阶配置' },
    ],
  },
];
