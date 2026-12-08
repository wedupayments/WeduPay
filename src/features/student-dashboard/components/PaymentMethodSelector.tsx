import { Smartphone, Landmark, type LucideIcon } from 'lucide-react';
import { PaymentMethod } from '@/shared/types';

interface PaymentMethodOption {
  value: PaymentMethod;
  label: string;
  icon: LucideIcon;
}

const PAYMENT_METHOD_OPTIONS: PaymentMethodOption[] = [
  { value: 'mobile_wallet', label: 'Mobile Wallet', icon: Smartphone },
  { value: 'bank_transfer', label: 'Bank Transfer', icon: Landmark },
];

interface PaymentMethodSelectorProps {
  selectedMethod: PaymentMethod;
  onSelect: (method: PaymentMethod) => void;
}

export default function PaymentMethodSelector({ selectedMethod, onSelect }: PaymentMethodSelectorProps) {
  return (
    <fieldset>
      <legend className="font-mono text-[10px] uppercase tracking-widest text-gray-500 font-black block mb-3">
        Step 1: Select Payment Method
      </legend>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {PAYMENT_METHOD_OPTIONS.map(({ value, label, icon: Icon }) => {
          const isSelected = selectedMethod === value;
          return (
            <button
              key={value}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelect(value)}
              className={`flex items-center justify-center gap-3 border p-4 hover:border-black transition-all group ${
                isSelected ? 'border-black bg-gray-50' : 'border-brand-border'
              }`}
            >
              <Icon
                size={24}
                aria-hidden="true"
                className={`transition-colors ${isSelected ? 'text-black' : 'text-gray-400'}`}
              />
              <span className="font-mono text-xs uppercase tracking-widest font-bold text-center">{label}</span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
