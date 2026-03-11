"use client";

import { Link2, Settings2, Download, ShieldCheck } from "lucide-react";

const STEPS = [
  {
    icon: Link2,
    title: "Paste a Google link",
    desc: "Any Docs, Sheets, Slides, or Drawings URL works.",
  },
  {
    icon: Settings2,
    title: "Pick your format",
    desc: "Auto-detected with the best default pre-selected.",
  },
  {
    icon: Download,
    title: "Download instantly",
    desc: "One click. No waiting, no sign-up.",
  },
];

export function HowItWorks() {
  return (
    <div className="space-y-4">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-400">
        How it works
      </h2>
      <div className="grid gap-4 sm:grid-cols-3">
        {STEPS.map((step, i) => {
          const Icon = step.icon;
          return (
            <div key={i} className="flex gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                <Icon className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-800">
                  {step.title}
                </p>
                <p className="text-xs text-gray-500">{step.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
      <div className="flex items-center gap-2 rounded-lg bg-gray-50 px-3 py-2 text-xs text-gray-500">
        <ShieldCheck className="h-4 w-4 shrink-0 text-green-600" />
        Your files never touch our servers. Everything happens in your browser.
      </div>
    </div>
  );
}
