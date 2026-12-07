import { AIRPORTS } from './airports';

export interface RankingEntry {
  order: number;
  airportSlug: string;
  editorialTag: string;
  note: string;
}

export const RANKING_METHODOLOGY = {
  title: '榜单数据口径说明（公开资料参考 · 套餐以官方结算为准）',
  statement:
    '本榜单汇总 2026 年 12 月公开参考资料采集的 12 家机场品牌套餐、线路、协议与优惠码信息，所有价格均严格区分原价与优惠价、不同周期实际支付金额及多来源差异记录。序号为编辑部结构化展示顺序，不代表实验室实时测速跑分，下单请以各品牌官网实时结算为准。',
  updatedAt: '2026-12-07',
};

export const INITIAL_CANDIDATE_LIST: RankingEntry[] = AIRPORTS.map((brand) => ({
  order: brand.id,
  airportSlug: brand.slug,
  editorialTag: brand.routeSummary,
  note: brand.tagline,
}));
