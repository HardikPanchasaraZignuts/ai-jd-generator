"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Copy,
  FileText,
  CheckCheck,
  Sparkles,
} from "lucide-react";
import { useState, useCallback } from "react";

interface JDOutputProps {
  content: string;
  isStreaming: boolean;
  wordCount?: number;
  onExportPDF?: () => void;
}

export function JDOutput({
  content,
  isStreaming,
  wordCount = 0,
  onExportPDF,
}: JDOutputProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    if (!content) return;
    await navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [content]);

  const readingTime = Math.max(1, Math.ceil(wordCount / 200));

  if (!content && !isStreaming) {
    return (
      <div
        id="jd-output-empty"
        className="flex flex-col items-center justify-center h-full min-h-[400px] text-center gap-4 p-8"
      >
        <div className="w-16 h-16 rounded-2xl gradient-bg flex items-center justify-center shadow-lg">
          <Sparkles className="h-8 w-8 text-white" />
        </div>
        <div className="space-y-2">
          <h3 className="text-lg font-semibold text-foreground">
            Your JD will appear here
          </h3>
          <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
            Fill in the form on the left and click{" "}
            <span className="text-primary font-medium">Generate JD</span> to
            watch your job description appear in real time.
          </p>
        </div>
        <div className="flex gap-2 mt-2">
          {["AI-Powered", "Real-time Streaming", "Markdown Formatted"].map(
            (tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="text-xs font-medium"
              >
                {tag}
              </Badge>
            )
          )}
        </div>
      </div>
    );
  }

  return (
    <div id="jd-output-container" className="flex flex-col h-full">
      {/* Output header */}
      {(content || isStreaming) && (
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-border">
          <div className="flex items-center gap-2">
            {isStreaming ? (
              <Badge className="gradient-bg text-white text-xs animate-pulse border-0">
                ● Generating…
              </Badge>
            ) : (
              <Badge variant="secondary" className="text-xs">
                ✓ Complete
              </Badge>
            )}
            {wordCount > 0 && (
              <span className="text-xs text-muted-foreground">
                {wordCount.toLocaleString()} words · ~{readingTime} min read
              </span>
            )}
          </div>

          {/* Action buttons — only when done */}
          {!isStreaming && content && (
            <div className="flex items-center gap-1.5">
              <Tooltip>
                <TooltipTrigger
                  render={
                    <Button
                      id="copy-jd-btn"
                      variant="ghost"
                      size="sm"
                      onClick={handleCopy}
                      className="h-8 px-3 text-xs hover:text-primary hover:bg-primary/10"
                    />
                  }
                >
                  {copied ? (
                    <>
                      <CheckCheck className="h-3.5 w-3.5 mr-1.5 text-green-500" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 mr-1.5" />
                      Copy
                    </>
                  )}
                </TooltipTrigger>
                <TooltipContent>Copy to clipboard</TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger
                  render={
                    <Button
                      id="export-pdf-btn"
                      variant="ghost"
                      size="sm"
                      onClick={onExportPDF}
                      className="h-8 px-3 text-xs hover:text-primary hover:bg-primary/10"
                    />
                  }
                >
                  <FileText className="h-3.5 w-3.5 mr-1.5" />
                  PDF
                </TooltipTrigger>
                <TooltipContent>Export as PDF</TooltipContent>
              </Tooltip>
            </div>
          )}
        </div>
      )}

      {/* Markdown content */}
      <div
        id="jd-output-content"
        className={`flex-1 overflow-y-auto jd-prose ${isStreaming ? "streaming-cursor" : ""}`}
      >
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
      </div>
    </div>
  );
}
