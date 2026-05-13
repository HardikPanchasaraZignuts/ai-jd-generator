import type { JDHistoryItem } from "./types";

const HISTORY_KEY = "jd_generator_history";
const MAX_HISTORY = 50;

export function getJDHistory(): JDHistoryItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as JDHistoryItem[];
  } catch {
    return [];
  }
}

export function saveJDToHistory(item: JDHistoryItem): void {
  if (typeof window === "undefined") return;
  try {
    const existing = getJDHistory();
    const updated = [item, ...existing].slice(0, MAX_HISTORY);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event("jd_history_update"));
  } catch {
    // localStorage might be full — silently ignore
  }
}

export function deleteJDFromHistory(id: string): void {
  if (typeof window === "undefined") return;
  try {
    const existing = getJDHistory();
    const updated = existing.filter((item) => item.id !== id);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event("jd_history_update"));
  } catch {
    // ignore
  }
}

export function clearJDHistory(): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(HISTORY_KEY);
    window.dispatchEvent(new Event("jd_history_update"));
  } catch {
    // ignore
  }
}

export function getJDById(id: string): JDHistoryItem | null {
  const history = getJDHistory();
  return history.find((item) => item.id === id) ?? null;
}

export function buildHistoryItem(
  input: import("./types").JDFormInput,
  content: string
): JDHistoryItem {
  const wordCount = content.trim().split(/\s+/).length;
  const preview = content.replace(/[#*`>\-]/g, "").trim().slice(0, 100);
  return {
    id: crypto.randomUUID(),
    jobTitle: input.jobTitle,
    companyName: input.companyName,
    seniorityLevel: input.seniorityLevel,
    industry: input.industry,
    responsibilities: input.responsibilities,
    content,
    preview,
    wordCount,
    createdAt: new Date().toISOString(),
  };
}
