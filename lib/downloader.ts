import type { DownloadResult, ParsedGoogleUrl } from "./types";
import { buildExportUrl } from "./exporter";
import { ERROR_MESSAGES } from "./constants";

/**
 * Initiates a client-side file download by navigating to the export URL.
 * Leverages the user's existing Google auth cookies in the browser.
 *
 * Parameters
 * ----------
 * parsed : ParsedGoogleUrl
 *     The parsed URL object.
 * format : string
 *     The export format (e.g. "xlsx", "csv").
 *
 * Returns
 * -------
 * DownloadResult
 *     Object indicating success or failure with error details.
 */
export function downloadFile(
  parsed: ParsedGoogleUrl,
  format: string
): DownloadResult {
  if (parsed.type === "form") {
    return {
      success: false,
      error: {
        code: "UNSUPPORTED_TYPE",
        message: ERROR_MESSAGES.UNSUPPORTED_TYPE,
      },
    };
  }

  const exportUrl = buildExportUrl(parsed, format);
  if (!exportUrl) {
    return {
      success: false,
      error: {
        code: "UNSUPPORTED_TYPE",
        message: ERROR_MESSAGES.UNSUPPORTED_TYPE,
      },
    };
  }

  try {
    // Client-side redirect: browser sends user's Google cookies automatically.
    // This is the primary approach -- no CORS issues, no server cost.
    window.location.href = exportUrl;
    return { success: true };
  } catch {
    return {
      success: false,
      error: {
        code: "NETWORK_ERROR",
        message: ERROR_MESSAGES.NETWORK_ERROR,
      },
    };
  }
}

/**
 * Opens the original Google URL in a new tab (fallback for forms).
 */
export function openInBrowser(url: string): void {
  window.open(url, "_blank", "noopener,noreferrer");
}
