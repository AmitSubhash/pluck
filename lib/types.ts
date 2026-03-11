export type GoogleFileType =
  | "sheet"
  | "doc"
  | "slide"
  | "drawing"
  | "form"
  | "drive_file";

export type PublishedType = "sheet_published";

export type FileType = GoogleFileType | PublishedType;

export interface ParsedGoogleUrl {
  type: FileType;
  id: string;
  gid?: string;
  slide?: string;
  isPublished: boolean;
  originalUrl: string;
}

export interface ExportFormatOption {
  format: string;
  label: string;
  mimeType: string;
  isDefault: boolean;
}

export interface FileTypeConfig {
  type: FileType;
  label: string;
  icon: string;
  formats: ExportFormatOption[];
}

export interface DownloadHistoryEntry {
  url: string;
  type: FileType;
  format: string;
  timestamp: number;
  filename?: string;
}

export interface DownloadResult {
  success: boolean;
  error?: {
    code:
      | "INVALID_URL"
      | "AUTH_REQUIRED"
      | "NOT_FOUND"
      | "RATE_LIMITED"
      | "NETWORK_ERROR"
      | "UNSUPPORTED_TYPE";
    message: string;
  };
}
