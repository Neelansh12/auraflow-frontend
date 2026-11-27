// Path: auraflow-frontend/src/components/campaigns/CampaignForm.tsx
// Purpose: Controlled form for campaign configuration (step 1 of Campaign Studio wizard).
//          Parent owns all state; this component only renders inputs and calls callbacks.

"use client";

import { Input }    from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button }   from "@/components/ui/button";
import { Sparkles } from "lucide-react";
import { cn }       from "@/lib/utils";

export type Channel = "EMAIL" | "SMS" | "WHATSAPP" | "PUSH";

const CHANNELS: Channel[] = ["EMAIL", "SMS", "WHATSAPP", "PUSH"];

const OBJECTIVE_EXAMPLES = [
  "Re-engage inactive premium customers",
  "Promote new skincare launch to Gold tier",
  "Win back churned customers with a discount",
  "Cross-sell haircare to skincare buyers",
];

interface CampaignFormProps {
  campaignName:    string;
  objective:       string;
  nlQuery:         string;
  channel:         Channel;
  loading:         boolean;
  error:           string | null;
  onCampaignName:  (v: string) => void;
  onObjective:     (v: string) => void;
  onNlQuery:       (v: string) => void;
  onChannel:       (v: Channel) => void;
  onSubmit:        () => void;
}

export function CampaignForm({
  campaignName, objective, nlQuery, channel,
  loading, error,
  onCampaignName, onObjective, onNlQuery, onChannel, onSubmit,
}: CampaignFormProps) {
  const canSubmit = campaignName.trim() && objective.trim() && nlQuery.trim() && !loading;

  return (
    <div className="space-y-5">
      {/* Campaign Name */}
      <div className="space-y-1.5">
        <label className="text-sm font-medium">Campaign Name</label>
        <Input
          placeholder="e.g. Win-Back Skincare Q2 2026"
          value={campaignName}
          onChange={e => onCampaignName(e.target.value)}
        />
      </div>

      {/* Objective */}
      <div className="space-y-1.5">
        <label className="text-sm font-medium">Objective</label>
        <Input
          placeholder="e.g. Re-engage Gold customers inactive for 60 days"
          value={objective}
          onChange={e => onObjective(e.target.value)}
        />
        {/* Quick-fill chips */}
        <div className="flex flex-wrap gap-1.5 mt-1">
          {OBJECTIVE_EXAMPLES.map(ex => (
            <button
              key={ex}
              type="button"
              onClick={() => onObjective(ex)}
              className="text-xs px-2.5 py-1 rounded-full border border-dashed border-muted-foreground/40 text-muted-foreground hover:border-primary/50 hover:text-primary transition-colors"
            >
              {ex}
            </button>
          ))}
        </div>
      </div>

      {/* Audience */}
      <div className="space-y-1.5">
        <label className="text-sm font-medium">
          Target Audience{" "}
          <span className="text-xs font-normal text-muted-foreground">(natural language)</span>
        </label>
        <Textarea
          placeholder={`e.g. "Gold and Platinum customers who haven't purchased in 60 days"`}
          rows={3}
          value={nlQuery}
          onChange={e => onNlQuery(e.target.value)}
          className="resize-none"
        />
      </div>

      {/* Channel */}
      <div className="space-y-1.5">
        <label className="text-sm font-medium">Channel</label>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {CHANNELS.map(ch => (
            <button
              key={ch}
              type="button"
              onClick={() => onChannel(ch)}
              className={cn(
                "py-2 rounded-md text-sm font-medium border transition-all",
                channel === ch
                  ? "bg-primary text-primary-foreground border-primary shadow-sm"
                  : "border-border hover:bg-muted hover:border-muted-foreground/30"
              )}
            >
              {ch}
            </button>
          ))}
        </div>
      </div>

      {/* Error */}
      {error && (
        <p className="text-sm text-destructive bg-destructive/10 rounded-md px-3 py-2">
          {error}
        </p>
      )}

      {/* Submit */}
      <Button
        type="button"
        onClick={onSubmit}
        disabled={!canSubmit}
        className="w-full"
        size="lg"
      >
        {loading ? (
          <>
            <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
            Generating Campaign...
          </>
        ) : (
          <>
            <Sparkles className="h-4 w-4 mr-2" />
            Generate AI Message →
          </>
        )}
      </Button>
    </div>
  );
}