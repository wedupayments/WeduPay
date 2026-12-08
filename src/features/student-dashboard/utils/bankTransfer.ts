export const ZIM_BANKS = [
  'CBZ Bank',
  'Stanbic Bank',
  'FBC Bank',
  'Steward Bank',
  'ZB Bank',
  'NMB Bank',
  'CABS',
  'First Capital Bank',
  'Ecobank',
  'BancABC',
  'Nedbank',
  'POSB',
  'Agribank',
  'Other / Foreign bank',
] as const;

export const PROOF_OF_PAYMENT_ACCEPT = '.pdf,.jpg,.jpeg,.png';
const PROOF_OF_PAYMENT_TYPES = ['application/pdf', 'image/jpeg', 'image/png'];
export const MAX_PROOF_SIZE_MB = 5;
const BYTES_PER_MB = 1024 * 1024;

const REFERENCE_PREFIX = 'WDP';
const REFERENCE_SUFFIX_LENGTH = 6;
// Excludes look-alike characters (0/O, 1/I/L) so references are easy to retype in a banking app.
const REFERENCE_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';

/** Builds a reference like `WDP-2948221-K7M2QX`. Call on the client only — it is random. */
export function generatePaymentReference(studentId: string): string {
  const bytes = crypto.getRandomValues(new Uint8Array(REFERENCE_SUFFIX_LENGTH));
  const suffix = Array.from(bytes, (byte) => REFERENCE_ALPHABET[byte % REFERENCE_ALPHABET.length]).join('');
  return `${REFERENCE_PREFIX}-${studentId.replace(/\D/g, '')}-${suffix}`;
}

/** Returns a user-facing error message, or null when the file is acceptable. */
export function validateProofOfPayment(file: File): string | null {
  if (!PROOF_OF_PAYMENT_TYPES.includes(file.type)) return 'Upload a PDF, JPG or PNG file.';
  if (file.size > MAX_PROOF_SIZE_MB * BYTES_PER_MB) return `File must be ${MAX_PROOF_SIZE_MB} MB or smaller.`;
  return null;
}

export function formatFileSize(bytes: number): string {
  return bytes < BYTES_PER_MB ? `${Math.ceil(bytes / 1024)} KB` : `${(bytes / BYTES_PER_MB).toFixed(1)} MB`;
}
