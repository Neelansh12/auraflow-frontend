// Path: auraflow-frontend/src/app/campaigns/[campaignId]/page.tsx
// Purpose: Campaign detail page rendering objective, status, funnel charts, top segments,
//          dynamic AI performance summary, and live event timelines.

"use client";

import { useParams, useRouter } from "next/navigation";
import useSWR from "swr";
import { get } from "@/lib/api";
import { PageShell } from "@/components/layout/PageShell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FunnelChart } from "@/components/analytics/FunnelChart";
import { MetricCard } from "@/components/analytics/MetricCard";
import {
  Sparkles, Users, Mail, MessageSquare, MessageCircle,
  Bell, Clock, Target, ChevronLeft, Activity,
  TrendingUp, Megaphone
} from "lucide-react";
import { cn, statusColor } from "@/lib/utils";
import type { ApiResponse, Campaign } from "@/lib/types";

interface TimelineEvent {
  communicationId: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  eventType: string;
  timestamp: string;
}

interface CommunicationRecord {
  _id: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  loyaltyTier: string;
  status: string;
  updatedAt: string;
}

interface SegmentPerformance {
  tier: string;
  sentCount: number;
  openRate: number;
  clickRate: number;
  deliveredRate: number;
}

interface CampaignDetailData {
  campaign: Campaign;
  analytics: {
    campaignId: string;
    campaignName: string;
    audienceSize: number;
    channel: string;
    status: string;
    stats: Record<string, number>;
    deliveryRate: number;
    openRate: number;
    clickRate: number;
    failureRate: number;
    conversionRate: number;
  };
  timeline: TimelineEvent[];
  communications: CommunicationRecord[];
  topSegments: SegmentPerformance[];
  aiSummary: string;
}

const CHANNEL_ICONS: Record<string, React.ElementType> = {
  EMAIL: Mail,
  SMS: MessageSquare,
  WHATSAPP: MessageCircle,
  PUSH: Bell,
};

const TIER_COLORS: Record<string, string> = {
  Platinum: "bg-platinum-badge text-platinum-text border-platinum-border",
  Gold: "bg-gold-badge text-gold-text border-gold-border",
  Silver: "bg-silver-badge text-silver-text border-silver-border",
  Bronze: "bg-bronze-badge text-bronze-text border-bronze-border",
};

