'use client';

import { RefObject, useState } from 'react';
import { ChevronRight, Loader2 } from 'lucide-react';
import { PaymentMethod, WalletProvider } from '@/shared/types';
import PaymentMethodSelector from './PaymentMethodSelector';
import { WALLET_PROVIDER_LABELS, WalletProviderSelector } from './WalletProviderSelector';
import { WALLET_NUMBER_FIELD_ID, WalletNumberField } from './WalletNumberField';
import { BankTransferPanel } from './BankTransferPanel';
import { validateWalletNumber } from '../utils/walletNumber';
import { PAYING_FROM_BANK_FIELD_ID, useBankTransferForm } from '../hooks/useBankTransferForm';
import { WEDUPAY_SETTLEMENT_ACCOUNT } from '@/lib/mock-data';

const BANK_TRANSFER_LABEL = 'Bank Transfer';

interface PaymentFormProps {
  studentId: string;
  amount: string;
  onAmountChange: (value: string) => void;
  amountInputRef: RefObject<HTMLInputElement | null>;
  onAuthorize: (amountPaid: number, method: string) => void;
  className?: string;
}

export default function PaymentForm({
  studentId,
  amount,
  onAmountChange,
  amountInputRef,
  onAuthorize,
  className = '',
}: PaymentFormProps) {
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>('mobile_wallet');
  const [selectedProvider, setSelectedProvider] = useState<WalletProvider>('ecocash');
  const [walletNumber, setWalletNumber] = useState<string>('');
  const [walletNumberError, setWalletNumberError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [processingLog, setProcessingLog] = useState<string>('');

  const bankTransfer = useBankTransferForm(studentId);

  const isWalletPayment = selectedMethod === 'mobile_wallet';
  const providerLabel = WALLET_PROVIDER_LABELS[selectedProvider];
  const parsedAmount = parseFloat(amount);
  const formattedAmount = parsedAmount > 0 ? `$${parsedAmount.toFixed(2)}` : null;

  const handleMethodSelect = (method: PaymentMethod) => {
    setSelectedMethod(method);
    if (method === 'bank_transfer') bankTransfer.ensurePaymentReference();
  };

  const handleWalletNumberChange = (digits: string) => {
    setWalletNumber(digits);
    setWalletNumberError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amountNum = parseFloat(amount);
    if (isNaN(amountNum) || amountNum <= 0) {
      alert('Please enter a valid tuition amount in USD.');
      return;
    }

    if (isWalletPayment) {
      const error = validateWalletNumber(walletNumber, providerLabel, selectedProvider);
      setWalletNumberError(error);
      if (error) {
        document.getElementById(WALLET_NUMBER_FIELD_ID)?.focus();
        return;
      }
    } else if (!bankTransfer.validate()) {
      document.getElementById(PAYING_FROM_BANK_FIELD_ID)?.focus();
      return;
    }

    const methodLabel = isWalletPayment ? providerLabel : BANK_TRANSFER_LABEL;

    setIsProcessing(true);
    setProcessingLog('Initiating secure gateway...');

    setTimeout(() => {
      setProcessingLog('Syncing with Harare, Zimbabwe gateway node...');
      setTimeout(() => {
        setProcessingLog(`Verifying BYU-Pathway Student ID (${studentId})...`);
        setTimeout(() => {
          setProcessingLog('Confirming ledger reserves & routing payments...');
          setTimeout(() => {
            setIsProcessing(false);
            onAuthorize(amountNum, methodLabel);
          }, 600);
        }, 600);
      }, 600);
    }, 600);
  };

  return (
    <div className={`border border-brand-border bg-white p-6 relative ${className}`}>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-8 h-8 bg-black text-white flex items-center justify-center font-mono text-xs font-black">
          1
        </div>
        <h2 className="font-display text-xl md:text-2xl font-bold tracking-tight text-black">Payment Portal</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <PaymentMethodSelector selectedMethod={selectedMethod} onSelect={handleMethodSelect} />

        {isWalletPayment && (
          <WalletProviderSelector selectedProvider={selectedProvider} onSelect={setSelectedProvider} />
        )}

        <div className="space-y-6 pt-4 border-t border-gray-100">
          <label className="font-mono text-[10px] uppercase tracking-widest text-gray-500 font-black block mb-4">
            Step 2: Student Verification
          </label>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-1.5">
              <label className="font-mono text-[10px] uppercase tracking-widest text-black font-bold">
                BYU ID Number
              </label>
              <input
                type="text"
                readOnly
                className="w-full border border-brand-border bg-gray-50 p-4 font-mono text-xs text-gray-500 focus:outline-none"
                value={studentId}
              />
            </div>

            {isWalletPayment && (
              <WalletNumberField
                provider={selectedProvider}
                providerLabel={providerLabel}
                value={walletNumber}
                onChange={handleWalletNumberChange}
                error={walletNumberError}
              />
            )}

            <div className="flex flex-col gap-1.5 md:col-span-2">
              <label className="font-mono text-[10px] uppercase tracking-widest text-black font-bold">
                Amount to Pay (USD)
              </label>
              <div className="flex items-center border border-brand-border p-4 bg-white focus-within:border-black">
                <span className="font-mono text-xs text-gray-400 mr-2">$</span>
                <input
                  ref={amountInputRef}
                  type="number"
                  required
                  min="5"
                  step="0.01"
                  placeholder="0.00"
                  className="w-full bg-transparent border-none p-0 text-xl font-bold font-mono text-black focus:outline-none focus:ring-0"
                  value={amount}
                  onChange={(e) => onAmountChange(e.target.value)}
                />
                <span className="font-mono text-xs text-gray-400">USD</span>
              </div>
            </div>
          </div>
        </div>

        {!isWalletPayment && (
          <BankTransferPanel
            account={WEDUPAY_SETTLEMENT_ACCOUNT}
            form={bankTransfer}
            formattedAmount={formattedAmount}
          />
        )}

        <div className="pt-2 lg:sticky lg:-bottom-6 lg:-mx-6 lg:-mb-6 lg:px-6 lg:pt-4 lg:pb-6 lg:bg-white lg:border-t lg:border-gray-100">
          {isProcessing ? (
            <div className="w-full bg-black text-white p-6 flex flex-col items-center justify-center gap-3 border-sharp-thick font-mono text-xs">
              <Loader2 size={24} className="text-brand-gold animate-spin" />
              <p className="text-brand-gold uppercase tracking-widest font-black animate-pulse">
                Processing Secure Transfer...
              </p>
              <div className="text-[10px] text-gray-400 text-center font-mono select-none px-4 max-w-md border-t border-gray-800 pt-2 mt-2">
                {processingLog}
              </div>
            </div>
          ) : (
            <button
              type="submit"
              className="w-full bg-black text-white py-4 font-mono text-xs uppercase tracking-[0.2em] font-black hover:bg-brand-gold hover:text-black transition-all active:scale-95 flex items-center justify-center gap-2"
            >
              Authorize Transaction
              <ChevronRight size={16} />
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
