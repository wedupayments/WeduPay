export type MarketStatus = 'live' | 'coming_soon';

export interface Market {
  code: string;
  name: string;
  status: MarketStatus;
  paymentMethods: string[];
}

// Rollout order: Zimbabwe is phase one; the rest follow once it is stable.
export const MARKETS: Market[] = [
  { code: 'ZW', name: 'Zimbabwe', status: 'live', paymentMethods: ['EcoCash', 'Bank Transfer'] },
  { code: 'KE', name: 'Kenya', status: 'coming_soon', paymentMethods: ['M-Pesa'] },
  { code: 'UG', name: 'Uganda', status: 'coming_soon', paymentMethods: ['MTN MoMo', 'Airtel Money'] },
  { code: 'NG', name: 'Nigeria', status: 'coming_soon', paymentMethods: ['Bank Transfer', 'Cards'] },
];

export const LIVE_MARKETS = MARKETS.filter((market) => market.status === 'live');
export const UPCOMING_MARKETS = MARKETS.filter((market) => market.status === 'coming_soon');

/** Joins items as "Kenya, Uganda & Nigeria". */
export function formatList(items: string[]): string {
  return items.length <= 1 ? items.join('') : `${items.slice(0, -1).join(', ')} & ${items.at(-1)}`;
}

export function formatMarketList(markets: Market[]): string {
  return formatList(markets.map((market) => market.name));
}
