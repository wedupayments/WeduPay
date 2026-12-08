interface WordmarkProps {
  className?: string;
}

/** The WeduPay brand wordmark. Size and colour of "Wedu" come from the parent via className. */
export function Wordmark({ className = '' }: WordmarkProps) {
  return (
    <span className={`font-display font-black tracking-tighter select-none ${className}`}>
      Wedu<span className="text-brand-gold font-medium">Pay</span>
    </span>
  );
}
