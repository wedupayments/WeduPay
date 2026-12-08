import { Transaction, TransactionStatus } from '@/shared/types';

const STATUS_BADGE_CLASSES: Record<TransactionStatus, string> = {
  'Sent to BYU': 'bg-[#ffe088]/30 text-[#745c00] border-[#ffe088]',
  Processed: 'bg-gray-100 text-gray-700 border-gray-200',
  'Pending Clearance': 'bg-blue-50 text-blue-700 border-blue-200 animate-pulse',
};

interface LedgerHistoryCardProps {
  transactions: Transaction[];
  onExportClick: () => void;
  className?: string;
}

export function LedgerHistoryCard({ transactions, onExportClick, className = '' }: LedgerHistoryCardProps) {
  return (
    <section
      id="transactions"
      aria-labelledby="ledger-history-heading"
      className={`border border-brand-border bg-white flex flex-col min-h-0 scroll-mt-24 ${className}`}
    >
      <div className="px-5 py-3 border-b border-brand-border flex justify-between items-center shrink-0">
        <h3 id="ledger-history-heading" className="font-mono text-[11px] uppercase text-gray-500 tracking-wider font-bold">
          Ledger History
        </h3>
        <button
          type="button"
          onClick={onExportClick}
          disabled={transactions.length === 0}
          className="font-mono text-[10px] uppercase text-gray-400 tracking-widest font-bold hover:text-black transition-colors disabled:opacity-40 disabled:hover:text-gray-400"
        >
          Export
        </button>
      </div>

      {transactions.length === 0 ? (
        <p className="px-5 py-6 font-mono text-[11px] text-gray-400 text-center">No payments yet.</p>
      ) : (
        <ul className="divide-y divide-gray-100 overflow-y-auto min-h-0">
          {transactions.map((txn) => (
            <li key={txn.id} className="px-5 py-3 hover:bg-gray-50 transition-colors">
              <div className="flex justify-between items-baseline gap-3">
                <span className="font-sans text-xs font-bold text-black truncate">{txn.description}</span>
                <span className="font-mono text-xs font-bold text-black shrink-0">${txn.amount.toFixed(2)}</span>
              </div>
              <div className="mt-1.5 flex justify-between items-center gap-3">
                <span className="font-mono text-[10px] text-gray-500">
                  {txn.date} · {txn.paymentMethod}
                </span>
                <span
                  className={`shrink-0 px-1.5 py-0.5 border font-mono text-[9px] uppercase font-bold tracking-wider ${STATUS_BADGE_CLASSES[txn.status]}`}
                >
                  {txn.status}
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
