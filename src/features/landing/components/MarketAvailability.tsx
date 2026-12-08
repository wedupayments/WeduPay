import { LIVE_MARKETS, UPCOMING_MARKETS, formatMarketList } from '../data/markets';

export function MarketAvailability() {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-wider">
      <span className="inline-flex items-center gap-2 px-3 py-1.5 border border-green-200 bg-green-50 text-green-800 font-bold">
        <span className="w-2 h-2 rounded-full bg-green-500" aria-hidden="true" />
        Now live in {formatMarketList(LIVE_MARKETS)}
      </span>
      {UPCOMING_MARKETS.length > 0 && (
        <span className="text-gray-500 font-bold">Coming soon: {formatMarketList(UPCOMING_MARKETS)}, etc.</span>
      )}
    </div>
  );
}
