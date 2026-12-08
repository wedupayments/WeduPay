import { WalletProvider } from '@/shared/types';

export const ZIM_COUNTRY_CODE = '+263';
export const WALLET_NUMBER_LENGTH = 9;

// Network prefixes (first two national digits). EcoCash runs on Econet and OneMoney
// on NetOne; InnBucks and O'Mari accept any Zimbabwean mobile number.
const ANY_ZIM_MOBILE_PREFIX = ['71', '73', '77', '78'];

export const WALLET_NUMBER_PREFIXES: Record<WalletProvider, string[]> = {
  ecocash: ['77', '78'],
  onemoney: ['71'],
  innbucks: ANY_ZIM_MOBILE_PREFIX,
  omari: ANY_ZIM_MOBILE_PREFIX,
};

/** Keeps digits only, drops a leading 263 or 0, and caps at the national length. */
export function normaliseWalletNumber(input: string): string {
  const digits = input.replace(/\D/g, '');
  const national = digits.startsWith('263') ? digits.slice(3) : digits.replace(/^0/, '');
  return national.slice(0, WALLET_NUMBER_LENGTH);
}

/** Formats national digits as `77 123 4567`. */
export function formatWalletNumber(digits: string): string {
  return [digits.slice(0, 2), digits.slice(2, 5), digits.slice(5)].filter(Boolean).join(' ');
}

export function getWalletNumberPlaceholder(provider: WalletProvider): string {
  return formatWalletNumber(`${WALLET_NUMBER_PREFIXES[provider][0]}1234567`);
}

/** Returns a user-facing error message, or null when the number is valid. */
export function validateWalletNumber(digits: string, providerLabel: string, provider: WalletProvider): string | null {
  if (!digits) return `Enter the number registered on ${providerLabel}.`;
  if (digits.length !== WALLET_NUMBER_LENGTH) return 'Enter a 9-digit mobile number, e.g. 77 123 4567.';

  const prefixes = WALLET_NUMBER_PREFIXES[provider];
  if (!prefixes.some((prefix) => digits.startsWith(prefix))) {
    return `${providerLabel} numbers start with ${prefixes.join(' or ')}.`;
  }
  return null;
}
