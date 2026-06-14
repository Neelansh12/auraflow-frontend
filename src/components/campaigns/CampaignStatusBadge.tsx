// Path: auraflow-frontend/src/components/campaigns/CampaignStatusBadge.tsx
// Purpose: Renders a coloured badge for any campaign/communication status string.
//          Used in Campaign list, Analytics, and Communications tables.

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface CampaignStatusBadgeProps {
  status: string;
  className?: string;
}

const STATUS_STYLES: Record<string, string> = {
  DRAFT:     "bg-secondary text-muted-foreground border-border",
  ACTIVE:    "bg-accent/10 text-accent border-accent/20",
  COMPLETED: "bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/20 dark:text-emerald-400",
  FAILED:    "bg-red-50 text-red-800 border-red-200 dark:bg-red-950/20 dark:text-red-400",
  PENDING:   "bg-secondary text-muted-foreground border-border",
  SENT:      "bg-secondary text-muted-foreground border-border",
  DELIVERED: "bg-emerald-50/50 text-emerald-700 border-emerald-100",
  OPENED:    "bg-[#FDF2EC] text-[#B26E54] border-[#F8DCCF]",
  CLICKED:   "bg-accent/10 text-accent border-accent/20",
  PURCHASED: "bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/20 dark:text-emerald-400",
};

export function CampaignStatusBadge({ status, className }: CampaignStatusBadgeProps) {
  const styles = STATUS_STYLES[status] ?? "bg-gray-100 text-gray-700";

  return (
    <Badge
      variant="outline"
      className={cn("text-xs font-medium px-2 py-0.5 border", styles, className)}
    >
      {status}
    </Badge>
  );
}