export default function CampaignDetailPage() {
  const params = useParams();
  const router = useRouter();
  const campaignId = params?.campaignId as string;

  // Poll stats every 3 seconds while active to render webhook simulation transitions
  const { data, error, isLoading } = useSWR<ApiResponse<CampaignDetailData>>(
    campaignId ? `/campaigns/${campaignId}` : null,
    get,
    { refreshInterval: 3000 }
  );

  if (isLoading) {
    return (
      <PageShell title="Campaign Studio" description="Loading campaign details...">
        <div className="space-y-6 animate-pulse">
          <div className="h-48 rounded-xl bg-muted" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="h-96 rounded-xl bg-muted md:col-span-2" />
            <div className="h-96 rounded-xl bg-muted" />
          </div>
        </div>
      </PageShell>
    );
  }

  if (error || !data?.data) {
    return (
      <PageShell title="Error" description="Failed to load campaign details">
        <div className="space-y-4">
          <p className="text-sm text-destructive font-medium">
            {error instanceof Error ? error.message : "Campaign details not found."}
          </p>
          <Button onClick={() => router.push("/campaigns")} variant="outline" className="gap-2">
            <ChevronLeft className="h-4 w-4" /> Back to Campaigns
          </Button>
        </div>
      </PageShell>
    );
  }

  const { campaign, analytics, timeline, communications, topSegments, aiSummary } = data.data;
  const ChannelIcon = CHANNEL_ICONS[campaign.channel] ?? Megaphone;

  // Prepare funnel data matching FunnelChart stages
  const funnelData = [
    {
      name: "Sent",
      value:
        analytics.stats.SENT +
        analytics.stats.DELIVERED +
        analytics.stats.OPENED +
        analytics.stats.READ +
        analytics.stats.CLICKED +
        analytics.stats.PURCHASED,
    },
    {
      name: "Delivered",
      value:
        analytics.stats.DELIVERED +
        analytics.stats.OPENED +
        analytics.stats.READ +
        analytics.stats.CLICKED +
        analytics.stats.PURCHASED,
    },
    {
      name: "Opened",
      value: analytics.stats.OPENED + analytics.stats.READ + analytics.stats.CLICKED + analytics.stats.PURCHASED,
    },
    {
      name: "Clicked",
      value: analytics.stats.CLICKED + analytics.stats.PURCHASED,
    },
    {
      name: "Failed",
      value: analytics.stats.FAILED,
    },
  ];

  return (
    <PageShell title={campaign.campaignName} description={`Objective: ${campaign.objective}`}>
      <div className="space-y-6">
        {/* Back Navigation & Stats Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Button onClick={() => router.push("/campaigns")} variant="outline" className="gap-2">
            <ChevronLeft className="h-4 w-4" /> Back to Campaigns
          </Button>
          <div className="flex items-center gap-2">
            <Badge className={cn("border-0 text-xs font-semibold px-2.5 py-1", statusColor(campaign.status))}>
              {campaign.status}
            </Badge>
            <Badge variant="outline" className="flex items-center gap-1.5 text-xs">
              <ChannelIcon className="h-3.5 w-3.5" /> {campaign.channel}
            </Badge>
          </div>
        </div>

        {/* AI Performance Summary Card */}
        <Card className="border-primary/20 bg-primary/5 dark:bg-primary/10">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-bold text-primary flex items-center gap-2">
              <Sparkles className="h-4 w-4 animate-pulse" />
              AI Campaign Performance Summary (Gemini 2.5 Flash)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-relaxed text-foreground font-medium">
              {aiSummary}
            </p>
          </CardContent>
        </Card>

        {/* Campaign Metrics Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard label="Delivery Rate" value={analytics.deliveryRate} color="text-foreground" />
          <MetricCard label="Open Rate" value={analytics.openRate} color="text-[#E8C4A2]" />
          <MetricCard label="Click Rate" value={analytics.clickRate} color="text-accent" />
          <MetricCard label="Failure Rate" value={analytics.failureRate} color="text-destructive" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Side: Funnel Stages & Tier Performance */}
          <div className="lg:col-span-2 space-y-6">
            <FunnelChart data={funnelData} title="Delivery Funnel Stages" />

            {/* Top Performing Segments */}
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-primary" />
                  <CardTitle className="text-base font-bold">Segment Engagement by Loyalty Tier</CardTitle>
                </div>
                <CardDescription className="text-xs text-muted-foreground">
                  Performance metrics across customer tiers targeting this campaign
                </CardDescription>
              </CardHeader>
              <CardContent>
                {topSegments.length === 0 ? (
                  <p className="text-sm text-muted-foreground text-center py-6">No segment performance data available.</p>
                ) : (
                  <div className="space-y-4">
                    {topSegments.map((seg) => (
                      <div key={seg.tier} className="space-y-2 p-3 rounded-lg border border-border/40 bg-muted/10">
                        <div className="flex items-center justify-between">
                          <Badge variant="outline" className={cn("text-xs font-semibold px-2 py-0.5", TIER_COLORS[seg.tier] ?? TIER_COLORS["Bronze"])}>
                            {seg.tier}
                          </Badge>
                          <span className="text-xs text-muted-foreground font-medium">{seg.sentCount} matching customers</span>
                        </div>
                        <div className="grid grid-cols-3 gap-2 text-center pt-1">
                          <div className="bg-background rounded p-1.5 border border-border/20">
                            <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider block">Delivered</span>
                            <span className="text-sm font-semibold tabular-nums text-foreground">{seg.deliveredRate}%</span>
                          </div>
                          <div className="bg-background rounded p-1.5 border border-border/20">
                            <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider block">Open Rate</span>
                            <span className="text-sm font-semibold tabular-nums text-foreground">{seg.openRate}%</span>
                          </div>
                          <div className="bg-background rounded p-1.5 border border-border/20">
                            <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider block">Click Rate</span>
                            <span className="text-sm font-semibold tabular-nums text-foreground">{seg.clickRate}%</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right Side: Timeline Event & Recipient Status List */}
          <div className="space-y-6">
            {/* Live Event Timeline */}
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <Activity className="h-4 w-4 text-primary" />
                  <CardTitle className="text-base font-bold">Live Event Timeline</CardTitle>
                </div>
                <CardDescription className="text-xs text-muted-foreground">
                  Simulated webhook events streamed in real-time
                </CardDescription>
              </CardHeader>
              <CardContent>
                {timeline.length === 0 ? (
                  <p className="text-sm text-muted-foreground text-center py-12">Waiting for delivery simulation events...</p>
                ) : (
                  <div className="relative border-l border-primary/20 pl-4 space-y-5">
                    {timeline.slice(0, 8).map((evt, idx) => (
                      <div key={idx} className="relative group">
                        {/* Bullet point indicator */}
                        <div className={cn(
                          "absolute -left-[21px] top-1 h-3.5 w-3.5 rounded-full border border-background flex items-center justify-center shadow-sm",
                          evt.eventType === "FAILED" ? "bg-red-600" :
                          evt.eventType === "PURCHASED" ? "bg-emerald-600" :
                          evt.eventType === "CLICKED" ? "bg-accent" :
                          evt.eventType === "OPENED" ? "bg-[#B26E54]" : "bg-primary"
                        )} />
                        
                        <div className="space-y-0.5">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-foreground uppercase tracking-wider">{evt.eventType}</span>
                            <span className="text-[10px] text-muted-foreground font-mono">
                              {new Date(evt.timestamp).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
                            </span>
                          </div>
                          <p className="text-xs font-medium text-muted-foreground truncate">{evt.customerName}</p>
                          <p className="text-[10px] text-muted-foreground/70 truncate">{evt.customerEmail}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Recipient Status List */}
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-primary" />
                  <CardTitle className="text-base font-bold">Recipient Status List</CardTitle>
                </div>
                <CardDescription className="text-xs text-muted-foreground">
                  Recent communication status updates
                </CardDescription>
              </CardHeader>
              <CardContent className="px-0">
                {communications.length === 0 ? (
                  <p className="text-sm text-muted-foreground text-center py-6 px-4">No communications logged yet.</p>
                ) : (
                  <div className="divide-y divide-border/50 max-h-[300px] overflow-y-auto px-4">
                    {communications.slice(0, 10).map((comm) => (
                      <div key={comm._id} className="flex items-center justify-between py-2.5">
                        <div className="min-w-0 pr-2">
                          <p className="text-xs font-semibold text-foreground truncate">{comm.customerName}</p>
                          <span className={cn("text-[9px] px-1.5 py-0.5 rounded font-bold mr-1.5 border", TIER_COLORS[comm.loyaltyTier] ?? TIER_COLORS["Bronze"])}>
                            {comm.loyaltyTier}
                          </span>
                          <span className="text-[10px] text-muted-foreground truncate">{comm.customerEmail}</span>
                        </div>
                        <span className={cn(
                          "text-[9px] px-2 py-0.5 rounded-full font-bold uppercase shrink-0 text-center tracking-wider",
                          comm.status === "FAILED" ? "bg-red-50 text-red-700 dark:bg-red-950/20 dark:text-red-400 border border-red-200" :
                          comm.status === "PURCHASED" ? "bg-emerald-50 text-emerald-800 dark:bg-emerald-950/20 dark:text-emerald-400 border border-emerald-200" :
                          comm.status === "CLICKED" ? "bg-accent/10 text-accent border border-accent/20" :
                          comm.status === "OPENED" ? "bg-[#FDF2EC] text-[#B26E54] border border-[#F8DCCF]" :
                          comm.status === "DELIVERED" ? "bg-emerald-50/50 text-emerald-700 border border-emerald-100" :
                          "bg-secondary text-muted-foreground border border-border"
                        )}>
                          {comm.status}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
