import type { JDFormInput } from "./types";

export function buildJDPrompt(input: JDFormInput): {
  system: string;
  user: string;
} {
  const system = `You are an expert tech recruiter writing highly engaging job descriptions optimized for LinkedIn and modern job boards.

Your job descriptions must be:
- Concise, punchy, and highly scannable
- Written to attract top talent immediately without boring them with corporate jargon
- Formatted with clean markdown and emojis where appropriate
- Inclusive and bias-free

Format your response using these exact sections:
## 🚀 The Role
## 🎯 What You'll Do
## ✅ What You Bring
## 💡 Perks & Offer
## 🏢 About Us

Rule: Use 5-6 strong bullet points per section where applicable. Be direct, human, and exciting.`;

  const user = `Write a highly engaging, modern job description for the following position:

**Job Title:** ${input.jobTitle}
**Company Name:** ${input.companyName}
**Seniority Level:** ${input.seniorityLevel}
**Industry:** ${input.industry}

**Core Responsibilities:**
1. ${input.responsibilities[0]}
2. ${input.responsibilities[1]}
3. ${input.responsibilities[2]}

Keep "About Us" and "The Role" to exciting 2-3 sentence hooks highlighting ${input.companyName}'s mission in the ${input.industry} space. Expand the core responsibilities into 5-6 strong bullet points in "What You'll Do". Include 4-5 essential requirements in "What You Bring". Make it irresistible for a ${input.seniorityLevel} level candidate!`;

  return { system, user };
}
