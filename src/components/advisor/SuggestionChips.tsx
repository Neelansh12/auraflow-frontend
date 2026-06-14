// Path: auraflow-frontend/src/components/advisor/SuggestionChips.tsx
// Purpose: Row of pre-built question chips that fire immediately on click.
//          Disabled while AI is loading so users can't spam.

"use client";

import { cn } from "@/lib/utils";

interface SuggestionChipsProps {
  onSelect: (question: string) => void;
  disabled?: boolean;
}

const SUGGESTIONS = [
  "What's my most valuable customer segment?",
  "Which customers are at risk of churning?",
  "What campaign should I run this week?",
  "How do I increase my Gold tier conversion?",
  "What's the best channel for re-engagement?",
  "Which city has the highest average spend?",
  "Summarise my campaign performance",
];

export function SuggestionChips({ onSelect, disabled }: SuggestionChipsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {SUGGESTIONS.map(s => (
        <button
          key={s}
          type="button"
          onClick={() => onSelect(s)}
          disabled={disabled}
          className={cn(
            "text-xs px-3 py-1.5 rounded-full border transition-colors",
            disabled
              ? "opacity-40 cursor-not-allowed border-border text-muted-foreground"
              : "border-primary/30 text-primary hover:bg-primary/5 cursor-pointer"
          )}
        >
          {s}
        </button>
      ))}
    </div>
  );
}