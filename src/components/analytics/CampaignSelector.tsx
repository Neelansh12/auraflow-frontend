// Path: auraflow-frontend/src/components/analytics/CampaignSelector.tsx
// Purpose: Styled dropdown to pick which campaign to analyse.
//          Used at the top of the Analytics page. Emits selectedId to parent.

"use client";

import { Campaign } from "@/lib/types";
import { CampaignStatusBadge } from "@/components/campaigns/CampaignStatusBadge";
import { BarChart2 } from "lucide-react";
import { formatNumber } from "@/lib/utils";

interface CampaignSelectorProps {
  campaigns:  Campaign[];
  selectedId: string | null;
  onChange:   (id: string | null) => void;
}

export function CampaignSelector({ campaigns, selectedId, onChange }: CampaignSelectorProps) {
  const selected = campaigns.find(c => c._id === selectedId);

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium flex items-center gap-2">
        <BarChart2 className="h-4 w-4 text-muted-foreground" />
        Select Campaign to Analyse
      </label>

      {/* Native select — best cross-device compatibility */}
      <select
        className="w-full max-w-md border rounded-md px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 transition-shadow"
        value={selectedId ?? ""}
        onChange={e => onChange(e.target.value || null)}
      >
        <option value="">— Choose a campaign —</option>
        {campaigns.map(c => (
          <option key={c._id} value={c._id}>
            {c.campaignName} · {c.channel} · {formatNumber(c.audienceSize)} recipients
          </option>
        ))}
      </select>

      {/* Selected campaign summary strip */}
      {selected && (
        <div className="flex items-center gap-3 px-3 py-2 bg-muted/40 rounded-md border text-sm max-w-md">
          <CampaignStatusBadge status={selected.status} />
          <span className="text-muted-foreground truncate">
            {selected.campaignName} · {selected.channel} · {formatNumber(selected.audienceSize)} recipients
          </span>
        </div>
      )}

      {campaigns.length === 0 && (
        <p className="text-xs text-muted-foreground">
          No campaigns found. Launch one from Campaign Studio first.
        </p>
      )}
    </div>
  );
}