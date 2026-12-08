'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronRight } from 'lucide-react';
import { useSessionStore } from '@/shared/store/useSessionStore';
import { LIVE_MARKETS, formatList, formatMarketList } from '../data/markets';

const MIN_PAYMENT_USD = 5;
const PROCESSING_FEE_USD = 0;
const AMOUNT_FIELD_ID = 'tuition-amount';
const AMOUNT_ERROR_ID = `${AMOUNT_FIELD_ID}-error`;

const LIVE_PAYMENT_METHODS = Array.from(new Set(LIVE_MARKETS.flatMap((market) => market.paymentMethods)));

function formatUsd(value: number): string {
  return `$${value.toFixed(2)}`;
}

export function TuitionEstimateCard() {
  const [amount, setAmount] = useState('');
  const [error, setError] = useState<string | null>(null);

  const router = useRouter();
  const role = useSessionStore((state) => state.role);
  const setPrefilledAmountUSD = useSessionStore((state) => state.setPrefilledAmountUSD);

  const tuition = parseFloat(amount) > 0 ? parseFloat(amount) : 0;
  const total = tuition + PROCESSING_FEE_USD;

  const handleAmountChange = (value: string) => {
    setAmount(value);
    setError(null);
  };

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    if (tuition < MIN_PAYMENT_USD) {
      setError(`Enter at least ${formatUsd(MIN_PAYMENT_USD)}.`);
      document.getElementById(AMOUNT_FIELD_ID)?.focus();
      return;
    }

    setPrefilledAmountUSD(tuition);
    if (role === 'merchant') router.push('/merchant');
    else if (role === 'student') router.push('/dashboard');
    else router.push('/auth');
  };

  return (
    <div className="lg:col-span-5 scroll-mt-28" id="tuition">
      <form
        onSubmit={handleContinue}
        noValidate
        className="border-2 border-black p-6 flex flex-col gap-6 bg-white relative"
      >
        <div className="absolute -top-3.5 -right-2 px-3 py-1 bg-black text-white font-mono text-[10px] uppercase tracking-wider font-bold">
          Zero Hidden Fees
        </div>

        <div>
          <h2 className="font-display text-xl font-bold tracking-tight text-black">How much is your tuition?</h2>
          <p className="mt-1 text-sm text-gray-500">See exactly what you&apos;ll pay before you start.</p>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor={AMOUNT_FIELD_ID}
            className="font-mono text-[10px] uppercase tracking-widest text-gray-500 font-bold"
          >
            Tuition Amount
          </label>
          <div
            className={`flex items-center border p-4 bg-white focus-within:border-black ${
              error ? 'border-red-600' : 'border-brand-border'
            }`}
          >
            <span className="font-display text-2xl font-bold text-gray-400 mr-1" aria-hidden="true">
              $
            </span>
            <input
              id={AMOUNT_FIELD_ID}
              type="number"
              inputMode="decimal"
              min={MIN_PAYMENT_USD}
              step="0.01"
              placeholder="0.00"
              aria-invalid={Boolean(error)}
              aria-describedby={error ? AMOUNT_ERROR_ID : undefined}
              className="w-full bg-transparent border-none p-0 text-2xl font-bold font-display focus:outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
              value={amount}
              onChange={(e) => handleAmountChange(e.target.value)}
            />
            <span className="font-display text-lg font-black ml-2 text-black">USD</span>
          </div>
          {error && (
            <p id={AMOUNT_ERROR_ID} role="alert" className="font-mono text-[10px] text-red-600">
              {error}
            </p>
          )}
        </div>

        <dl className="flex flex-col gap-3 border-t border-brand-border pt-4 font-mono text-[10px] uppercase tracking-widest font-bold">
          <div className="flex justify-between">
            <dt className="text-gray-500">Tuition</dt>
            <dd className="text-black">{formatUsd(tuition)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-gray-500">Processing Fee</dt>
            <dd className="text-brand-gold">{formatUsd(PROCESSING_FEE_USD)} (Zero Fee)</dd>
          </div>
          <div className="flex justify-between items-baseline pt-3 border-t border-gray-100">
            <dt className="text-black">Total You Pay</dt>
            <dd className="font-display text-2xl normal-case tracking-tight text-black">{formatUsd(total)}</dd>
          </div>
        </dl>

        <button
          type="submit"
          className="w-full py-4 bg-black text-white font-mono text-xs uppercase tracking-widest font-black hover:bg-brand-gold hover:text-black transition-colors duration-300 flex items-center justify-center gap-2"
        >
          Continue to Payment
          <ChevronRight size={16} aria-hidden="true" />
        </button>

        <p className="-mt-2 text-center font-mono text-[10px] text-gray-500">
          In {formatMarketList(LIVE_MARKETS)}, pay with {formatList(LIVE_PAYMENT_METHODS)}.
        </p>
      </form>
    </div>
  );
}
