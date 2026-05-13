"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2, Sparkles } from "lucide-react";
import type { JDFormInput, SeniorityLevel } from "@/lib/types";
import { SENIORITY_LEVELS } from "@/lib/types";

interface JDFormProps {
  prefillData?: JDFormInput | null;
  onStreamStart: () => void;
  onStreamChunk: (text: string) => void;
  onStreamComplete: (text: string, input: JDFormInput) => void;
}

export function JDForm({
  prefillData,
  onStreamStart,
  onStreamChunk,
  onStreamComplete,
}: JDFormProps) {
  const [jobTitle, setJobTitle] = useState(prefillData?.jobTitle ?? "");
  const [companyName, setCompanyName] = useState(prefillData?.companyName ?? "");
  const [seniorityLevel, setSeniorityLevel] = useState<SeniorityLevel>(
    prefillData?.seniorityLevel ?? "Senior"
  );
  const [industry, setIndustry] = useState(
    prefillData?.industry ?? ""
  );
  const [resp1, setResp1] = useState(prefillData?.responsibilities[0] ?? "");
  const [resp2, setResp2] = useState(prefillData?.responsibilities[1] ?? "");
  const [resp3, setResp3] = useState(prefillData?.responsibilities[2] ?? "");
  const [isLoading, setIsLoading] = useState(false);

  const [prevPrefill, setPrevPrefill] = useState(prefillData);

  // Derive state from props (avoids cascading render warning from effects)
  if (prefillData !== prevPrefill) {
    setPrevPrefill(prefillData);
    if (prefillData) {
      setJobTitle(prefillData.jobTitle);
      setCompanyName(prefillData.companyName);
      setSeniorityLevel(prefillData.seniorityLevel);
      setIndustry(prefillData.industry);
      setResp1(prefillData.responsibilities[0]);
      setResp2(prefillData.responsibilities[1]);
      setResp3(prefillData.responsibilities[2]);
    }
  }

  useEffect(() => {
    const handleNewChat = () => {
      setJobTitle("");
      setCompanyName("");
      setSeniorityLevel("Senior");
      setIndustry("");
      setResp1("");
      setResp2("");
      setResp3("");
    };
    window.addEventListener("jd_new_chat", handleNewChat);
    return () => window.removeEventListener("jd_new_chat", handleNewChat);
  }, []);

  const handleGenerate = async () => {
    if (!jobTitle.trim() || !companyName.trim() || !industry.trim() || !resp1.trim() || !resp2.trim() || !resp3.trim()) return;

    const input: JDFormInput = {
      jobTitle: jobTitle.trim(),
      companyName: companyName.trim(),
      seniorityLevel,
      industry: industry.trim(),
      responsibilities: [resp1.trim(), resp2.trim(), resp3.trim()],
    };

    setIsLoading(true);
    onStreamStart();

    let accumulatedText = "";

    try {
      const response = await fetch("/api/generate-jd", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });

      if (!response.ok || !response.body) {
        throw new Error(`API error: ${response.status}`);
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        accumulatedText += chunk;
        onStreamChunk(accumulatedText);
      }

      onStreamComplete(accumulatedText, input);
    } catch (err) {
      if (err instanceof Error && err.name !== "AbortError") {
        console.error("Stream error:", err);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const isFormValid =
    jobTitle.trim() && companyName.trim() && industry.trim() && resp1.trim() && resp2.trim() && resp3.trim();

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-4">
        {/* Job Title */}
        <div className="space-y-2">
          <Label htmlFor="job-title" className="text-sm font-semibold">
            Job Title <span className="text-destructive">*</span>
          </Label>
          <Input
            id="job-title"
            placeholder="e.g. Senior Frontend Engineer"
            value={jobTitle}
            onChange={(e) => setJobTitle(e.target.value)}
            className="h-10 focus-visible:ring-primary"
            disabled={isLoading}
          />
        </div>

        {/* Company Name */}
        <div className="space-y-2">
          <Label htmlFor="company-name" className="text-sm font-semibold">
            Company Name <span className="text-destructive">*</span>
          </Label>
          <Input
            id="company-name"
            placeholder="e.g. Acme Corp"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            className="h-10 focus-visible:ring-primary"
            disabled={isLoading}
          />
        </div>
      </div>

      {/* Seniority + Industry row */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="seniority-select" className="text-sm font-semibold">
            Seniority <span className="text-destructive">*</span>
          </Label>
          <Select
            value={seniorityLevel}
            onValueChange={(v) => setSeniorityLevel(v as SeniorityLevel)}
            disabled={isLoading}
          >
            <SelectTrigger id="seniority-select" className="w-full h-10">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {SENIORITY_LEVELS.map((level) => (
                <SelectItem key={level} value={level}>
                  {level}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="industry-input" className="text-sm font-semibold">
            Industry <span className="text-destructive">*</span>
          </Label>
          <Input
            id="industry-input"
            placeholder="e.g. HealthTech, B2B SaaS"
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            className="h-10 focus-visible:ring-primary"
            disabled={isLoading}
          />
        </div>
      </div>

      {/* Key Responsibilities */}
      <div className="space-y-3">
        <div>
          <Label className="text-sm font-semibold">
            Key Responsibilities <span className="text-destructive">*</span>
          </Label>
          <p className="text-xs text-muted-foreground mt-0.5">
            Provide 3 core responsibilities — AI will expand them into a full JD.
          </p>
        </div>
        {[
          { val: resp1, set: setResp1, id: "resp-1", placeholder: "e.g. Lead architecture of the frontend codebase" },
          { val: resp2, set: setResp2, id: "resp-2", placeholder: "e.g. Mentor junior engineers and conduct code reviews" },
          { val: resp3, set: setResp3, id: "resp-3", placeholder: "e.g. Collaborate with product and design teams on new features" },
        ].map(({ val, set, id, placeholder }) => (
          <Textarea
            key={id}
            id={id}
            placeholder={placeholder}
            value={val}
            onChange={(e) => set(e.target.value)}
            rows={2}
            className="resize-none focus-visible:ring-primary text-sm"
            disabled={isLoading}
          />
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex pt-1">
        <Button
          id="generate-jd-btn"
          onClick={handleGenerate}
          disabled={!isFormValid || isLoading}
          className="w-full h-11 gradient-bg text-white font-semibold shadow-md hover:opacity-90 transition-all duration-200 disabled:opacity-50"
        >
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              <span className="shimmer-text">Generating JD…</span>
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4 mr-2" />
              Generate JD
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
