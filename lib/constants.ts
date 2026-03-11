import type { FileTypeConfig } from "./types";

export const FILE_TYPE_CONFIG: Record<string, FileTypeConfig> = {
  sheet: {
    type: "sheet",
    label: "Google Sheet",
    icon: "grid-2x2",
    formats: [
      {
        format: "xlsx",
        label: ".xlsx",
        mimeType:
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        isDefault: true,
      },
      { format: "csv", label: ".csv", mimeType: "text/csv", isDefault: false },
      {
        format: "tsv",
        label: ".tsv",
        mimeType: "text/tab-separated-values",
        isDefault: false,
      },
      {
        format: "pdf",
        label: ".pdf",
        mimeType: "application/pdf",
        isDefault: false,
      },
      {
        format: "ods",
        label: ".ods",
        mimeType: "application/vnd.oasis.opendocument.spreadsheet",
        isDefault: false,
      },
    ],
  },
  sheet_published: {
    type: "sheet_published",
    label: "Published Sheet",
    icon: "grid-2x2",
    formats: [
      {
        format: "xlsx",
        label: ".xlsx",
        mimeType:
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        isDefault: true,
      },
      { format: "csv", label: ".csv", mimeType: "text/csv", isDefault: false },
      {
        format: "tsv",
        label: ".tsv",
        mimeType: "text/tab-separated-values",
        isDefault: false,
      },
      {
        format: "ods",
        label: ".ods",
        mimeType: "application/vnd.oasis.opendocument.spreadsheet",
        isDefault: false,
      },
    ],
  },
  doc: {
    type: "doc",
    label: "Google Doc",
    icon: "file-text",
    formats: [
      {
        format: "docx",
        label: ".docx",
        mimeType:
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        isDefault: true,
      },
      {
        format: "pdf",
        label: ".pdf",
        mimeType: "application/pdf",
        isDefault: false,
      },
      {
        format: "txt",
        label: ".txt",
        mimeType: "text/plain",
        isDefault: false,
      },
      {
        format: "html",
        label: ".html",
        mimeType: "text/html",
        isDefault: false,
      },
      {
        format: "odt",
        label: ".odt",
        mimeType: "application/vnd.oasis.opendocument.text",
        isDefault: false,
      },
      {
        format: "rtf",
        label: ".rtf",
        mimeType: "application/rtf",
        isDefault: false,
      },
      {
        format: "epub",
        label: ".epub",
        mimeType: "application/epub+zip",
        isDefault: false,
      },
    ],
  },
  slide: {
    type: "slide",
    label: "Google Slides",
    icon: "presentation",
    formats: [
      {
        format: "pptx",
        label: ".pptx",
        mimeType:
          "application/vnd.openxmlformats-officedocument.presentationml.presentation",
        isDefault: true,
      },
      {
        format: "pdf",
        label: ".pdf",
        mimeType: "application/pdf",
        isDefault: false,
      },
      {
        format: "txt",
        label: ".txt",
        mimeType: "text/plain",
        isDefault: false,
      },
      {
        format: "odp",
        label: ".odp",
        mimeType: "application/vnd.oasis.opendocument.presentation",
        isDefault: false,
      },
    ],
  },
  drawing: {
    type: "drawing",
    label: "Google Drawing",
    icon: "pencil-ruler",
    formats: [
      {
        format: "png",
        label: ".png",
        mimeType: "image/png",
        isDefault: true,
      },
      {
        format: "jpg",
        label: ".jpg",
        mimeType: "image/jpeg",
        isDefault: false,
      },
      {
        format: "svg",
        label: ".svg",
        mimeType: "image/svg+xml",
        isDefault: false,
      },
      {
        format: "pdf",
        label: ".pdf",
        mimeType: "application/pdf",
        isDefault: false,
      },
    ],
  },
  drive_file: {
    type: "drive_file",
    label: "Drive File",
    icon: "hard-drive",
    formats: [
      {
        format: "original",
        label: "Original",
        mimeType: "application/octet-stream",
        isDefault: true,
      },
    ],
  },
  form: {
    type: "form",
    label: "Google Form",
    icon: "clipboard-list",
    formats: [],
  },
};

export const ERROR_MESSAGES = {
  INVALID_URL:
    "That doesn't look like a Google link. Try pasting a Docs, Sheets, or Slides URL.",
  AUTH_REQUIRED:
    "This file requires Google sign-in. Make sure you're logged into Google in this browser, then try again.",
  NOT_FOUND: "This file doesn't exist or may have been deleted.",
  RATE_LIMITED:
    "Google is rate-limiting downloads. Wait a minute and try again.",
  NETWORK_ERROR:
    "Download failed. Check your internet connection and try again.",
  UNSUPPORTED_TYPE:
    "Google Forms can't be downloaded as files. You can open it directly in your browser.",
  LARGE_FILE:
    "This file may be very large. Try downloading individual sheets as CSV if XLSX fails.",
};

export const HISTORY_STORAGE_KEY = "pluck_download_history";
export const MAX_HISTORY_ENTRIES = 20;
