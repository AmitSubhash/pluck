"use client";

import {
  Grid2X2,
  FileText,
  Presentation,
  PencilRuler,
  ClipboardList,
  HardDrive,
  Trash2,
} from "lucide-react";
import type { DownloadHistoryEntry, FileType } from "../lib/types";

const ICON_MAP: Record<FileType, React.ComponentType<{ className?: string }>> =
  {
    sheet: Grid2X2,
    sheet_published: Grid2X2,
    doc: FileText,
    slide: Presentation,
    drawing: PencilRuler,
    form: ClipboardList,
    drive_file: HardDrive,
  };

function formatTimestamp(ts: number): string {
  const diff = Date.now() - ts;
  const mins = Math.floor(diff / 60_000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins} min ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

function truncateUrl(url: string, maxLen = 50): string {
  return url.length > maxLen ? url.slice(0, maxLen) + "…" : url;
}

interface RecentDownloadsProps {
  entries: DownloadHistoryEntry[];
  onClear: () => void;
  onSelect: (url: string) => void;
}

export function RecentDownloads({
  entries,
  onClear,
  onSelect,
}: RecentDownloadsProps) {
  if (entries.length === 0) return null;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-700">Recent</p>
        <button
          onClick={onClear}
          className="flex items-center gap-1 text-xs text-gray-400 hover:text-red-500 transition-colors"
        >
          <Trash2 className="h-3 w-3" />
          Clear
        </button>
      </div>
      <ul className="space-y-1.5">
        {entries.map((entry, i) => {
          const Icon = ICON_MAP[entry.type] ?? FileText;
          return (
            <li key={i}>
              <button
                onClick={() => onSelect(entry.url)}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm hover:bg-gray-100 transition-colors"
              >
                <Icon className="h-4 w-4 shrink-0 text-gray-400" />
                <span className="flex-1 truncate text-gray-600">
                  {truncateUrl(entry.url)}
                </span>
                <span className="shrink-0 rounded bg-gray-100 px-1.5 py-0.5 text-xs text-gray-500">
                  {entry.format}
                </span>
                <span className="shrink-0 text-xs text-gray-400">
                  {formatTimestamp(entry.timestamp)}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
