// Path: src/components/dashboard/RecentActivity.tsx
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Megaphone } from "lucide-react";
import { cn, timeAgo, statusColor } from "@/lib/utils";
import type { Campaign } from "@/lib/types";

interface RecentActivityProps {
  campaigns: Campaign[];
  isLoading?: boolean;
}

const CHANNEL_EMOJI: Record<string, string> = {
  EMAIL: "✉️",
  SMS: "💬",
  WHATSAPP: "📱",
  PUSH: "🔔",
};

export function RecentActivity({ campaigns, isLoading = false }: RecentActivityProps) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-semibold text-foreground">
          Recent Campaigns
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-1">
        {isLoading &&
          Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex items-center gap-3 rounded-lg p-2 animate-pulse">
              <div className="h-8 w-8 shrink-0 rounded-full bg-muted" />
              <div className="flex-1 space-y-1.5">
                <div className="h-3.5 w-3/4 rounded bg-muted" />
                <div className="h-3 w-1/2 rounded bg-muted" />
              </div>
              <div className="h-5 w-16 rounded-full bg-muted" />
            </div>
          ))}

        {!isLoading && campaigns.length === 0 && (
          <div className="flex flex-col items-center gap-2 py-10 text-center">
            <Megaphone className="h-10 w-10 text-muted-foreground/30" />
            <p className="text-sm font-medium text-foreground">No campaigns yet</p>
            <p className="text-xs text-muted-foreground">
              Head to Campaign Studio to launch your first campaign.
            </p>
          </div>
        )}

        {!isLoading &&
          campaigns.slice(0, 8).map((c) => (
            <div
              key={c._id}
              className="flex items-center gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-muted/50"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm">
                {CHANNEL_EMOJI[c.channel] ?? "📣"}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-foreground">
                  {c.campaignName}
                </p>
                <p className="text-xs text-muted-foreground">
                  {c.audienceSize.toLocaleString()} recipients · {timeAgo(c.createdAt)}
                </p>
              </div>
              <Badge
                className={cn(
                  "shrink-0 border-0 text-xs font-medium",
                  statusColor(c.status)
                )}
              >
                {c.status}
              </Badge>
            </div>
          ))}
      </CardContent>
    </Card>
  );
}