"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

type CopyCredentialProps = {
  value: string;
  label: string;
  className?: string;
};

/**
 * Tactile one-click copy pill for freight brokers verifying USDOT / MC numbers.
 * Maintains >= 44px touch target in all states.
 */
export function CopyCredential({ value, label, className }: CopyCredentialProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* Clipboard unavailable — ignore silently */
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? `${label} copied` : `Copy ${label}: ${value}`}
      className={cn(
        "inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/12 bg-white/[0.04] px-3 py-2 text-xs text-ink-2 transition-colors duration-150 hover:border-white/28 hover:text-ink",
        className,
      )}
    >
      <span className="record">{value}</span>
      {copied ? (
        <Check className="h-3.5 w-3.5 text-success" aria-hidden />
      ) : (
        <Copy className="h-3.5 w-3.5 text-muted" aria-hidden />
      )}
    </button>
  );
}
