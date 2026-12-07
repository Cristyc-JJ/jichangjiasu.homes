import { AIRPORTS, type AirportBrand } from '@data/airports';
import { PLANS, type AirportPlan } from '@data/plans';
import { COUPONS, type AirportCoupon } from '@data/coupons';
import { INITIAL_CANDIDATE_LIST, type RankingEntry } from '@data/rankings';
import { PRICE_CONFLICTS, type PriceConflictRecord } from '@data/airport-sources';

export interface EnrichedAirport extends AirportBrand {
  order: number;
  editorialTag: string;
  rankingNote: string;
  planItems: AirportPlan[];
  primaryPlan: AirportPlan | undefined;
  coupon: AirportCoupon | undefined;
  conflicts: PriceConflictRecord[];
}

export function getPlansByAirport(slug: string): AirportPlan[] {
  return PLANS.filter((p) => p.airportSlug === slug);
}

export function getCouponByAirport(slug: string): AirportCoupon | undefined {
  return COUPONS.find((c) => c.airportSlug === slug);
}

export function getConflictsByAirport(slug: string): PriceConflictRecord[] {
  return PRICE_CONFLICTS.filter((c) => c.airportSlug === slug);
}

export function getCandidateByAirport(slug: string): RankingEntry | undefined {
  return INITIAL_CANDIDATE_LIST.find((r) => r.airportSlug === slug);
}

export function enrichAirport(brand: AirportBrand): EnrichedAirport {
  const planItems = getPlansByAirport(brand.slug);
  const primaryPlan = planItems.find((p) => p.isPrimaryDisplay) ?? planItems[0];
  const coupon = getCouponByAirport(brand.slug);
  const candidate = getCandidateByAirport(brand.slug);
  const conflicts = getConflictsByAirport(brand.slug);

  return {
    ...brand,
    order: candidate?.order ?? brand.id,
    editorialTag: candidate?.editorialTag ?? brand.routeSummary,
    rankingNote: candidate?.note ?? brand.tagline,
    planItems,
    primaryPlan,
    coupon,
    conflicts,
  };
}

export function getEnrichedAirport(slug: string): EnrichedAirport | undefined {
  const brand = AIRPORTS.find((a) => a.slug === slug);
  if (!brand) return undefined;
  return enrichAirport(brand);
}

export function getCandidateAirports(): EnrichedAirport[] {
  return INITIAL_CANDIDATE_LIST.map((entry) => getEnrichedAirport(entry.airportSlug)).filter(
    (item): item is EnrichedAirport => Boolean(item)
  );
}

export function formatPrice(price: number | null | undefined, suffix = ''): string {
  if (price === null || price === undefined) return '—';
  const formatted = Number.isInteger(price) ? String(price) : price.toFixed(2).replace(/0$/, '');
  return `¥${formatted}${suffix}`;
}

export function formatDateCN(dateInput: Date | string): string {
  const d = typeof dateInput === 'string' ? new Date(dateInput) : dateInput;
  if (Number.isNaN(d.getTime())) return String(dateInput);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}
