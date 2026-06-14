// Path: src/components/dashboard/KpiCard.tsx
"use client";

import { LucideIcon, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface KpiCardProps {
  title: string;
  value: string;
  delta?: number;
  deltaLabel?: string;
  icon: LucideIcon;
  iconBg?: string;
  iconColor?: string;
  isLoading?: boolean;
}

export function KpiCard({
  title,
  value,
  delta,
  deltaLabel = "vs last month",
  icon: Icon,
  iconBg = "bg-primary/10",
  iconColor = "text-primary",
  isLoading = false,
}: KpiCardProps) {
  const isPositive = delta !== undefined && delta > 0;
  const isNegative = delta !== undefined && delta < 0;

  if (isLoading) {
    return (
      <Card>
        <CardContent className="p-5">
          <div className="animate-pulse space-y-3">
            <div className="flex items-center justify-between">
              <div className="h-4 w-28 rounded bg-muted" />
              <div className="h-9 w-9 rounded-lg bg-muted" />
            </div>
            <div className="h-8 w-24 rounded bg-muted" />
            <div className="h-3 w-20 rounded bg-muted" />
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="transition-all hover:shadow-md">
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <div className={cn("rounded-lg p-2.5", iconBg)}>
            <Icon className={cn("h-4 w-4", iconColor)} />
          </div>
        </div>

        <p className="mt-3 text-2xl font-bold tracking-tight text-foreground tabular-nums">
          {value}
        </p>

        {delta !== undefined && (
          <div className="mt-1.5 flex items-center gap-1">
            {isPositive && <TrendingUp className="h-3.5 w-3.5 text-emerald-500" />}
            {isNegative && <TrendingDown className="h-3.5 w-3.5 text-red-500" />}
            {!isPositive && !isNegative && (
              <Minus className="h-3.5 w-3.5 text-muted-foreground" />
            )}
            <span
              className={cn(
                "text-xs font-medium",
                isPositive && "text-emerald-600 dark:text-emerald-400",
                isNegative && "text-red-600 dark:text-red-400",
                !isPositive && !isNegative && "text-muted-foreground"
              )}
            >
              {isPositive ? "+" : ""}
              {delta.toFixed(1)}% {deltaLabel}
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}