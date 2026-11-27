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
  COMPLETED: "bg-white/[0.06] text-foreground border-white/10",
  FAILED:    "bg-white/[0.06] text-foreground border-white/10",
  PENDING:   "bg-secondary text-muted-foreground border-border",
  SENT:      "bg-secondary text-muted-foreground border-border",
  DELIVERED: "bg-white/[0.04] text-foreground border-white/10",
  OPENED:    "bg-white/[0.04] text-muted-foreground border-white/10",
  CLICKED:   "bg-accent/10 text-accent border-accent/20",
  PURCHASED: "bg-white/[0.06] text-foreground border-white/10",
};

export function CampaignStatusBadge({ status, className }: CampaignStatusBadgeProps) {
  const styles = STATUS_STYLES[status] ?? "bg-white/[0.04] text-muted-foreground border-white/10";

  return (
    <Badge
      variant="outline"
      className={cn("text-xs font-medium px-2 py-0.5 border", styles, className)}
    >
      {status}
    </Badge>
  );
}