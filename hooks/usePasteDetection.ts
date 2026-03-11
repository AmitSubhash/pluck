"use client";

import { useEffect, RefObject } from "react";

/**
 * Attaches a paste event listener to the window and calls onPaste
 * whenever text is pasted, even if the input is not focused.
 */
export function usePasteDetection(
  inputRef: RefObject<HTMLInputElement | HTMLTextAreaElement | null>,
  onPaste: (text: string) => void
): void {
  useEffect(() => {
    function handlePaste(e: ClipboardEvent) {
      const text = e.clipboardData?.getData("text/plain");
      if (text && text.trim()) {
        onPaste(text.trim());
      }
    }

    window.addEventListener("paste", handlePaste);
    return () => window.removeEventListener("paste", handlePaste);
  }, [onPaste]);
}
