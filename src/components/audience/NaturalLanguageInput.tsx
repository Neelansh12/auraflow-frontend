// Path: auraflow-frontend/src/components/audience/NaturalLanguageInput.tsx
// Purpose: Textarea with example chips and "Build Audience" button.
//          Parent owns state; this is a controlled component.

"use client";

import { Textarea } from "@/components/ui/textarea";
import { Button }   from "@/components/ui/button";
import { Filter }   from "lucide-react";
import { cn }       from "@/lib/utils";

const EXAMPLES = [
  "Gold & Platinum customers inactive for 60+ days",
  "Skincare buyers under 35 in Mumbai or Delhi",
  "Customers with 5+ orders and spend above ₹10,000",
  "Bronze tier customers who prefer Makeup",
  "Female customers aged 25–40 in metro cities",
];

interface NaturalLanguageInputProps {
  value:      string;
  loading:    boolean;
  onChange:   (v: string) => void;
  onSubmit:   () => void;
  className?: string;
}

export function NaturalLanguageInput({
  value, loading, onChange, onSubmit, className,
}: NaturalLanguageInputProps) {
  return (
    <div className={cn("space-y-3", className)}>
      {/* Main textarea */}
      <Textarea
        placeholder={`Describe your target audience in plain English…\ne.g. "Bring back Gold customers who haven't bought in 60 days"`}
        value={value}
        onChange={e => onChange(e.target.value)}
        rows={4}
        className="resize-none text-sm leading-relaxed"
      />

      {/* Example chips */}
      <div>
        <p className="text-xs text-muted-foreground mb-2">Try an example:</p>
        <div className="flex flex-wrap gap-2">
          {EXAMPLES.map(ex => (
            <button
              key={ex}
              type="button"
              onClick={() => onChange(ex)}
              className="text-xs px-3 py-1.5 rounded-full border border-dashed border-primary/40 text-primary hover:bg-primary/5 hover:border-primary transition-colors"
            >
              {ex}
            </button>
          ))}
        </div>
      </div>

      {/* Submit */}
      <Button
        onClick={onSubmit}
        disabled={loading || !value.trim()}
        className="w-full"
        size="lg"
      >
        <Filter className="h-4 w-4 mr-2" />
        {loading ? "Building Audience…" : "Build Audience with AI"}
      </Button>
    </div>
  );
}