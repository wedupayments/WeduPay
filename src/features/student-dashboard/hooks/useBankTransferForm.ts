'use client';

import { useState } from 'react';
import { generatePaymentReference, validateProofOfPayment } from '../utils/bankTransfer';

export const PAYING_FROM_BANK_FIELD_ID = 'paying-from-bank';

export interface BankTransferErrors {
  payingFromBank?: string;
  proofOfPayment?: string;
}

export function useBankTransferForm(studentId: string) {
  // Generated lazily (from an event, not during render) so server and client markup match.
  const [paymentReference, setPaymentReference] = useState<string | null>(null);
  const [payingFromBank, setPayingFromBank] = useState('');
  const [senderName, setSenderName] = useState('');
  const [proofOfPayment, setProofOfPaymentState] = useState<File | null>(null);
  const [errors, setErrors] = useState<BankTransferErrors>({});

  const ensurePaymentReference = () => {
    setPaymentReference((current) => current ?? generatePaymentReference(studentId));
  };

  const selectPayingFromBank = (bank: string) => {
    setPayingFromBank(bank);
    setErrors((prev) => ({ ...prev, payingFromBank: undefined }));
  };

  const setProofOfPayment = (file: File | null) => {
    const error = file ? validateProofOfPayment(file) : null;
    setProofOfPaymentState(error ? null : file);
    setErrors((prev) => ({ ...prev, proofOfPayment: error ?? undefined }));
  };

  /** Validates required fields; returns true when the transfer can be submitted. */
  const validate = (): boolean => {
    if (!payingFromBank) {
      setErrors((prev) => ({
        ...prev,
        payingFromBank: 'Select the bank you are paying from.',
      }));
      return false;
    }
    return true;
  };

  return {
    paymentReference,
    ensurePaymentReference,
    payingFromBank,
    selectPayingFromBank,
    senderName,
    setSenderName,
    proofOfPayment,
    setProofOfPayment,
    errors,
    validate,
  };
}

export type BankTransferForm = ReturnType<typeof useBankTransferForm>;
