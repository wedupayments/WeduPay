import { WalletProvider } from '@/shared/types';

interface WalletProviderOption {
  value: WalletProvider;
  label: string;
  isAvailable: boolean;
  isPopular?: boolean;
}

// Phase 2 supports EcoCash only; the rest render disabled with a "Soon" tag.
export const WALLET_PROVIDER_OPTIONS: WalletProviderOption[] = [
  { value: 'ecocash', label: 'EcoCash', isAvailable: true, isPopular: true },
  { value: 'onemoney', label: 'OneMoney', isAvailable: false },
  { value: 'innbucks', label: 'InnBucks', isAvailable: false },
  { value: 'omari', label: "O'Mari", isAvailable: false },
];

export const WALLET_PROVIDER_LABELS = Object.fromEntries(
  WALLET_PROVIDER_OPTIONS.map(({ value, label }) => [value, label]),
) as Record<WalletProvider, string>;

interface WalletProviderSelectorProps {
  selectedProvider: WalletProvider;
  onSelect: (provider: WalletProvider) => void;
}

export function WalletProviderSelector({ selectedProvider, onSelect }: WalletProviderSelectorProps) {
  return (
    <fieldset>
      <legend className="font-mono text-[10px] uppercase tracking-widest text-gray-500 font-black block mb-4">
        Wallet Provider
      </legend>
      <div className="flex flex-wrap gap-3">
        {WALLET_PROVIDER_OPTIONS.map(({ value, label, isAvailable, isPopular }) => {
          const isSelected = selectedProvider === value;
          return (
            <button
              key={value}
              type="button"
              aria-pressed={isSelected}
              disabled={!isAvailable}
              onClick={() => onSelect(value)}
              className={`relative flex items-center gap-2 border px-4 py-3 font-mono text-xs uppercase tracking-widest font-bold transition-all ${
                isSelected
                  ? 'border-black bg-gray-50 text-black'
                  : 'border-brand-border text-gray-500 hover:border-black'
              } disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:border-brand-border`}
            >
              {label}
              {isPopular && (
                <span className="px-2 py-0.5 bg-brand-gold text-black text-[8px] tracking-widest">
                  Most Popular
                </span>
              )}
              {!isAvailable && (
                <span className="px-2 py-0.5 bg-gray-100 text-gray-500 text-[8px] tracking-widest">Soon</span>
              )}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
