export type SeniorityLevel =
  | "Junior"
  | "Mid-level"
  | "Senior"
  | "Lead"
  | "Principal"
  | "Director";

export interface JDFormInput {
  jobTitle: string;
  companyName: string;
  seniorityLevel: SeniorityLevel;
  industry: string;
  responsibilities: [string, string, string];
}

export interface JDHistoryItem {
  id: string;
  jobTitle: string;
  companyName: string;
  seniorityLevel: SeniorityLevel;
  industry: string;
  responsibilities: [string, string, string];
  content: string;        // Full generated JD text
  preview: string;        // First 100 chars
  wordCount: number;
  createdAt: string;      // ISO timestamp
}

export const SENIORITY_LEVELS: SeniorityLevel[] = [
  "Junior",
  "Mid-level",
  "Senior",
  "Lead",
  "Principal",
  "Director",
];
