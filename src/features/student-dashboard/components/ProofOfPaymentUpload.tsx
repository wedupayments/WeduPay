import { useRef } from 'react';
import { FileText, Upload, X } from 'lucide-react';
import { MAX_PROOF_SIZE_MB, PROOF_OF_PAYMENT_ACCEPT, formatFileSize } from '../utils/bankTransfer';

const FIELD_ID = 'proof-of-payment';
const HELPER_ID = `${FIELD_ID}-helper`;
const ERROR_ID = `${FIELD_ID}-error`;

interface ProofOfPaymentUploadProps {
  file: File | null;
  error?: string;
  onChange: (file: File | null) => void;
}

export function ProofOfPaymentUpload({ file, error, onChange }: ProofOfPaymentUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const describedBy = error ? `${HELPER_ID} ${ERROR_ID}` : HELPER_ID;

  const handleRemove = () => {
    onChange(null);
    if (inputRef.current) inputRef.current.value = '';
    inputRef.current?.focus();
  };

  return (
    <div className="flex flex-col gap-1.5">
      <span className="font-mono text-[10px] uppercase tracking-widest text-black font-bold">
        Proof of Payment{' '}
        <span className="text-gray-400 font-normal normal-case">(optional, speeds up verification)</span>
      </span>

      {file ? (
        <div className="flex items-center justify-between gap-4 border border-black bg-gray-50 px-4 py-3">
          <div className="flex items-center gap-2 min-w-0">
            <FileText size={16} aria-hidden="true" className="shrink-0" />
            <span className="font-mono text-xs text-black truncate">{file.name}</span>
            <span className="font-mono text-[10px] text-gray-500 shrink-0">{formatFileSize(file.size)}</span>
          </div>
          <button
            type="button"
            onClick={handleRemove}
            aria-label={`Remove ${file.name}`}
            className="shrink-0 p-1 text-gray-500 hover:text-black"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>
      ) : (
        <label
          htmlFor={FIELD_ID}
          className={`flex items-center justify-center gap-2 border border-dashed p-6 cursor-pointer hover:border-black focus-within:border-black transition-colors ${
            error ? 'border-red-600' : 'border-brand-border'
          }`}
        >
          <Upload size={16} aria-hidden="true" className="text-gray-500" />
          <span className="font-mono text-xs text-gray-600">Upload bank confirmation or screenshot</span>
        </label>
      )}

      <input
        ref={inputRef}
        id={FIELD_ID}
        type="file"
        accept={PROOF_OF_PAYMENT_ACCEPT}
        aria-describedby={describedBy}
        aria-invalid={Boolean(error)}
        className="sr-only"
        onChange={(e) => onChange(e.target.files?.[0] ?? null)}
      />

      <p id={HELPER_ID} className="font-mono text-[10px] text-gray-500">
        PDF, JPG or PNG, up to {MAX_PROOF_SIZE_MB} MB.
      </p>
      {error && (
        <p id={ERROR_ID} role="alert" className="font-mono text-[10px] text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
