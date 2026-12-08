import { Market, MARKETS } from '../data/markets';

function MarketCard({ market }: { market: Market }) {
  const isLive = market.status === 'live';

  return (
    <li
      className={`flex flex-col gap-5 p-6 border ${
        isLive ? 'border-2 border-black bg-white' : 'border-brand-border bg-gray-50'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className={`font-mono text-[11px] font-bold tracking-widest px-2 py-1 border ${
            isLive ? 'border-black text-black' : 'border-brand-border text-gray-400'
          }`}
          aria-hidden="true"
        >
          {market.code}
        </span>
        {isLive ? (
          <span className="inline-flex items-center gap-1.5 px-2 py-1 border border-green-200 bg-green-50 text-green-800 font-mono text-[9px] uppercase tracking-wider font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500" aria-hidden="true" />
            Live
          </span>
        ) : (
          <span className="px-2 py-1 bg-gray-100 text-gray-500 font-mono text-[9px] uppercase tracking-wider font-bold">
            Coming Soon
          </span>
        )}
      </div>

      <h3 className={`font-display text-2xl font-bold tracking-tight ${isLive ? 'text-black' : 'text-gray-500'}`}>
        {market.name}
      </h3>

      <div className="mt-auto pt-4 border-t border-gray-200">
        <p className="font-mono text-[9px] uppercase tracking-widest text-gray-400 font-bold mb-2">
          {isLive ? 'Pay with' : 'Planned methods'}
        </p>
        <ul className="flex flex-wrap gap-1.5">
          {market.paymentMethods.map((method) => (
            <li
              key={method}
              className={`px-2 py-1 border font-mono text-[10px] uppercase tracking-wider font-bold ${
                isLive ? 'border-brand-border text-black' : 'border-gray-200 text-gray-400'
              }`}
            >
              {method}
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export function MarketsSection() {
  return (
    <section
      id="countries"
      aria-labelledby="markets-heading"
      className="max-w-7xl mx-auto px-6 md:px-10 py-16 border-t border-brand-border scroll-mt-24"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <h2
            id="markets-heading"
            className="font-mono text-xs uppercase tracking-[0.2em] font-bold text-gray-400 mb-3"
          >
            Where We Operate
          </h2>
          <p className="font-display text-2xl md:text-3xl font-bold tracking-tight text-black max-w-xl">
            Built for students across Africa, one country at a time.
          </p>
        </div>
        <p className="text-gray-600 text-sm leading-relaxed max-w-sm">
          We launch each country with the payment methods students there already use. More countries are on
          the way.
        </p>
      </div>

      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {MARKETS.map((market) => (
          <MarketCard key={market.code} market={market} />
        ))}
      </ul>
    </section>
  );
}
