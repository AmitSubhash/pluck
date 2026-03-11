"use client";

import { Download, Loader2, CheckCircle2, XCircle } from "lucide-react";

type ButtonState = "idle" | "loading" | "success" | "error";

interface DownloadButtonProps {
  state: ButtonState;
  onClick: () => void;
  disabled?: boolean;
}

const STATE_CONFIG: Record<
  ButtonState,
  { label: string; icon: React.ReactNode; className: string }
> = {
  idle: {
    label: "Pluck it",
    icon: <Download className="h-4 w-4" />,
    className: "bg-blue-600 hover:bg-blue-700 text-white",
  },
  loading: {
    label: "Plucking...",
    icon: <Loader2 className="h-4 w-4 animate-spin" />,
    className: "bg-blue-500 text-white cursor-not-allowed",
  },
  success: {
    label: "Done!",
    icon: <CheckCircle2 className="h-4 w-4" />,
    className: "bg-green-600 text-white",
  },
  error: {
    label: "Failed",
    icon: <XCircle className="h-4 w-4" />,
    className: "bg-red-600 text-white",
  },
};

export function DownloadButton({ state, onClick, disabled }: DownloadButtonProps) {
  const config = STATE_CONFIG[state];

  return (
    <button
      onClick={onClick}
      disabled={disabled || state === "loading"}
      className={`flex w-full items-center justify-center gap-2 rounded-lg px-6 py-3 text-base font-semibold transition-colors ${config.className} disabled:opacity-60`}
    >
      {config.icon}
      {config.label}
    </button>
  );
}
