// Path: auraflow-frontend/src/lib/utils.ts
// Purpose: cn() helper + shared formatters used across all components

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** shadcn/ui className merge utility */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/** Format INR currency */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

/** Format large numbers with K/M suffix */
export function formatNumber(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return n.toString();
}

/** Format percentage (0-100 input, returns "34.2%") */
export function formatPercent(value: number, decimals = 1): string {
  return `${value.toFixed(decimals)}%`;
}

/** Relative time string ("2 hours ago", "3 days ago") */
export function timeAgo(dateString: string): string {
  const date = new Date(dateString);
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (seconds < 60) return "just now";
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  if (seconds < 2592000) return `${Math.floor(seconds / 86400)}d ago`;
  return date.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}

/** Campaign status → Tailwind badge color */
export function statusColor(status: string): string {
  const map: Record<string, string> = {
    ACTIVE: "bg-accent/10 text-accent border-accent/20",
    COMPLETED: "bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/20 dark:text-emerald-400",
    DRAFT: "bg-secondary text-muted-foreground border-border",
    FAILED: "bg-red-50 text-red-800 border-red-200 dark:bg-red-950/20 dark:text-red-400",
  };
  return map[status] ?? map["DRAFT"];
}

/** Insight type → color accent */
export function insightTypeColor(type: string): string {
  const map: Record<string, string> = {
    opportunity: "text-emerald-600 dark:text-emerald-400",
    risk: "text-red-600 dark:text-red-400",
    trend: "text-accent",
    strength: "text-foreground",
  };
  return map[type] ?? "text-muted-foreground";
}