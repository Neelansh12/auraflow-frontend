"use client";
import { useState, useEffect } from "react";
import { PageShell } from "@/components/layout/PageShell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useCampaigns } from "@/hooks/useCampaigns";
import { useAnalytics } from "@/hooks/useAnalytics";
import { Skeleton } from "@/components/ui/skeleton";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, Cell
} from "recharts";
import { FunnelChart } from "@/components/analytics/FunnelChart";
import { MetricCard } from "@/components/analytics/MetricCard";
import { CampaignSelector } from "@/components/analytics/CampaignSelector";

const COLORS = [
  "#8a3dabff",   // SENT/DELIVERY — Primary Color
  "#4B5563",   // DELIVERED  — Secondary Text
  "#D4AF37",   // OPENED     — Luxury Gold
  "#E8C4A2",   // CLICKED    — Champagne Peach
  "#10B981",   // PURCHASED  — Success (Green)
];

export default function AnalyticsPage() {
  const { campaigns } = useCampaigns();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const { analytics, isLoading } = useAnalytics(selectedId);
  const [lastUpdated, setLastUpdated] = useState<string>("");

  useEffect(() => {
    if (analytics) {
      setLastUpdated(new Date().toLocaleTimeString());
    } else {
      setLastUpdated("");
    }
  }, [analytics]);

  const funnelData = analytics
    ? [
        { name: "Sent", value: analytics.stats.SENT + analytics.stats.DELIVERED + analytics.stats.OPENED + analytics.stats.CLICKED + analytics.stats.PURCHASED },
        { name: "Delivered", value: analytics.stats.DELIVERED + analytics.stats.OPENED + analytics.stats.CLICKED + analytics.stats.PURCHASED },
        { name: "Opened", value: analytics.stats.OPENED + analytics.stats.CLICKED + analytics.stats.PURCHASED },
        { name: "Clicked", value: analytics.stats.CLICKED + analytics.stats.PURCHASED },
        { name: "Purchased", value: analytics.stats.PURCHASED },
      ]
    : [];

  const rateData = analytics
    ? [
        { name: "Delivery", rate: analytics.deliveryRate },
        { name: "Open", rate: analytics.openRate },
        { name: "Click", rate: analytics.clickRate },
        { name: "Conversion", rate: analytics.conversionRate },
      ]
    : [];

  return (
    <PageShell title="Analytics" description="Campaign performance and delivery metrics">
      <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex-1">
          <CampaignSelector campaigns={campaigns} selectedId={selectedId} onChange={setSelectedId} />
        </div>
        {selectedId && lastUpdated && (
          <div className="text-xs text-muted-foreground self-end md:self-center font-mono">
            Last updated: {lastUpdated} (refreshing every 15s)
          </div>
        )}
      </div>

      {!selectedId && (
        <p className="text-sm text-muted-foreground">Select a campaign above to view its analytics.</p>
      )}

      {selectedId && isLoading && (
        <div className="flex flex-col items-center justify-center py-16 text-center space-y-4 rounded-xl border border-dashed border-border bg-card">
          <span className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          <p className="text-sm font-medium text-muted-foreground animate-pulse">Loading Analytics...</p>
        </div>
      )}

      {analytics && (
        <div className="space-y-6">
          {/* Rate Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <MetricCard label="Delivery Rate" value={analytics.deliveryRate} />
            <MetricCard label="Open Rate" value={analytics.openRate} />
            <MetricCard label="Click Rate" value={analytics.clickRate} />
            <MetricCard label="Conversion Rate" value={analytics.conversionRate} />
          </div>

          {/* Funnel Bar Chart */}
          <FunnelChart data={funnelData} />

          {/* Rate Bar Chart */}
          <Card>
            <CardHeader><CardTitle className="text-base">Engagement Rates (%)</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={rateData}>
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} unit="%" />
                  <Tooltip formatter={(v: any) => [`${v}%`, "Rate"]} />
                  <Bar dataKey="rate" radius={0}>
                    {rateData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      )}
    </PageShell>
  );
}