export interface StudentProfile {
  name: string;
  id: string;
  program: string;
  status: string;
  balanceDue: number;
  node: string;
  avatarUrl: string;
}

export type UserRole = 'student' | 'merchant' | 'none';

export type PaymentMethod = 'mobile_wallet' | 'bank_transfer';

export type WalletProvider = 'ecocash' | 'onemoney' | 'innbucks' | 'omari';

export interface SettlementBankAccount {
  bankName: string;
  accountName: string;
  accountNumber: string;
  branch: string;
  branchCode: string;
  swiftCode: string;
}
