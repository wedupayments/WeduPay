import { Check, Copy } from 'lucide-react';

interface CopyableDetailProps {
  label: string;
  value: string;
  isCopied: boolean;
  onCopy: () => void;
  isHighlighted?: boolean;
}

export function CopyableDetail({ label, value, isCopied, onCopy, isHighlighted = false }: CopyableDetailProps) {
  return (
    <div
      className={`flex items-center justify-between gap-4 px-4 py-3 ${
        isHighlighted ? 'bg-brand-gold/20 border border-brand-gold' : 'border-b border-gray-100 last:border-b-0'
      }`}
    >
      <div className="min-w-0">
        <dt className="font-mono text-[10px] uppercase tracking-widest text-gray-500 font-bold">{label}</dt>
        <dd className={`font-mono text-black break-all ${isHighlighted ? 'text-base font-black' : 'text-xs'}`}>
          {value}
        </dd>
      </div>
      <button
        type="button"
        onClick={onCopy}
        aria-label={isCopied ? `${label} copied` : `Copy ${label}`}
        className="shrink-0 flex items-center gap-1.5 border border-brand-border px-3 py-2 font-mono text-[10px] uppercase tracking-widest font-bold text-black hover:border-black transition-colors"
      >
        {isCopied ? <Check size={12} aria-hidden="true" /> : <Copy size={12} aria-hidden="true" />}
        {isCopied ? 'Copied' : 'Copy'}
      </button>
    </div>
  );
}
