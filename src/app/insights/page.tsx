// Path: auraflow-frontend/src/app/insights/page.tsx
"use client";
import { useState, useEffect } from "react";
import { PageShell } from "@/components/layout/PageShell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { get, post } from "@/lib/api";
import { CustomerIntelligenceReport as IntelligenceReport } from "@/lib/types";
import { TrendingUp, TrendingDown, Minus, Sparkles, AlertTriangle, Calendar, FileText } from "lucide-react";
import { cn } from "@/lib/utils";
import { showToast } from "@/lib/toast";

function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : "An unexpected error occurred";
}

export default function InsightsPage() {
  const [report, setReport] = useState<IntelligenceReport | null>(null);
  const [history, setHistory] = useState<{ _id: string; generatedAt: string }[]>([]);
  const [loading, setLoading] = useState(false);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch the metadata list of past reports
  async function loadHistory() {
    setHistoryLoading(true);
    try {
      const res = await get<{ success: boolean; data: { _id: string; generatedAt: string }[] }>("/insights/history");
      setHistory(res.data);
    } catch (e: unknown) {
      console.error("Failed to load report history", e);
    } finally {
      setHistoryLoading(false);
    }
  }

  // Load the latest report on mount
  useEffect(() => {
    async function init() {
      setLoading(true);
      setError(null);
      try {
        const res = await get<{ success: boolean; data: IntelligenceReport | null }>("/insights/recent");
        if (res.data) {
          setReport(res.data);
        }
      } catch (e: unknown) {
        console.error("Failed to fetch recent report", e);
      } finally {
        setLoading(false);
      }
    }
    const timeout = window.setTimeout(() => {
      void init();
      void loadHistory();
    }, 0);
    return () => window.clearTimeout(timeout);
  }, []);

  // Generate a brand new report
  async function generateReport() {
    setLoading(true);
    setError(null);
    try {
      const res = await post<{ success: boolean; data: IntelligenceReport }>("/insights/generate");
      setReport(res.data);
      await loadHistory(); // refresh the history sidebar
      showToast("Insight generated successfully", "success");
    } catch (e: unknown) {
      setError(getErrorMessage(e) || "Failed to generate report");
    } finally {
      setLoading(false);
    }
  }

  // Load a historical report by its ID (no regeneration, no Gemini call)
  async function viewReport(id: string) {
    setLoading(true);
    setError(null);
    try {
      const res = await get<{ success: boolean; data: IntelligenceReport }>(`/insights/${id}`);
      setReport(res.data);
    } catch (e: unknown) {
      setError(getErrorMessage(e) || "Failed to load report");
    } finally {
      setLoading(false);
    }
  }

  const TrendIcon = ({ trend }: { trend: string }) => {
    if (trend === "up") return <TrendingUp className="h-4 w-4 text-foreground" />;
    if (trend === "down") return <TrendingDown className="h-4 w-4 text-muted-foreground" />;
    return <Minus className="h-4 w-4 text-muted-foreground" />;
  };

  return (
    <PageShell
      title="AI Intelligence Report"
      description="Gemini-powered analysis of your customer base"
      actions={
        <Button onClick={generateReport} disabled={loading}>
          <Sparkles className="h-4 w-4 mr-2" />
          {loading ? "Analyzing..." : "Generate Report"}
        </Button>
      }
    >
      {error && <p className="text-destructive text-sm mb-4">{error}</p>}

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Main Content Pane */}
        <div className="lg:col-span-3 space-y-6">
          {loading && (
            <div className="space-y-6">
              <div className="flex flex-col items-center justify-center py-12 text-center space-y-4">
                <span className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
                <p className="text-sm font-medium text-muted-foreground animate-pulse">Generating Insight Report via Gemini AI...</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 opacity-40">
                {Array(4).fill(0).map((_, i) => (
                  <Card key={i}><CardContent className="pt-6"><Skeleton className="h-24 w-full" /></CardContent></Card>
                ))}
              </div>
            </div>
          )}

          {!loading && !report && !error && (
            <div className="flex flex-col items-center justify-center py-24 text-center border border-dashed rounded-lg bg-card text-card-foreground">
              <Sparkles className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No Insights</h3>
              <p className="text-muted-foreground text-sm max-w-sm">
                Generate your first customer intelligence report.
              </p>
            </div>
          )}

          {!loading && report && (
            <div className="space-y-6">
              {report.generatedAt && (
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>Report generated on: {new Date(report.generatedAt).toLocaleString("en-IN")}</span>
                </div>
              )}

              {report.riskAlert && (
                <Card className="border-border bg-muted/40">
                  <CardContent className="pt-4 flex gap-3">
                    <AlertTriangle className="h-5 w-5 text-foreground shrink-0 mt-0.5" />
                    <p className="text-sm text-muted-foreground">{report.riskAlert}</p>
                  </CardContent>
                </Card>
              )}

              <div>
                <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Key Insights (Executive Overview)</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {report.insights.map((insight, i) => {
                    // Correlate with recommendation from report if available, else standard CRM fallback actions
                    const recAction = report.recommendations[i % report.recommendations.length]?.action 
                      || "Launch targeted re-engagement campaign";

                    const isHighRisk = insight.title.toLowerCase().includes("risk") || 
                                       insight.title.toLowerCase().includes("inactive") || 
                                       insight.description.toLowerCase().includes("churn") ||
                                       insight.trend === "down";
                    
                    const riskLevel = isHighRisk ? "HIGH" : insight.trend === "stable" ? "MEDIUM" : "LOW";
                    const riskColor = isHighRisk ? "text-foreground bg-white/[0.06] border-white/10" :
                                      insight.trend === "stable" ? "text-muted-foreground bg-white/[0.04] border-white/10" :
                                      "text-foreground bg-white/[0.06] border-white/10";

                    return (
                      <Card key={i} className="border border-border bg-card rounded-lg overflow-hidden h-full flex flex-col justify-between hover:shadow-md transition-shadow">
                        <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                          <div className="space-y-2">
                            {/* 1. Title */}
                            <h3 className="text-base font-bold text-foreground leading-snug break-words">
                              {insight.title}
                            </h3>

                            {/* 2. Metric */}
                            <div className="text-3xl font-extrabold text-foreground tracking-tight break-words">
                              {insight.metric}
                            </div>

                            {/* 3. Risk Level */}
                            <div className="pt-1">
                              <span className={cn("inline-flex items-center px-2.5 py-1 text-xs font-bold border uppercase tracking-wider rounded-md", riskColor)}>
                                {riskLevel} Risk
                              </span>
                            </div>
                          </div>

                          {/* Divider */}
                          <div className="h-px bg-border" />

                          {/* 4. Business Impact & 5. Recommended Action */}
                          <div className="space-y-4 flex-1 flex flex-col justify-center">
                            {/* 4. Business Impact */}
                            <div className="space-y-1">
                              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground block">
                                Business Impact
                              </span>
                              <p className="text-foreground text-sm font-normal leading-relaxed break-words">
                                {insight.description}
                              </p>
                            </div>

                            {/* 5. Recommended Action */}
                            <div className="space-y-1">
                              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground block">
                                Recommended Action
                              </span>
                              <p className="text-foreground text-sm font-semibold leading-relaxed break-words">
                                {recAction}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* 6. Confidence last */}
                        <div className="px-6 py-4 bg-secondary/50 border-t border-border flex items-center justify-between text-xs text-muted-foreground shrink-0 rounded-b-lg">
                          <span className="font-medium">Gemini Engine</span>
                          <span className="flex items-center gap-1.5 font-bold text-foreground">
                            Status: <span className="text-foreground font-extrabold text-xs">AI Insight Ready</span>
                          </span>
                        </div>
                      </Card>
                    );
                  })}
                </div>
              </div>
 
              <div>
                <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Strategic Action Items</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {report.recommendations.map((rec, i) => (
                    <Card key={i} className="hover:shadow-sm border border-border/60 transition-shadow">
                      <CardContent className="pt-4 flex flex-col justify-between h-full space-y-3">
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] text-muted-foreground font-bold uppercase">Priority</span>
                            <Badge variant={rec.priority === "high" ? "destructive" : rec.priority === "medium" ? "default" : "secondary"} className="text-[9px] px-1.5 py-0.2">
                              {rec.priority}
                            </Badge>
                          </div>
                          <p className="font-bold text-sm text-foreground leading-snug">{rec.action}</p>
                        </div>
                        <p className="text-xs text-muted-foreground leading-relaxed">{rec.reason}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar History Column */}
        <div className="lg:col-span-1 space-y-4">
          <Card>
            <CardHeader className="pb-3 border-b">
              <CardTitle className="text-sm font-bold flex items-center gap-2 animate-pulse">
                <FileText className="h-4 w-4 text-primary" />
                Recent Reports
              </CardTitle>
            </CardHeader>
            <CardContent className="p-3">
              {historyLoading && (
                <div className="space-y-2 py-4">
                  <Skeleton className="h-10 w-full" />
                  <Skeleton className="h-10 w-full" />
                </div>
              )}
              {!historyLoading && history.length === 0 && (
                <p className="text-xs text-muted-foreground py-6 text-center">
                  No generated reports found.
                </p>
              )}
              {!historyLoading && history.map((item) => {
                const isCurrent = report?._id === item._id;
                const formattedTime = new Date(item.generatedAt).toLocaleString("en-IN", {
                  dateStyle: "short",
                  timeStyle: "short",
                });
                return (
                  <button
                    key={item._id}
                    onClick={() => viewReport(item._id)}
                    className={cn(
                      "w-full text-left p-2.5 rounded-lg border transition-colors mb-2 last:mb-0 block",
                      isCurrent
                        ? "bg-primary/5 border-primary/40 text-foreground font-semibold"
                        : "hover:bg-muted/50 border-transparent text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <p className="text-xs truncate font-medium">Customer base analysis</p>
                    <p className="text-[10px] text-muted-foreground/80 mt-1">{formattedTime}</p>
                  </button>
                );
              })}
            </CardContent>
          </Card>
        </div>
      </div>
    </PageShell>
  );
}