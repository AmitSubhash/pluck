"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { Github, Zap } from "lucide-react";

import { parseGoogleUrl } from "../lib/parser";
import { FILE_TYPE_CONFIG, ERROR_MESSAGES } from "../lib/constants";
import { downloadFile } from "../lib/downloader";
import type { ParsedGoogleUrl } from "../lib/types";

import { FileTypeDetector } from "../components/FileTypeDetector";
import { FormatSelector } from "../components/FormatSelector";
import { DownloadButton } from "../components/DownloadButton";
import { ErrorMessage } from "../components/ErrorMessage";
import { RecentDownloads } from "../components/RecentDownloads";
import { HowItWorks } from "../components/HowItWorks";
import { useDownloadHistory } from "../hooks/useDownloadHistory";

type ButtonState = "idle" | "loading" | "success" | "error";

export default function HomePage() {
  const [url, setUrl] = useState("");
  const [parsed, setParsed] = useState<ParsedGoogleUrl | null>(null);
  const [format, setFormat] = useState("");
  const [buttonState, setButtonState] = useState<ButtonState>("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [urlError, setUrlError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { history, addEntry, clearHistory } = useDownloadHistory();

  const processUrl = useCallback((raw: string) => {
    setUrl(raw);
    setErrorMsg(null);
    setButtonState("idle");

    if (!raw.trim()) {
      setParsed(null);
      setUrlError(null);
      return;
    }

    const result = parseGoogleUrl(raw);
    if (!result) {
      setParsed(null);
      setUrlError(ERROR_MESSAGES.INVALID_URL);
      return;
    }

    setUrlError(null);
    setParsed(result);

    const config = FILE_TYPE_CONFIG[result.type];
    if (config) {
      const defaultFmt = config.formats.find((f) => f.isDefault);
      setFormat(defaultFmt?.format ?? config.formats[0]?.format ?? "");
    }
  }, []);

  // Global paste detection: auto-fill input even when not focused
  useEffect(() => {
    function handlePaste(e: ClipboardEvent) {
      const target = e.target as HTMLElement;
      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      const text = e.clipboardData?.getData("text/plain");
      if (text?.trim()) {
        processUrl(text.trim());
        inputRef.current?.focus();
      }
    }
    window.addEventListener("paste", handlePaste);
    return () => window.removeEventListener("paste", handlePaste);
  }, [processUrl]);

  const handleDownload = useCallback(() => {
    if (!parsed) return;

    if (parsed.type === "form") {
      setErrorMsg(ERROR_MESSAGES.UNSUPPORTED_TYPE);
      return;
    }

    setButtonState("loading");
    setErrorMsg(null);

    const result = downloadFile(parsed, format);

    if (result.success) {
      addEntry({
        url: parsed.originalUrl,
        type: parsed.type,
        format,
        timestamp: Date.now(),
      });

      setTimeout(() => {
        setButtonState("success");
        setTimeout(() => setButtonState("idle"), 2000);
      }, 800);
    } else {
      setButtonState("error");
      setErrorMsg(result.error?.message ?? ERROR_MESSAGES.NETWORK_ERROR);
      setTimeout(() => setButtonState("idle"), 2000);
    }
  }, [parsed, format, addEntry]);

  const config = parsed ? FILE_TYPE_CONFIG[parsed.type] : null;
  const isForm = parsed?.type === "form";
  const canDownload = parsed !== null && !isForm && format !== "";

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white">
              <Zap className="h-5 w-5" />
            </div>
            <span className="text-lg font-bold text-gray-900">Pluck</span>
          </div>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-800 transition-colors"
          >
            <Github className="h-4 w-4" />
            GitHub
          </a>
        </div>
      </header>

      {/* Main */}
      <main className="mx-auto max-w-xl space-y-8 px-4 py-12">
        {/* Hero */}
        <div className="space-y-2 text-center">
          <h1 className="text-3xl font-bold text-gray-900">
            Pluck it from view-only jail.
          </h1>
          <p className="text-gray-500">
            Download any Google Doc, Sheet, Slide, or Drawing, even when the
            owner disabled downloads.
          </p>
        </div>

        {/* Input card */}
        <div className="space-y-4 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="space-y-1.5">
            <input
              ref={inputRef}
              type="url"
              value={url}
              onChange={(e) => processUrl(e.target.value)}
              placeholder="Paste any Google Docs / Sheets / Slides link..."
              className={`w-full rounded-lg border px-4 py-3 text-sm outline-none transition-colors placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 ${
                urlError
                  ? "border-red-400 bg-red-50"
                  : parsed
                  ? "border-green-400"
                  : "border-gray-200"
              }`}
            />
            {urlError && (
              <p className="text-xs text-red-600">{urlError}</p>
            )}
          </div>

          {parsed && <FileTypeDetector type={parsed.type} />}

          {config && config.formats.length > 0 && !isForm && (
            <FormatSelector
              formats={config.formats}
              selected={format}
              onChange={setFormat}
            />
          )}

          {errorMsg && (
            <ErrorMessage
              message={errorMsg}
              onRetry={canDownload ? handleDownload : undefined}
              openUrl={isForm ? parsed?.originalUrl : undefined}
              openLabel="Open Form in Browser"
            />
          )}

          {isForm && !errorMsg && (
            <ErrorMessage
              message={ERROR_MESSAGES.UNSUPPORTED_TYPE}
              openUrl={parsed?.originalUrl}
              openLabel="Open Form in Browser"
            />
          )}

          <DownloadButton
            state={buttonState}
            onClick={handleDownload}
            disabled={!canDownload}
          />
        </div>

        {history.length > 0 && (
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <RecentDownloads
              entries={history}
              onClear={clearHistory}
              onSelect={processUrl}
            />
          </div>
        )}

        <HowItWorks />
      </main>

      <footer className="border-t border-gray-200 py-6 text-center text-xs text-gray-400">
        <p>
          Pluck helps you download files you already have access to. Please
          respect the file owner&apos;s intentions and applicable copyright.
        </p>
      </footer>
    </div>
  );
}
