import { ShieldCheck } from 'lucide-react';
import { WalletProvider } from '@/shared/types';
import {
  ZIM_COUNTRY_CODE,
  formatWalletNumber,
  getWalletNumberPlaceholder,
  normaliseWalletNumber,
} from '../utils/walletNumber';

export const WALLET_NUMBER_FIELD_ID = 'wallet-number';
const FIELD_ID = WALLET_NUMBER_FIELD_ID;
const HELPER_ID = `${FIELD_ID}-helper`;
const ERROR_ID = `${FIELD_ID}-error`;

interface WalletNumberFieldProps {
  provider: WalletProvider;
  providerLabel: string;
  value: string;
  onChange: (digits: string) => void;
  error: string | null;
}

export function WalletNumberField({ provider, providerLabel, value, onChange, error }: WalletNumberFieldProps) {
  const describedBy = error ? `${HELPER_ID} ${ERROR_ID}` : HELPER_ID;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={FIELD_ID} className="font-mono text-[10px] uppercase tracking-widest text-black font-bold">
        {providerLabel} Number
      </label>
      <div
        className={`flex items-center border bg-white focus-within:border-black ${
          error ? 'border-red-600' : 'border-brand-border'
        }`}
      >
        <span className="px-4 py-4 border-r border-brand-border bg-gray-50 font-mono text-xs text-gray-500 select-none">
          {ZIM_COUNTRY_CODE}
        </span>
        <input
          id={FIELD_ID}
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          placeholder={getWalletNumberPlaceholder(provider)}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className="w-full bg-transparent border-none p-4 font-mono text-xs text-black focus:outline-none focus:ring-0"
          value={formatWalletNumber(value)}
          onChange={(e) => onChange(normaliseWalletNumber(e.target.value))}
        />
      </div>
      <p id={HELPER_ID} className="flex items-start gap-1.5 font-mono text-[10px] text-gray-500 leading-relaxed">
        <ShieldCheck size={12} aria-hidden="true" className="mt-px shrink-0" />
        Must be registered on {providerLabel}. You&apos;ll approve the payment with your PIN on your phone — we
        never ask for it here.
      </p>
      {error && (
        <p id={ERROR_ID} role="alert" className="font-mono text-[10px] text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
