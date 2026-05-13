"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { JDForm } from "./JDForm";
import { JDOutput } from "./JDOutput";
import { buildHistoryItem, saveJDToHistory } from "@/lib/history";
import { exportToPDF } from "@/lib/export-pdf";
import type { JDFormInput } from "@/lib/types";

export function JDGeneratorShell() {
  const [streamedContent, setStreamedContent] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [prefillData, setPrefillData] = useState<JDFormInput | null>(null);
  const outputRef = useRef<HTMLDivElement>(null);

  // Check for prefill data from sessionStorage (from "Regenerate" on detail page)
  useEffect(() => {
    const raw = sessionStorage.getItem("jd_prefill");
    if (raw) {
      try {
        setPrefillData(JSON.parse(raw) as JDFormInput);
      } catch {
        // ignore
      }
      sessionStorage.removeItem("jd_prefill");
    }
  }, []);

  useEffect(() => {
    const handleNewChat = () => {
      setStreamedContent("");
      setIsStreaming(false);
    };
    window.addEventListener("jd_new_chat", handleNewChat);
    return () => window.removeEventListener("jd_new_chat", handleNewChat);
  }, []);

  const handleStreamStart = useCallback(() => {
    setIsStreaming(true);
    setStreamedContent("");
  }, []);

  const handleStreamChunk = useCallback((text: string) => {
    setStreamedContent(text);
    // Auto-scroll output
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, []);

  const handleStreamComplete = useCallback(
    (finalText: string, input: JDFormInput) => {
      setIsStreaming(false);
      setStreamedContent(finalText);
      // Save to localStorage history (dispatches event for sidebar to update)
      const item = buildHistoryItem(input, finalText);
      saveJDToHistory(item);
    },
    []
  );

  const handleExportPDF = useCallback(() => {
    if (!streamedContent) return;
    exportToPDF("jd-output-content", `job-description-${Date.now()}`);
  }, [streamedContent]);

  const wordCount = streamedContent.trim().split(/\s+/).filter(Boolean).length;

  return (
    <div className="flex-1 flex h-full overflow-hidden">
      {/* Form panel */}
      <div className="w-96 shrink-0 border-r border-border flex flex-col overflow-hidden bg-background">
        <div className="flex-1 overflow-y-auto p-5">
          <div className="mb-5">
            <h1 className="text-xl font-bold tracking-tight gradient-text mb-1">
              Generate Job Description
            </h1>
            <p className="text-xs text-muted-foreground">
              Fill in the details and watch your JD stream in real time.
            </p>
          </div>
          <JDForm
            prefillData={prefillData}
            onStreamStart={handleStreamStart}
            onStreamChunk={handleStreamChunk}
            onStreamComplete={handleStreamComplete}
          />
        </div>
      </div>

      {/* Output panel */}
      <div className="flex-1 flex flex-col overflow-hidden bg-muted/30">
        <div
          ref={outputRef}
          className="flex-1 overflow-y-auto p-6"
        >
          <JDOutput
            content={streamedContent}
            isStreaming={isStreaming}
            wordCount={wordCount}
            onExportPDF={handleExportPDF}
          />
        </div>
      </div>
    </div>
  );
}
