// Path: auraflow-frontend/src/app/dashboard/page.tsx
// Purpose: Dashboard route — displays KPIs and campaigns summary

"use client";

import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { useCustomerStats } from "@/hooks/useCustomers";
import { useCampaigns } from "@/hooks/useCampaigns";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency, formatNumber, statusColor, cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Users, Megaphone, IndianRupee, Percent, Sparkles, ChevronRight } from "lucide-react";

export default function DashboardPage() {
  const { stats, isLoading: statsLoading } = useCustomerStats();
  const { campaigns, isLoading: campaignsLoading } = useCampaigns();

  const loading = statsLoading || campaignsLoading;
  const totalCustomers = stats?.totalCustomers ?? 0;
  const totalRevenue = stats?.totalRevenue ?? 0;
  const totalCampaigns = campaigns.length;
  const activeCampaigns = campaigns.filter((campaign) => campaign.status === "ACTIVE").length;
  const campaignsWithEngagement = campaigns.filter((campaign) => campaign.metrics);
  const avgEngagementRate =
    campaignsWithEngagement.length > 0
      ? campaignsWithEngagement.reduce((sum, campaign) => sum + (campaign.metrics?.clickRate ?? 0), 0) /
        campaignsWithEngagement.length
      : 0;

  const cards =
    !loading
      ? [
        {
          title: "Total Customers",
          value: formatNumber(totalCustomers),
          desc: "Registered audience base",
          icon: Users,
          color: "text-accent bg-accent/10 border-accent/20 dark:bg-accent/15 dark:text-accent",
        },
        {
          title: "Total Campaigns",
          value: totalCampaigns.toString(),
          desc: `${activeCampaigns} active currently`,
          icon: Megaphone,
          color: "text-[#E8C4A2] bg-[#E8C4A2]/10 border-[#E8C4A2]/20 dark:bg-[#E8C4A2]/15 dark:text-[#E8C4A2]",
        },
        {
          title: "Total Revenue",
          value: formatCurrency(totalRevenue),
          desc: "Lifetime customer spend",
          icon: IndianRupee,
          color: "text-accent bg-accent/10 border-accent/20 dark:bg-accent/15 dark:text-accent",
        },
        {
          title: "Engagement Rate",
          value: `${avgEngagementRate.toFixed(1)}%`,
          desc: "Average message conversion",
          icon: Percent,
          color: "text-[#E8C4A2] bg-[#E8C4A2]/10 border-[#E8C4A2]/20 dark:bg-[#E8C4A2]/15 dark:text-[#E8C4A2]",
        },
      ]
      : [];

  return (
    <PageShell title="Dashboard" description="Your customer engagement overview">
      <div className="space-y-6">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 animate-pulse">
            {Array(4)
              .fill(0)
              .map((_, i) => (
                <Card key={i} className="h-28 bg-muted" />
              ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {cards.map((c) => {
              const Icon = c.icon;
              return (
                <Card key={c.title} className="transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 border border-border/80">
                  <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                    <CardTitle className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
                      {c.title}
                    </CardTitle>
                    <div className={cn("p-2 rounded-lg border", c.color)}>
                      <Icon className="h-4 w-4" />
                    </div>
                  </CardHeader>
                  <CardContent className="pt-2">
                    <div className="text-3xl font-extrabold tracking-tight text-foreground">{c.value}</div>
                    <p className="text-xs text-muted-foreground mt-1.5 font-medium">{c.desc}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2 border border-border/80">
            <CardHeader>
              <CardTitle className="text-base font-bold">Recent Campaigns</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {loading ? (
                Array(3)
                  .fill(0)
                  .map((_, i) => <div key={i} className="h-16 bg-muted animate-pulse rounded-lg" />)
              ) : campaigns.length === 0 ? (
                <p className="text-sm text-muted-foreground py-4 text-center font-medium">Create your first AI-powered campaign.</p>
              ) : (
                campaigns.slice(0, 5).map((c) => (
                  <Link
                    href={`/campaigns/${c._id}`}
                    key={c._id}
                    className="flex items-center justify-between p-3.5 bg-muted/20 hover:bg-muted/50 border border-border/40 hover:border-primary/20 rounded-xl transition-all"
                  >
                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-foreground hover:text-primary transition-colors">{c.campaignName}</p>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground font-medium">
                        <span>{c.channel}</span>
                        <span>•</span>
                        <span>{c.audienceSize.toLocaleString()} matched</span>
                        {c.metrics && (
                          <>
                            <span>•</span>
                            <span className={cn("px-1.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider", c.metrics.healthColor)}>
                              {c.metrics.health}
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                    <Badge variant="outline" className={cn("text-xs font-semibold px-2 py-0.5", statusColor(c.status))}>{c.status}</Badge>
                  </Link>
                ))
              )}
            </CardContent>
          </Card>

          <Card className="border border-border/80">
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-bold">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              <Link
                href="/audience"
                className="flex items-center justify-between p-3.5 text-sm bg-primary/5 text-primary hover:bg-primary/10 rounded-xl border border-primary/10 transition-all font-semibold group cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <Sparkles className="h-4.5 w-4.5 text-primary animate-pulse" />
                  <span>Build AI Segment</span>
                </div>
                <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/campaigns"
                className="flex items-center justify-between p-3.5 text-sm bg-card hover:bg-muted/30 text-foreground rounded-xl border border-border/80 transition-all font-semibold group cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <Megaphone className="h-4.5 w-4.5 text-muted-foreground" />
                  <span>New Campaign Studio</span>
                </div>
                <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 text-muted-foreground" />
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </PageShell>
  );
}
