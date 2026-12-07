import { useEffect, useRef, useState } from 'react';

// How long the "Copied" confirmation stays visible after copying (milliseconds).
const DEFAULT_COPIED_DURATION_MS = 2500;

// Copies text to the clipboard and tracks a timed confirmation flag with cleanup on unmount.
export const useCopyFeedback = (durationMs = DEFAULT_COPIED_DURATION_MS) => {
  const [isCopied, setIsCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const copy = async (text: string): Promise<boolean> => {
    try {
      await navigator.clipboard.writeText(text);
      setIsCopied(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => setIsCopied(false), durationMs);
      return true;
    } catch {
      return false;
    }
  };

  return { isCopied, copy };
};
