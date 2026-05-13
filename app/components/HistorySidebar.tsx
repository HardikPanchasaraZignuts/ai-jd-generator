"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  PanelLeftClose,
  PanelLeftOpen,
  Trash2,
  Trash,
  Clock,
  Sparkles,
  SquarePen,
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { getJDHistory, deleteJDFromHistory, clearJDHistory } from "@/lib/history";
import type { JDHistoryItem } from "@/lib/types";

import { ThemeToggle } from "./ThemeToggle";
import { usePathname, useRouter } from "next/navigation";

export function HistorySidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [history, setHistory] = useState<JDHistoryItem[]>([]);
  const pathname = usePathname();
  const router = useRouter();

  const loadHistory = useCallback(() => {
    setHistory(getJDHistory());
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => loadHistory(), 0);
    const handleUpdate = () => loadHistory();
    window.addEventListener("jd_history_update", handleUpdate);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("jd_history_update", handleUpdate);
    };
  }, [loadHistory]);

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    deleteJDFromHistory(id);
    loadHistory();
  };

  const handleClearAll = () => {
    clearJDHistory();
    loadHistory();
  };

  const SENIORITY_COLORS: Record<string, string> = {
    Junior: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400",
    "Mid-level": "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-400",
    Senior: "bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-400",
    Lead: "bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-400",
    Principal: "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400",
    Director: "bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-400",
  };

  const handleNewChat = () => {
    router.push("/");
    window.dispatchEvent(new Event("jd_new_chat"));
  };

  return (
    <aside
      className={`relative flex flex-col bg-sidebar border-r border-border transition-all duration-300 ease-in-out shrink-0 ${
        collapsed ? "w-12" : "w-72"
      }`}
    >
      {/* Collapsed state — icon only */}
      {collapsed && (
        <div className="flex flex-col items-center h-full w-full">
          {/* Logo / Open Sidebar Toggle */}
          <div className="pt-5 pb-2">
            <Tooltip>
              <TooltipTrigger
                render={
                  <button
                    onClick={() => setCollapsed(false)}
                    className="group relative w-8 h-8 rounded-lg flex items-center justify-center hover:bg-muted transition-colors"
                  />
                }
              >
                <div className="w-7 h-7 rounded-lg gradient-bg flex items-center justify-center shadow-sm transition-opacity group-hover:opacity-0 absolute inset-0 m-auto">
                  <Sparkles className="h-3.5 w-3.5 text-white" />
                </div>
                <PanelLeftOpen className="h-4 w-4 text-foreground opacity-0 group-hover:opacity-100 transition-opacity absolute inset-0 m-auto" />
              </TooltipTrigger>
              <TooltipContent side="right">Open sidebar</TooltipContent>
            </Tooltip>
          </div>

          {/* New Chat Button */}
          <div className="pt-2 pb-4">
            <Tooltip>
              <TooltipTrigger
                render={
                  <button
                    onClick={handleNewChat}
                    className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors text-primary bg-primary/10 hover:bg-primary/20"
                  />
                }
              >
                <SquarePen className="h-4 w-4" />
              </TooltipTrigger>
              <TooltipContent side="right">New Chat</TooltipContent>
            </Tooltip>
          </div>

          <div className="mt-auto p-3 shrink-0 w-full flex justify-center">
            <ThemeToggle collapsed={collapsed} />
          </div>
        </div>
      )}

      {/* Expanded state */}
      {!collapsed && (
        <>
          {/* Header/Logo */}
          <div className="flex items-center justify-between px-4 pt-5 pb-2">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg gradient-bg flex items-center justify-center shadow-sm shrink-0">
                <Sparkles className="h-3.5 w-3.5 text-white" />
              </div>
              <span className="font-semibold text-sm tracking-tight truncate">
                <span className="gradient-text">AI</span> JD Generator
              </span>
            </div>
            
            <Tooltip>
              <TooltipTrigger
                render={
                  <button
                    onClick={() => setCollapsed(true)}
                    className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
                  />
                }
              >
                <PanelLeftClose className="h-4 w-4" />
              </TooltipTrigger>
              <TooltipContent side="right">Close sidebar</TooltipContent>
            </Tooltip>
          </div>

          {/* New Chat Button */}
          <div className="px-3 pt-2 pb-4">
            <Button
              onClick={handleNewChat}
              className="w-full justify-start gap-2 bg-primary/10 hover:bg-primary/20 text-primary border-0 shadow-none"
              variant="outline"
            >
              <SquarePen className="h-4 w-4" />
              New Chat
            </Button>
          </div>

          {/* Recent Header */}
          <div className="flex items-center justify-between px-4 py-2 mt-2">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Recent</span>
              {history.length > 0 && (
                <Badge variant="secondary" className="text-[10px] h-4 px-1.5 font-normal">
                  {history.length}
                </Badge>
              )}
            </div>
            {history.length > 0 && (
              <Tooltip>
                <TooltipTrigger
                  render={
                    <Button
                      id="clear-history-btn"
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                      onClick={handleClearAll}
                    />
                  }
                >
                  <Trash className="h-3.5 w-3.5" />
                </TooltipTrigger>
                <TooltipContent>Clear all recent</TooltipContent>
              </Tooltip>
            )}
          </div>

          {/* History list */}
          {history.length === 0 ? (
            <div className="flex flex-col items-center justify-center flex-1 gap-3 p-6 text-center">
              <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center opacity-60">
                <Sparkles className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground/70">No recent items</p>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                  Generated JDs will appear here.
                </p>
              </div>
            </div>
          ) : (
            <ScrollArea className="flex-1 min-h-0">
              <div className="p-2 space-y-1">
                {history.map((item, index) => {
                  const isActive = pathname === `/chat/${item.id}`;
                  return (
                    <Link
                      key={item.id}
                      href={`/chat/${item.id}`}
                      id={`history-item-${index}`}
                      className={`group flex flex-col gap-1.5 p-3 rounded-lg transition-colors duration-150 cursor-pointer border ${
                        isActive
                          ? "bg-accent border-border/50"
                          : "border-transparent hover:bg-accent/50 hover:border-border/30"
                      } animate-fade-in-up`}
                      style={{ animationDelay: `${index * 30}ms` }}
                    >
                    {/* Title row */}
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-sm font-medium text-foreground leading-tight line-clamp-1 group-hover:text-primary transition-colors">
                        {item.jobTitle}
                      </span>
                      <button
                        id={`delete-history-${index}`}
                        onClick={(e) => handleDelete(e, item.id)}
                        className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity p-0.5 rounded hover:text-destructive"
                        title="Delete"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </div>

                    {/* Badge row */}
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${
                          SENIORITY_COLORS[item.seniorityLevel] ??
                          "bg-muted text-muted-foreground"
                        }`}
                      >
                        {item.seniorityLevel}
                      </span>
                      <span className="text-[10px] text-muted-foreground truncate max-w-[80px]">
                        {item.industry}
                      </span>
                    </div>

                    {/* Preview */}
                    <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                      {item.preview}…
                    </p>

                    {/* Relative time */}
                    <div className="flex items-center gap-1 text-[10px] text-muted-foreground/70">
                      <Clock className="h-2.5 w-2.5" />
                      {formatDistanceToNow(new Date(item.createdAt), {
                        addSuffix: true,
                      })}
                    </div>
                  </Link>
                  );
                })}
              </div>
            </ScrollArea>
          )}

          {/* Theme Toggle always at bottom */}
          <div className="mt-auto p-3 shrink-0 bg-background flex justify-center">
            <ThemeToggle collapsed={collapsed} />
          </div>
        </>
      )}
    </aside>
  );
}
