import { streamText } from "ai";
import { groq } from "@ai-sdk/groq";
import { buildJDPrompt } from "@/lib/prompts";
import type { JDFormInput } from "@/lib/types";

export const maxDuration = 60;

export async function POST(req: Request) {
  const body: JDFormInput = await req.json();

  const { system, user } = buildJDPrompt(body);

  const result = streamText({
    model: groq("llama-3.3-70b-versatile"),
    system,
    prompt: user,
    temperature: 0.7,
    maxOutputTokens: 2000,
  });

  return result.toTextStreamResponse();
}
