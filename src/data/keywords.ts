export interface KeywordMapping {
  keyword: string;
  tier: '核心词' | '一级专题' | '二级专题' | '三级长尾';
  intent: string;
  targetUrl: string;
  status: '已上线' | '规划中';
}

// 关键词到页面唯一映射表（防止多页内耗竞争同一搜索意图）
export const KEYWORD_MAP: KeywordMapping[] = [
  { keyword: '2026机场推荐', tier: '核心词', intent: '综合选型与年度精选导航', targetUrl: '/', status: '已上线' },
  { keyword: '2026机场推荐专题', tier: '一级专题', intent: '按场景细分推荐与选购决策', targetUrl: '/recommend/', status: '已上线' },
  { keyword: '2026机场排行榜', tier: '一级专题', intent: '可筛选机场综合对比列表', targetUrl: '/ranking/', status: '已上线' },
  { keyword: '机场品牌大全', tier: '一级专题', intent: '机场品牌结构化档案查询', targetUrl: '/brands/', status: '已上线' },
  { keyword: '机场套餐价格对比', tier: '一级专题', intent: '月付/年付/一次性流量价格横向对比', targetUrl: '/pricing/', status: '已上线' },
  { keyword: '稳定机场推荐', tier: '一级专题', intent: 'IEPL/IPLC 高稳定场景选型', targetUrl: '/articles/stable-airport-selection-2026/', status: '已上线' },
  { keyword: '便宜机场推荐', tier: '一级专题', intent: '低价月付、高性价比方案与风险提示', targetUrl: '/articles/budget-airport-guide-2026/', status: '已上线' },
  { keyword: 'IPLC和IEPL有什么区别', tier: '三级长尾', intent: '专线线路原理与架构对比', targetUrl: '/knowledge/iplc-vs-iepl-explained/', status: '已上线' },
  { keyword: '机场流量倍率是什么意思', tier: '三级长尾', intent: '流量计费倍率计算与避坑', targetUrl: '/knowledge/airport-traffic-multiplier/', status: '已上线' },
  { keyword: '机场月付和年付哪个好', tier: '三级长尾', intent: '付款周期风险控制与成本分析', targetUrl: '/guides/monthly-vs-yearly-airport-plans/', status: '已上线' },
  { keyword: '新手机场选购指南', tier: '二级专题', intent: '零基础选机场 6 步核对清单', targetUrl: '/guides/beginner-airport-buying-guide/', status: '已上线' },
  { keyword: 'Clash Verge Rev怎么使用机场订阅', tier: '三级长尾', intent: '桌面端订阅导入与 TUN/分流配置', targetUrl: '/tutorials/clash-verge-rev-guide/', status: '已上线' },
  { keyword: 'Shadowrocket小火箭使用教程', tier: '三级长尾', intent: 'iOS 订阅导入与规则分流设置', targetUrl: '/tutorials/shadowrocket-ios-guide/', status: '已上线' },
  { keyword: '机场晚高峰速度下降怎么办', tier: '三级长尾', intent: '晚高峰拥堵排查与协议/节点切换策略', targetUrl: '/knowledge/evening-peak-troubleshooting/', status: '已上线' },
  { keyword: '机场常见协议对比', tier: '二级专题', intent: 'SS-2022 / Trojan / VLESS-REALITY / Hysteria 2 解析', targetUrl: '/knowledge/proxy-protocols-comparison-2026/', status: '已上线' },
];
