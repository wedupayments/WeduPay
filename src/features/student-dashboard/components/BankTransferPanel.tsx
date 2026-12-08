import { AlertTriangle } from 'lucide-react';
import { SettlementBankAccount } from '@/shared/types';
import { useCopyToClipboard } from '@/shared/hooks/useCopyToClipboard';
import { BankTransferForm, PAYING_FROM_BANK_FIELD_ID } from '../hooks/useBankTransferForm';
import { ZIM_BANKS } from '../utils/bankTransfer';
import { CopyableDetail } from './CopyableDetail';
import { ProofOfPaymentUpload } from './ProofOfPaymentUpload';

const SENDER_NAME_FIELD_ID = 'sender-account-name';
const PAYING_FROM_ERROR_ID = `${PAYING_FROM_BANK_FIELD_ID}-error`;
const REFERENCE_KEY = 'reference';

const labelClass = 'font-mono text-[10px] uppercase tracking-widest text-black font-bold';
const inputClass =
  'w-full border bg-white p-4 font-mono text-xs text-black focus:border-black focus:outline-none focus:ring-0';

const ACCOUNT_ROWS: { key: keyof SettlementBankAccount; label: string }[] = [
  { key: 'bankName', label: 'Bank' },
  { key: 'accountName', label: 'Account Name' },
  { key: 'accountNumber', label: 'Account Number' },
  { key: 'branch', label: 'Branch' },
  { key: 'branchCode', label: 'Branch Code' },
  { key: 'swiftCode', label: 'SWIFT (international)' },
];

interface BankTransferPanelProps {
  account: SettlementBankAccount;
  form: BankTransferForm;
  /** Amount entered above, already formatted (e.g. "$120.00"); null when not yet valid. */
  formattedAmount: string | null;
}

export function BankTransferPanel({ account, form, formattedAmount }: BankTransferPanelProps) {
  const { copiedKey, copy } = useCopyToClipboard();
  const { paymentReference, payingFromBank, senderName, errors } = form;

  return (
    <section aria-labelledby="bank-transfer-heading" className="space-y-6 pt-4 border-t border-gray-100">
      <div>
        <h3
          id="bank-transfer-heading"
          className="font-mono text-[10px] uppercase tracking-widest text-gray-500 font-black"
        >
          Step 3: Make the Transfer
        </h3>
        <p className="mt-2 font-mono text-xs text-gray-600">
          From your banking app, send{' '}
          {formattedAmount ? <strong className="text-black">{formattedAmount} USD</strong> : 'the amount above'} to the
          account below. Bank transfers can take up to 2 business days to verify.
        </p>
      </div>

      <dl className="border border-brand-border">
        {ACCOUNT_ROWS.map(({ key, label }) => (
          <CopyableDetail
            key={key}
            label={label}
            value={account[key]}
            isCopied={copiedKey === key}
            onCopy={() => copy(key, account[key])}
          />
        ))}
      </dl>

      {paymentReference && (
        <div className="space-y-2">
          <dl>
            <CopyableDetail
              label="Payment Reference"
              value={paymentReference}
              isCopied={copiedKey === REFERENCE_KEY}
              onCopy={() => copy(REFERENCE_KEY, paymentReference)}
              isHighlighted
            />
          </dl>
          <p className="flex items-start gap-1.5 font-mono text-[10px] text-gray-600 leading-relaxed">
            <AlertTriangle size={12} aria-hidden="true" className="mt-px shrink-0 text-black" />
            Use this exact reference in your banking app, or we can&apos;t match your payment to your student account.
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-gray-100">
        <div className="flex flex-col gap-1.5">
          <label htmlFor={PAYING_FROM_BANK_FIELD_ID} className={labelClass}>
            Paying From
          </label>
          <select
            id={PAYING_FROM_BANK_FIELD_ID}
            value={payingFromBank}
            onChange={(e) => form.selectPayingFromBank(e.target.value)}
            aria-invalid={Boolean(errors.payingFromBank)}
            aria-describedby={errors.payingFromBank ? PAYING_FROM_ERROR_ID : undefined}
            className={`${inputClass} ${errors.payingFromBank ? 'border-red-600' : 'border-brand-border'}`}
          >
            <option value="" disabled>
              Select your bank
            </option>
            {ZIM_BANKS.map((bank) => (
              <option key={bank} value={bank}>
                {bank}
              </option>
            ))}
          </select>
          {errors.payingFromBank && (
            <p id={PAYING_FROM_ERROR_ID} role="alert" className="font-mono text-[10px] text-red-600">
              {errors.payingFromBank}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor={SENDER_NAME_FIELD_ID} className={labelClass}>
            Sender Account Name <span className="text-gray-400 font-normal normal-case">(optional)</span>
          </label>
          <input
            id={SENDER_NAME_FIELD_ID}
            type="text"
            autoComplete="name"
            placeholder="Name on the paying account"
            value={senderName}
            onChange={(e) => form.setSenderName(e.target.value)}
            className={`${inputClass} border-brand-border`}
          />
        </div>

        <div className="md:col-span-2">
          <ProofOfPaymentUpload
            file={form.proofOfPayment}
            error={errors.proofOfPayment}
            onChange={form.setProofOfPayment}
          />
        </div>
      </div>
    </section>
  );
}
