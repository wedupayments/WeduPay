import { EXCHANGE_RATE_ZWL_USD } from '@/lib/mock-data';

export function ExchangeRateBadge() {
  return (
    <div
      className="border border-brand-border bg-gray-50 px-4 py-2"
      title="Fixed daily Zimbabwe Node ledger rate used for all calculations"
    >
      <span className="font-mono text-[9px] uppercase text-gray-500 tracking-wider font-bold block">
        Exchange Rate
      </span>
      <span className="font-mono text-sm font-bold text-black">1 USD = {EXCHANGE_RATE_ZWL_USD} ZWL</span>
    </div>
  );
}
