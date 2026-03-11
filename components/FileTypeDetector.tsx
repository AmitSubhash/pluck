"use client";

import {
  Grid2X2,
  FileText,
  Presentation,
  PencilRuler,
  ClipboardList,
  HardDrive,
  CheckCircle2,
} from "lucide-react";
import type { FileType } from "../lib/types";
import { FILE_TYPE_CONFIG } from "../lib/constants";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  "grid-2x2": Grid2X2,
  "file-text": FileText,
  presentation: Presentation,
  "pencil-ruler": PencilRuler,
  "clipboard-list": ClipboardList,
  "hard-drive": HardDrive,
};

interface FileTypeDetectorProps {
  type: FileType;
}

export function FileTypeDetector({ type }: FileTypeDetectorProps) {
  const config = FILE_TYPE_CONFIG[type];
  if (!config) return null;

  const Icon = ICON_MAP[config.icon] ?? FileText;

  return (
    <div className="flex items-center gap-2 text-green-600">
      <CheckCircle2 className="h-5 w-5 shrink-0" />
      <Icon className="h-4 w-4 shrink-0" />
      <span className="text-sm font-medium">{config.label} detected</span>
    </div>
  );
}
