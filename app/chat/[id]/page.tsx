"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getJDById } from "@/lib/history";
import { JDDetailView } from "@/app/components/JDDetailView";
import type { JDHistoryItem } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { ArrowLeft, FileX } from "lucide-react";

export const dynamic = "force-dynamic";

export default function JDDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [item, setItem] = useState<JDHistoryItem | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setMounted(true);
      if (!id) {
        setNotFound(true);
        return;
      }
      const found = getJDById(id as string);
      if (found) {
        setItem(found);
      } else {
        setNotFound(true);
      }
    }, 0);
    return () => clearTimeout(timer);
  }, [id]);

  // Loading skeleton while hydrating
  if (!mounted) {
    return (
      <div className="h-full bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 rounded-full gradient-bg animate-pulse" />
          <p className="text-sm text-muted-foreground">Loading…</p>
        </div>
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="h-full bg-background flex flex-col items-center justify-center gap-5 text-center p-8">
        <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center">
          <FileX className="h-8 w-8 text-muted-foreground" />
        </div>
        <div className="space-y-2">
          <h1 className="text-xl font-bold">JD Not Found</h1>
          <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
            This job description may have been deleted or doesn&apos;t exist in your
            local history.
          </p>
        </div>
        <Button
          id="not-found-back-btn"
          onClick={() => router.push("/")}
          className="gradient-bg text-white border-0 hover:opacity-90"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          New Chat
        </Button>
      </div>
    );
  }

  if (!item) return null;

  return <JDDetailView item={item} />;
}
