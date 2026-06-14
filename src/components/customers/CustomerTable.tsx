// Path: src/components/customers/CustomerTable.tsx
"use client";

import { Badge } from "@/components/ui/badge";
import { cn, formatCurrency } from "@/lib/utils";
import type { Customer } from "@/lib/types";

interface CustomerTableProps {
  customers: Customer[];
  isLoading?: boolean;
}

const TIER_COLORS: Record<string, string> = {
  Platinum: "bg-platinum-badge text-platinum-text border-platinum-border",
  Gold: "bg-gold-badge text-gold-text border-gold-border",
  Silver: "bg-silver-badge text-silver-text border-silver-border",
  Bronze: "bg-bronze-badge text-bronze-text border-bronze-border",
};

const COLUMNS = ["Name", "Email", "City", "Spend", "Orders", "Last Order", "Tier"];

export function CustomerTable({ customers, isLoading = false }: CustomerTableProps) {
  if (isLoading) {
    return (
      <div className="overflow-hidden rounded-lg border border-border">
        <table className="w-full text-sm">
          <thead className="border-b border-border bg-muted/50">
            <tr>
              {COLUMNS.map((col) => (
                <th key={col} className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 10 }).map((_, i) => (
              <tr key={i} className="border-b border-border">
                {COLUMNS.map((col) => (
                  <td key={col} className="px-4 py-3">
                    <div className="h-4 animate-pulse rounded bg-muted" style={{ width: col === "Email" ? "80%" : col === "Name" ? "70%" : "50%" }} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (customers.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed border-border py-16 text-center">
        <p className="text-sm font-semibold text-foreground">No Customers</p>
        <p className="text-xs text-muted-foreground">Upload customer and order data to begin generating insights.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-border">
      <table className="w-full text-sm">
        <thead className="border-b border-border bg-muted/50">
          <tr>
            {COLUMNS.map((col) => (
              <th key={col} className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {customers.map((c) => (
            <tr key={c._id} className="border-b border-border last:border-0 transition-colors hover:bg-muted/30">
              <td className="px-4 py-3 font-medium text-foreground">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                    {c.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="truncate max-w-[130px]">{c.name}</span>
                </div>
              </td>
              <td className="px-4 py-3 text-muted-foreground max-w-[180px] truncate">{c.email}</td>
              <td className="px-4 py-3 text-muted-foreground">{c.city ?? "—"}</td>
              <td className="px-4 py-3 font-mono tabular-nums text-foreground">{formatCurrency(c.totalSpend)}</td>
              <td className="px-4 py-3 tabular-nums text-center text-foreground">{c.orderCount}</td>
              <td className="whitespace-nowrap px-4 py-3 text-muted-foreground">
                {c.lastOrderDate
                  ? new Date(c.lastOrderDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
                  : "—"}
              </td>
              <td className="px-4 py-3">
                <Badge variant="outline" className={cn("text-xs font-semibold px-2 py-0.5", TIER_COLORS[c.loyaltyTier] ?? TIER_COLORS["Bronze"])}>
                  {c.loyaltyTier}
                </Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}