// Path: src/components/dashboard/CampaignHealthBar.tsx
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Campaign } from "@/lib/types";

interface CampaignHealthBarProps {
  campaigns: Campaign[];
  isLoading?: boolean;
}

interface Segment {
  label: string;
  count: number;
  barColor: string;
  dotColor: string;
}

function cn(...classes: (string | false | undefined | null)[]) {
  return classes.filter(Boolean).join(" ");
}

export function CampaignHealthBar({ campaigns, isLoading = false }: CampaignHealthBarProps) {
  const total = campaigns.length;

  const segments: Segment[] = [
    {
      label: "Active",
      count: campaigns.filter((c) => c.status === "ACTIVE").length,
      barColor: "bg-accent",
      dotColor: "bg-accent",
    },
    {
      label: "Completed",
      count: campaigns.filter((c) => c.status === "COMPLETED").length,
      barColor: "bg-emerald-600",
      dotColor: "bg-emerald-600",
    },
    {
      label: "Failed",
      count: campaigns.filter((c) => c.status === "FAILED").length,
      barColor: "bg-red-600",
      dotColor: "bg-red-600",
    },
  ];

  if (isLoading) {
    return (
      <Card>
        <CardContent className="p-5 animate-pulse space-y-3">
          <div className="h-4 w-36 rounded bg-muted" />
          <div className="h-3 w-full rounded-full bg-muted" />
          <div className="flex gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-3 w-20 rounded bg-muted" />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-semibold text-foreground">
            Campaign Health
          </CardTitle>
          <span className="text-xs text-muted-foreground">
            {total} total campaign{total !== 1 ? "s" : ""}
          </span>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {total === 0 ? (
          <div className="h-2.5 w-full rounded-full bg-muted" />
        ) : (
          <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-muted">
            {segments.map((seg) =>
              seg.count > 0 ? (
                <div
                  key={seg.label}
                  className={cn(seg.barColor, "transition-all duration-500")}
                  style={{ width: `${(seg.count / total) * 100}%` }}
                  title={`${seg.label}: ${seg.count}`}
                />
              ) : null
            )}
          </div>
        )}
        <div className="flex flex-wrap gap-3">
          {segments.map((seg) => (
            <div key={seg.label} className="flex items-center gap-1.5">
              <div className={cn("h-2 w-2 rounded-full", seg.dotColor)} />
              <span className="text-xs text-muted-foreground">
                {seg.label}{" "}
                <span className="font-semibold text-foreground">({seg.count})</span>
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}