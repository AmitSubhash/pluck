import type { ParsedGoogleUrl } from "./types";

/**
 * Extracts the value of a query or hash parameter from a URL string.
 * Handles both ?param=value and #param=value formats.
 */
function extractParam(url: string, param: string): string | undefined {
  // Check hash fragment first (e.g. #gid=554830894)
  const hashIndex = url.indexOf("#");
  if (hashIndex !== -1) {
    const fragment = url.slice(hashIndex + 1);
    const fragmentParams = new URLSearchParams(fragment);
    const val = fragmentParams.get(param);
    if (val !== null) return val;
  }

  // Check query string
  try {
    const urlObj = new URL(url);
    const val = urlObj.searchParams.get(param);
    if (val !== null) return val;
  } catch {
    // fallback: manual parse
    const match = url.match(new RegExp(`[?&]${param}=([^&#]*)`));
    if (match) return match[1];
  }

  return undefined;
}

/**
 * Parses any Google Workspace or Drive URL and extracts the file type,
 * file ID, and optional sheet tab (gid) or slide parameters.
 *
 * Parameters
 * ----------
 * rawUrl : string
 *     The URL string pasted by the user.
 *
 * Returns
 * -------
 * ParsedGoogleUrl | null
 *     Parsed result or null if the URL is not recognized.
 *
 * Example
 * -------
 * parseGoogleUrl("https://docs.google.com/spreadsheets/d/ID/edit#gid=123")
 * // { type: "sheet", id: "ID", gid: "123", isPublished: false, ... }
 */
export function parseGoogleUrl(rawUrl: string): ParsedGoogleUrl | null {
  if (!rawUrl || typeof rawUrl !== "string") return null;

  const url = rawUrl.trim();
  if (!url) return null;

  // Must contain docs.google.com or drive.google.com
  if (!url.includes("google.com")) return null;

  const ID_PATTERN = "[a-zA-Z0-9_-]+";

  // Published Sheets (must be checked BEFORE standard sheet pattern)
  // e.g. /spreadsheets/d/e/2PACX-1vXxx/pubhtml
  const publishedSheetMatch = url.match(
    new RegExp(`docs\\.google\\.com/spreadsheets/d/e/(${ID_PATTERN})(?:/|\\?|$)`)
  );
  if (publishedSheetMatch) {
    const gid = extractParam(url, "gid");
    return {
      type: "sheet_published",
      id: publishedSheetMatch[1],
      gid,
      isPublished: true,
      originalUrl: rawUrl,
    };
  }

  // Standard Google Sheets
  const sheetMatch = url.match(
    new RegExp(`docs\\.google\\.com/spreadsheets/d/(${ID_PATTERN})`)
  );
  if (sheetMatch) {
    const gid = extractParam(url, "gid");
    return {
      type: "sheet",
      id: sheetMatch[1],
      gid,
      isPublished: false,
      originalUrl: rawUrl,
    };
  }

  // Google Docs
  const docMatch = url.match(
    new RegExp(`docs\\.google\\.com/document/d/(${ID_PATTERN})`)
  );
  if (docMatch) {
    return {
      type: "doc",
      id: docMatch[1],
      isPublished: false,
      originalUrl: rawUrl,
    };
  }

  // Google Slides
  const slideMatch = url.match(
    new RegExp(`docs\\.google\\.com/presentation/d/(${ID_PATTERN})`)
  );
  if (slideMatch) {
    const slide = extractParam(url, "slide");
    return {
      type: "slide",
      id: slideMatch[1],
      slide,
      isPublished: false,
      originalUrl: rawUrl,
    };
  }

  // Google Drawings
  const drawingMatch = url.match(
    new RegExp(`docs\\.google\\.com/drawings/d/(${ID_PATTERN})`)
  );
  if (drawingMatch) {
    return {
      type: "drawing",
      id: drawingMatch[1],
      isPublished: false,
      originalUrl: rawUrl,
    };
  }

  // Google Forms (detected but unsupported for export)
  const formMatch = url.match(
    new RegExp(`docs\\.google\\.com/forms/d/(?:e/)?(${ID_PATTERN})`)
  );
  if (formMatch) {
    return {
      type: "form",
      id: formMatch[1],
      isPublished: false,
      originalUrl: rawUrl,
    };
  }

  // Google Drive file links: /file/d/{id}/view
  const driveFileMatch = url.match(
    new RegExp(`drive\\.google\\.com/file/d/(${ID_PATTERN})`)
  );
  if (driveFileMatch) {
    return {
      type: "drive_file",
      id: driveFileMatch[1],
      isPublished: false,
      originalUrl: rawUrl,
    };
  }

  // Google Drive open links: /open?id={id}
  const driveOpenMatch = url.match(
    new RegExp(`drive\\.google\\.com/open\\?id=(${ID_PATTERN})`)
  );
  if (driveOpenMatch) {
    return {
      type: "drive_file",
      id: driveOpenMatch[1],
      isPublished: false,
      originalUrl: rawUrl,
    };
  }

  return null;
}
