import type { ParsedGoogleUrl } from "./types";

/**
 * Builds the Google export URL from a parsed Google URL and desired format.
 *
 * Parameters
 * ----------
 * parsed : ParsedGoogleUrl
 *     The parsed URL object from parseGoogleUrl.
 * desiredFormat : string
 *     The export format string (e.g. "xlsx", "csv", "pdf").
 *
 * Returns
 * -------
 * string | null
 *     The constructed export URL, or null if the type is unsupported (e.g. form).
 *
 * Example
 * -------
 * buildExportUrl({ type: "sheet", id: "ABC", gid: "0", ... }, "csv")
 * // "https://docs.google.com/spreadsheets/d/ABC/export?format=csv&gid=0"
 */
export function buildExportUrl(
  parsed: ParsedGoogleUrl,
  desiredFormat: string
): string | null {
  const { type, id, gid } = parsed;

  switch (type) {
    case "sheet": {
      const base = `https://docs.google.com/spreadsheets/d/${id}/export?format=${desiredFormat}`;
      if (desiredFormat === "csv" && gid) {
        return `${base}&gid=${gid}`;
      }
      return base;
    }

    case "sheet_published": {
      // Published sheets use /pub?output= instead of /export?format=
      const formatParam = desiredFormat === "xlsx" ? "xlsx" : desiredFormat;
      let url = `https://docs.google.com/spreadsheets/d/e/${id}/pub?output=${formatParam}`;
      if (gid) url += `&gid=${gid}`;
      return url;
    }

    case "doc":
      return `https://docs.google.com/document/d/${id}/export?format=${desiredFormat}`;

    case "slide":
      return `https://docs.google.com/presentation/d/${id}/export/${desiredFormat}`;

    case "drawing":
      return `https://docs.google.com/drawings/d/${id}/export/${desiredFormat}`;

    case "drive_file":
      // Non-native Drive files: download the original
      return `https://drive.google.com/uc?export=download&id=${id}`;

    case "form":
      // Forms are not exportable
      return null;

    default:
      return null;
  }
}
