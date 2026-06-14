// Path: auraflow-frontend/src/components/audience/SegmentCard.tsx
// Purpose: Displays the finalized AI segment details: match counts, natural language query reference,
//          sample customers in the segment, and a direct CTA to launch a campaign.
//          This represents a high-fidelity FDE dashboard card.

"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Users, Sparkles, ChevronRight, Target, HelpCircle } from "lucide-react";
import { cn, formatCurrency } from "@/lib/utils";
import type { AudienceResult } from "@/lib/types";

const TIER_COLORS: Record<string, string> = {
  Platinum: "bg-platinum-badge text-platinum-text border-platinum-border",
  Gold: "bg-gold-badge text-gold-text border-gold-border",
  Silver: "bg-silver-badge text-silver-text border-silver-border",
  Bronze: "bg-bronze-badge text-bronze-text border-bronze-border",
};

interface SegmentCardProps {
  query: string;
  result: AudienceResult;
  onLaunchCampaign?: () => void;
  className?: string;
}

export function SegmentCard({ query, result, onLaunchCampaign, className }: SegmentCardProps) {
  const { audienceSize, sampleCustomers } = result;

  return (
    <div className={cn("space-y-6", className)}>
      {/* Main Segment Card */}
      <Card className="border-primary/20 bg-gradient-to-br from-card via-card to-primary/5 shadow-md hover:shadow-lg transition-shadow duration-300">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="rounded-lg bg-primary/10 p-2">
                <Target className="h-5 w-5 text-primary animate-pulse" />
              </div>
              <div>
                <CardTitle className="text-base font-bold text-foreground">AI-Generated Cohort</CardTitle>
                <CardDescription className="text-xs text-muted-foreground">Successfully segmented via Gemini</CardDescription>
              </div>
            </div>
            <Badge variant="outline" className="border-primary/30 text-primary bg-primary/5 flex items-center gap-1">
              <Sparkles className="h-3 w-3" /> Ready
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Natural Language Prompt representation */}
          <div className="rounded-lg border border-primary/10 bg-primary/5 p-4 dark:bg-primary/10/20">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary/70 block mb-1">Target Definition</span>
            <p className="text-sm font-medium text-foreground italic leading-relaxed">
              "{query}"
            </p>
          </div>

          {/* Size Metric & Launch CTA */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 rounded-lg bg-muted/40 border border-border/50">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-primary/10 p-3.5">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-3xl font-extrabold tracking-tight tabular-nums text-foreground">
                  {audienceSize.toLocaleString()}
                </p>
                <p className="text-xs text-muted-foreground font-medium">Matching customers in segment</p>
              </div>
            </div>

            {onLaunchCampaign && (
              <Button
                onClick={onLaunchCampaign}
                disabled={audienceSize === 0}
                className="gap-2 shrink-0 self-stretch sm:self-center font-semibold group"
                size="lg"
              >
                Launch Campaign
                <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            )}
          </div>

          {audienceSize === 0 && (
            <div className="flex items-center gap-2 text-sm text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/20 p-3 rounded-lg border border-amber-200/40">
              <HelpCircle className="h-4 w-4 shrink-0" />
              <span>No customers matched this query. Try adjusting your description to broaden search criteria.</span>
            </div>
          )}

          {/* Sample Customers List */}
          {sampleCustomers && sampleCustomers.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Sample Customers in Segment</h4>
                <span className="text-[10px] text-muted-foreground/80 font-medium">Showing up to {sampleCustomers.length} profiles</span>
              </div>
              
              <div className="grid gap-2">
                {sampleCustomers.map((c, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between rounded-lg border border-border/40 bg-muted/20 px-3.5 py-3 hover:bg-muted/40 transition-colors duration-150"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                        {c.name.charAt(0).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-foreground truncate">{c.name}</p>
                        <p className="text-xs text-muted-foreground truncate">{c.email}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3 shrink-0">
                      <Badge variant="outline" className={cn("text-[10px] font-semibold px-2 py-0.5", TIER_COLORS[c.loyaltyTier] ?? TIER_COLORS["Bronze"])}>
                        {c.loyaltyTier}
                      </Badge>
                      <span className="font-mono text-xs font-semibold tabular-nums text-foreground">
                        {formatCurrency(c.totalSpend)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
