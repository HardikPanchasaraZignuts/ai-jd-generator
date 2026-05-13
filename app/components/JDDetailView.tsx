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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Copy,
  FileText,
  Trash2,
  RefreshCw,
  CheckCheck,
  Clock,
  FileEdit,
  Building2,
} from "lucide-react";
import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { format } from "date-fns";
import { deleteJDFromHistory } from "@/lib/history";
import { exportToPDF } from "@/lib/export-pdf";
import type { JDHistoryItem } from "@/lib/types";

interface JDDetailViewProps {
  item: JDHistoryItem;
}

export function JDDetailView({ item }: JDDetailViewProps) {
  const router = useRouter();
  const [copied, setCopied] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const wordCount = item.wordCount;
  const readingTime = Math.max(1, Math.ceil(wordCount / 200));

  const handleCopy = useCallback(async () => {
    await navigator.clipboard.writeText(item.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [item.content]);

  const handleExportPDF = useCallback(() => {
    exportToPDF(
      "jd-detail-content",
      `${item.jobTitle.replace(/\s+/g, "-").toLowerCase()}-jd`
    );
  }, [item.jobTitle]);

  const handleDelete = useCallback(() => {
    deleteJDFromHistory(item.id);
    setDeleteOpen(false);
    router.push("/");
  }, [item.id, router]);

  const handleRegenerate = useCallback(() => {
    // Pass form data via sessionStorage so the main page can pre-fill
      sessionStorage.setItem(
        "jd_prefill",
        JSON.stringify({
          jobTitle: item.jobTitle,
          companyName: item.companyName,
          seniorityLevel: item.seniorityLevel,
          industry: item.industry,
          responsibilities: item.responsibilities,
        })
      );
    router.push("/");
  }, [item, router]);

  return (
    <div className="flex-1 flex flex-col h-full bg-background overflow-hidden">
      {/* Sticky top bar */}
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur-md border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-14 flex items-center gap-4">
          <div className="flex-1 min-w-0">
            <h1 className="text-sm font-semibold truncate text-foreground">
              {item.jobTitle}
            </h1>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1.5 shrink-0">
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button
                    id="detail-copy-btn"
                    variant="ghost"
                    size="sm"
                    onClick={handleCopy}
                    className="h-8 px-3 text-xs hover:text-primary"
                  />
                }
              >
                {copied ? (
                  <CheckCheck className="h-3.5 w-3.5 text-green-500" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </TooltipTrigger>
              <TooltipContent>Copy text</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger
                render={
                  <Button
                    id="detail-pdf-btn"
                    variant="ghost"
                    size="sm"
                    onClick={handleExportPDF}
                    className="h-8 px-3 text-xs hover:text-primary"
                  />
                }
              >
                <FileText className="h-3.5 w-3.5" />
              </TooltipTrigger>
              <TooltipContent>Export PDF</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger
                render={
                  <Button
                    id="detail-regenerate-btn"
                    variant="outline"
                    size="sm"
                    onClick={handleRegenerate}
                    className="h-8 px-3 text-xs border-primary/40 text-primary hover:bg-primary/10"
                  />
                }
              >
                <RefreshCw className="h-3.5 w-3.5 mr-1.5" />
                Regenerate
              </TooltipTrigger>
              <TooltipContent>Pre-fill form and regenerate</TooltipContent>
            </Tooltip>

            <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
              <DialogTrigger
                render={
                  <Button
                    id="detail-delete-btn"
                    variant="ghost"
                    size="sm"
                    className="h-8 px-3 text-xs text-destructive hover:bg-destructive/10"
                  />
                }
              >
                <Trash2 className="h-3.5 w-3.5" />
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Delete this JD?</DialogTitle>
                  <DialogDescription>
                    This will permanently remove &quot;{item.jobTitle}&quot; from your
                    history. This action cannot be undone.
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <Button
                    variant="outline"
                    onClick={() => setDeleteOpen(false)}
                    id="cancel-delete-btn"
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="destructive"
                    onClick={handleDelete}
                    id="confirm-delete-btn"
                  >
                    Delete
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 overflow-y-auto w-full">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        {/* Meta row */}
        <div className="flex flex-wrap items-center gap-2 mb-6">
          <Badge className="gradient-bg text-white border-0 text-xs">
            {item.seniorityLevel}
          </Badge>
          <Badge variant="secondary" className="text-xs">
            <Building2 className="h-3 w-3 mr-1" />
            {item.companyName}
          </Badge>
          <Badge variant="secondary" className="text-xs">
            {item.industry}
          </Badge>
          <Badge variant="outline" className="text-xs text-muted-foreground">
            <Clock className="h-3 w-3 mr-1" />
            {format(new Date(item.createdAt), "MMM d, yyyy · h:mm a")}
          </Badge>
          <Badge variant="outline" className="text-xs text-muted-foreground">
            <FileEdit className="h-3 w-3 mr-1" />
            {wordCount.toLocaleString()} words · ~{readingTime} min read
          </Badge>
        </div>

        {/* JD Card */}
        <div
          id="jd-detail-content"
          className="bg-card rounded-xl border border-border p-6 sm:p-8 shadow-sm"
        >
          <div className="jd-prose">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {item.content}
            </ReactMarkdown>
          </div>
        </div>

        {/* Original Responsibilities */}
        <div className="mt-6 bg-card rounded-xl border border-border p-5">
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">
            Original Inputs
          </h2>
          <div className="space-y-2">
            {item.responsibilities.map((r, i) => (
              <div key={i} className="flex gap-2 text-sm">
                <span className="shrink-0 w-5 h-5 rounded-full gradient-bg flex items-center justify-center text-white text-[10px] font-bold mt-0.5">
                  {i + 1}
                </span>
                <span className="text-foreground/80">{r}</span>
              </div>
            ))}
          </div>
        </div>
        </div>
      </main>
    </div>
  );
}
