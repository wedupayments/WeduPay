'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

const COPIED_RESET_MS = 2000;

/** Copies text and reports which key was copied last, resetting after a short delay. */
export function useCopyToClipboard() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimer.current) clearTimeout(resetTimer.current);
    };
  }, []);

  const copy = useCallback(async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      if (resetTimer.current) clearTimeout(resetTimer.current);
      resetTimer.current = setTimeout(() => setCopiedKey(null), COPIED_RESET_MS);
    } catch (error) {
      console.error('[useCopyToClipboard] copy failed', { key, error });
    }
  }, []);

  return { copiedKey, copy };
}
