"use client";

import { AlertCircle, ExternalLink } from "lucide-react";

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
  openUrl?: string;
  openLabel?: string;
}

export function ErrorMessage({
  message,
  onRetry,
  openUrl,
  openLabel = "Open in Browser",
}: ErrorMessageProps) {
  return (
    <div className="flex flex-col gap-2 rounded-lg border border-red-200 bg-red-50 p-3">
      <div className="flex items-start gap-2 text-red-700">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
        <p className="text-sm">{message}</p>
      </div>
      <div className="flex gap-2">
        {onRetry && (
          <button
            onClick={onRetry}
            className="text-sm font-medium text-red-700 underline hover:text-red-800"
          >
            Retry
          </button>
        )}
        {openUrl && (
          <a
            href={openUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-sm font-medium text-red-700 underline hover:text-red-800"
          >
            {openLabel}
            <ExternalLink className="h-3 w-3" />
          </a>
        )}
      </div>
    </div>
  );
}
