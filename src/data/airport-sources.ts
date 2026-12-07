export interface DataSourceRef {
  id: 'source-a' | 'source-b';
  siteName: string;
  sourceUrl: string;
  sourceTitle: string;
  sourceDate: string;
  collectedAt: string;
  verificationMethod: string;
}

export interface PriceConflictRecord {
  airportSlug: string;
  brandName: string;
  field: string;
  recordA: string;
  recordB: string;
  note: string;
  sourceDate: string;
  collectedAt: string;
}

export const DATA_SOURCES: Record<'source-a' | 'source-b', DataSourceRef> = {
  'source-a': {
    id: 'source-a',
    siteName: '墙外机场（公开参考资料 A）',
    sourceUrl: 'https://fanqiangjichang.cc/',
    sourceTitle: '2026年12月机场推荐与排行榜：12家机场品牌评测、套餐价格对比与选购指南 | 墙外机场',
    sourceDate: '2026-12',
    collectedAt: '2026-12-07',
    verificationMethod: '第三方公开页面采集与 Logo 源文件校验',
  },
  'source-b': {
    id: 'source-b',
    siteName: '机场SSR（公开参考资料 B）',
    sourceUrl: 'https://jichangssr.vip/',
    sourceTitle: '机场推荐与机场排行榜 - 稳定机场、靠谱机场及深度评测 | 机场SSR',
    sourceDate: '2026-12',
    collectedAt: '2026-12-07',
    verificationMethod: '第三方公开页面交叉比对与 Logo 校验',
  },
};

export const PRICE_CONFLICTS: PriceConflictRecord[] = [
  {
    airportSlug: 'bianyuanjiedian',
    brandName: '边缘节点',
    field: '年付轻量套餐价格',
    recordA: '¥89 / 年（参考页面记录 A）',
    recordB: '¥98 / 年（参考页面记录 B）',
    note: '两处公开参考记录存在差异，未作合并或取均值处理，均已独立入库，实际结算请以官网下单页为准。',
    sourceDate: '2026-12',
    collectedAt: '2026-12-07',
  },
  {
    airportSlug: 'bianyuanjiedian',
    brandName: '边缘节点',
    field: '一次性不限时流量包',
    recordA: '¥168 / 200GB（参考页面记录 A）',
    recordB: '¥100 / 100GB（参考页面记录 B）',
    note: '两处参考页面分别记录了不同流量规格的一次性包，均已分别保留，购买前请在官网核对当前在售档位。',
    sourceDate: '2026-12',
    collectedAt: '2026-12-07',
  },
  {
    airportSlug: 'sujie',
    brandName: '速界',
    field: '月付起步价（标准档 vs 活动记录）',
    recordA: '¥25 / 月（标准月付 150GB）',
    recordB: '¥15 / 月（参考页面标注的活动低价记录）',
    note: '标准月付起步价仍以 ¥25/月（150GB）为主记录展示，活动低价仅作为补充参考，不覆盖标准定价。',
    sourceDate: '2026-12',
    collectedAt: '2026-12-07',
  },
];
