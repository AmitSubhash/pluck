"use client";

import type { ExportFormatOption } from "../lib/types";

interface FormatSelectorProps {
  formats: ExportFormatOption[];
  selected: string;
  onChange: (format: string) => void;
}

export function FormatSelector({
  formats,
  selected,
  onChange,
}: FormatSelectorProps) {
  if (formats.length === 0) return null;

  return (
    <div className="space-y-2">
      <p className="text-sm text-gray-500">Format</p>
      <div className="flex flex-wrap gap-2">
        {formats.map((f) => (
          <button
            key={f.format}
            onClick={() => onChange(f.format)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              selected === f.format
                ? "bg-blue-600 text-white"
                : "border border-gray-200 bg-white text-gray-700 hover:bg-blue-50 hover:border-blue-300"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>
    </div>
  );
}
