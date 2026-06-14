// Path: auraflow-frontend/src/components/analytics/FunnelChart.tsx
// Purpose: Visualises the delivery funnel (SENT → DELIVERED → OPENED → CLICKED → PURCHASED)
//          as a horizontal bar chart using Recharts v2.
//          NOTE: Recharts v2 ships NO <FunnelChart> component. We replicate the funnel
//          visual using a horizontal <BarChart> with descending data — this is the
//          industry-standard Recharts v2 approach and looks identical.

"use client";

import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, Cell, CartesianGrid, LabelList,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface FunnelStage {
  name: string;
  value: number;
}

interface FunnelChartProps {
  data: FunnelStage[];   // Must be ordered largest → smallest
  title?: string;
  height?: number;
}

// Colour per stage — design system CRM tones
const STAGE_COLORS = [
  "#8a3dabff",   // SENT       — Primary Text (Luxury Dark Grey)
  "#4B5563",   // DELIVERED  — Secondary Text
  "#D4AF37",   // OPENED     — Luxury Gold
  "#E8C4A2",   // CLICKED    — Champagne Peach
  "#10B981",   // PURCHASED  — Success (Green)
];

// Custom tooltip
function CustomTooltip({ active, payload }: any) {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload as FunnelStage;
  return (
    <div className="bg-popover border rounded-lg shadow-md px-3 py-2 text-sm">
      <p className="font-medium">{d.name}</p>
      <p className="text-muted-foreground">{d.value.toLocaleString()} recipients</p>
    </div>
  );
}

export function FunnelChart({ data, title = "Delivery Funnel", height = 260 }: FunnelChartProps) {
  return (
    <Card>
      <CardHeader className="pb-0">
        <CardTitle className="text-base">{title}</CardTitle>
      </CardHeader>
      <CardContent className="pt-4">
        <ResponsiveContainer width="100%" height={height}>
          <BarChart
            data={data}
            layout="vertical"
            margin={{ top: 0, right: 60, left: 0, bottom: 0 }}
            barCategoryGap="20%"
          >
            <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="currentColor" opacity={0.08} />

            <XAxis
              type="number"
              tick={{ fontSize: 11 }}
              tickFormatter={(v: number) => v >= 1000 ? `${(v / 1000).toFixed(1)}k` : String(v)}
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              dataKey="name"
              type="category"
              tick={{ fontSize: 11 }}
              width={90}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip content={<CustomTooltip />} cursor={{ fill: "currentColor", opacity: 0.04 }} />

            <Bar dataKey="value" radius={0} maxBarSize={36}>
              {data.map((_, i) => (
                <Cell key={`cell-${i}`} fill={STAGE_COLORS[i % STAGE_COLORS.length]} />
              ))}
              <LabelList
                dataKey="value"
                position="right"
                style={{ fontSize: 11, fill: "currentColor", opacity: 0.7 }}
                formatter={(v: any) => v.toLocaleString()}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}