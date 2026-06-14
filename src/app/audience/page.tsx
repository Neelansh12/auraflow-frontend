// Path: src/app/audience/page.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PageShell } from "@/components/layout/PageShell";
import { NaturalLanguageInput } from "@/components/audience/NaturalLanguageInput";
import { AiReasoningPanel } from "@/components/audience/AiReasoningPanel";
import { SegmentCard } from "@/components/audience/SegmentCard";
import { AlertCircle } from "lucide-react";
import { post } from "@/lib/api";
import type { AudienceResult } from "@/lib/types";
import { showToast } from "@/lib/toast";

const SAMPLE_QUERIES = [
  "Bring back premium skincare customers who haven't purchased in 60 days",
  "Find Gold and Platinum tier customers in Mumbai and Delhi",
  "Target customers who spent over ₹10,000 but haven't ordered in 30 days",
  "Identify new customers with less than 3 orders who prefer haircare",
  "Find female customers aged 25–35 with high loyalty scores",
];

export default function AudiencePage() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AudienceResult | null>(null);
  const [error, setError] = useState("");

  async function buildAudience() {
    const trimmed = query.trim();
    if (!trimmed) return;
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const res = await post<{ success: boolean; data: AudienceResult }>("/audience/build", { query: trimmed });
      setResult(res.data);
      showToast("Audience generated successfully", "success");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to build audience. Try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      buildAudience();
    }
  }

  function launchCampaign() {
    if (!result) return;
    sessionStorage.setItem(
      "pendingAudience",
      JSON.stringify({
        query,
        audienceSize: result.audienceSize,
        filter: result.filter,
        reasoning: result.reasoning ?? result.naturalLanguageExplanation,
      })
    );
    router.push("/campaigns");
  }

  return (
    <PageShell title="Audience Builder" description="Describe your target audience in plain English — Gemini builds the segment">
      <div className="max-w-3xl space-y-6">
        <div className="space-y-2">
          <NaturalLanguageInput value={query} loading={loading} onChange={setQuery} onSubmit={buildAudience} />
        </div>

        {!result && !loading && (
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Try a sample query</p>
            <div className="flex flex-wrap gap-2">
              {SAMPLE_QUERIES.map((q) => (
                <button key={q} onClick={() => setQuery(q)} className="rounded-full border border-border bg-muted/40 px-3 py-1.5 text-xs text-foreground transition-colors hover:border-primary/40 hover:bg-muted">
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        {error && (
          <div className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4 dark:border-red-900/40 dark:bg-red-950/20">
            <AlertCircle className="h-4 w-4 shrink-0 text-red-500 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-red-700 dark:text-red-400">Audience Build Failed</p>
              <p className="mt-0.5 text-sm text-red-600 dark:text-red-300">{error}</p>
            </div>
          </div>
        )}

        {loading && (
          <div className="flex flex-col items-center justify-center py-12 text-center space-y-4">
            <span className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
            <p className="text-sm font-medium text-muted-foreground animate-pulse">Generating Audience cohort via Gemini AI...</p>
          </div>
        )}

        {result && !loading && (
          <div className="space-y-6">
            <SegmentCard query={query} result={result} onLaunchCampaign={launchCampaign} />
            <AiReasoningPanel explanation={result.naturalLanguageExplanation ?? result.reasoning} mongoFilter={result.filter} />
          </div>
        )}
      </div>
    </PageShell>
  );
}