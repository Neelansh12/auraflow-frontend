// Path: auraflow-frontend/src/components/audience/AiReasoningPanel.tsx
// Purpose: Shows Gemini's explanation of WHY this audience was selected.
//          Also renders the generated MongoDB filter as a collapsible code block.
//          This is a KEY FDE talking point — shows AI reasoning transparency.

"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, ChevronDown, ChevronUp, Code2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface AiReasoningPanelProps {
  explanation:  string;
  mongoFilter?: object;
  className?:   string;
}

export function AiReasoningPanel({ explanation, mongoFilter, className }: AiReasoningPanelProps) {
  const [showFilter, setShowFilter] = useState(false);

  return (
    <Card className={cn("border-primary/20 bg-primary/5 dark:bg-primary/10", className)}>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm flex items-center gap-2 text-primary">
          <Sparkles className="h-4 w-4" />
          Why This Audience Was Selected
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* AI Explanation */}
        <p className="text-sm leading-relaxed text-foreground">
          {explanation}
        </p>

        {/* Collapsible MongoDB filter — shows technical depth in demos */}
        {mongoFilter && (
          <div>
            <button
              type="button"
              onClick={() => setShowFilter(v => !v)}
              className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors group"
            >
              <Code2 className="h-3.5 w-3.5" />
              <span>Generated MongoDB Filter</span>
              {showFilter
                ? <ChevronUp   className="h-3 w-3" />
                : <ChevronDown className="h-3 w-3" />
              }
            </button>

            {showFilter && (
              <pre className="mt-2 text-xs bg-muted border rounded-md p-3 overflow-x-auto font-mono leading-relaxed">
                {JSON.stringify(mongoFilter, null, 2)}
              </pre>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}