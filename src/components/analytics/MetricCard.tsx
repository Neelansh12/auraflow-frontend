// Path: auraflow-frontend/src/components/analytics/MetricCard.tsx
// Purpose: Single KPI tile for Analytics page — rate, label, colour, optional trend arrow.

import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface MetricCardProps {
  label:      string;
  value:      number;           // raw percentage e.g. 34.5
  color?:     string;           // Tailwind text colour class
  trend?:     "up" | "down" | "neutral";
  subtitle?:  string;
  className?: string;
}

export function MetricCard({
  label, value, color = "text-foreground",
  trend, subtitle, className,
}: MetricCardProps) {
  return (
    <Card className={cn("relative overflow-hidden", className)}>
      {/* Subtle accent stripe */}
      <div className={cn("absolute top-0 left-0 right-0 h-0.5 opacity-60", color.replace("text-", "bg-"))} />

      <CardContent className="pt-5 pb-4 text-center space-y-1">
        <p className={cn("text-3xl font-bold tabular-nums", color)}>
          {value.toFixed(1)}%
        </p>

        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
          {label}
        </p>

        {/* Trend icon */}
        {trend && (
          <div className="flex justify-center mt-1">
            {trend === "up"      && <TrendingUp   className="h-3.5 w-3.5 text-foreground" />}
            {trend === "down"    && <TrendingDown  className="h-3.5 w-3.5 text-muted-foreground" />}
            {trend === "neutral" && <Minus         className="h-3.5 w-3.5 text-muted-foreground" />}
          </div>
        )}

        {subtitle && (
          <p className="text-xs text-muted-foreground">{subtitle}</p>
        )}
      </CardContent>
    </Card>
  );
}