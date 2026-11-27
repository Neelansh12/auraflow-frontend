// Path: auraflow-frontend/src/components/advisor/AdvisorChat.tsx
// Purpose: Scrollable message thread + input bar for the AI Advisor page.
//          Parent owns messages[] and handles API calls; this is pure UI.

"use client";

import { useEffect, useRef } from "react";
import { Textarea }  from "@/components/ui/textarea";
import { Button }    from "@/components/ui/button";
import { Send, Sparkles, User } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ChatMessage {
  role:      "user" | "ai";
  content:   string;
  timestamp: Date;
}

interface AdvisorChatProps {
  messages: ChatMessage[];
  input:    string;
  loading:  boolean;
  onInput:  (v: string) => void;
  onSend:   () => void;
}

export function AdvisorChat({ messages, input, loading, onInput, onSend }: AdvisorChatProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      onSend();
    }
  }

  return (
    <div className="flex flex-col h-full">
      {/* Message Thread */}
      <div className="flex-1 space-y-4 overflow-y-auto rounded-2xl border border-border/80 bg-card/50 p-4 shadow-inner backdrop-blur-xl">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={cn("flex gap-3", msg.role === "user" ? "flex-row-reverse" : "flex-row")}
          >
            {/* Avatar */}
            <div
              className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5",
                msg.role === "ai"
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground"
              )}
            >
              {msg.role === "ai"
                ? <Sparkles className="h-4 w-4" />
                : <User     className="h-4 w-4" />
              }
            </div>

            {/* Bubble */}
            <div
              className={cn(
                "max-w-[78%] rounded-2xl px-4 py-3 text-sm leading-relaxed",
                msg.role === "ai"
                  ? "rounded-tl-sm border border-white/[0.07] bg-white/[0.045] text-foreground"
                  : "rounded-tr-sm bg-primary text-primary-foreground shadow-[0_8px_24px_rgba(255,255,255,0.08)]"
              )}
            >
              {/* Render line-breaks from Gemini response */}
              {msg.content.split("\n").map((line, j) => (
                <span key={j}>
                  {line}
                  {j < msg.content.split("\n").length - 1 && <br />}
                </span>
              ))}
              <p
                suppressHydrationWarning
                className={cn(
                  "text-xs mt-1.5",
                  msg.role === "ai" ? "text-muted-foreground" : "text-primary-foreground/70"
                )}
              >
                {msg.timestamp.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }).toUpperCase()}
              </p>
            </div>
          </div>
        ))}

        {/* Loading dots */}
        {loading && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shrink-0">
              <Sparkles className="h-4 w-4 text-primary-foreground animate-pulse" />
            </div>
            <div className="bg-muted rounded-2xl rounded-tl-sm px-4 py-3">
              <div className="flex gap-1 items-center h-5">
                {[0, 1, 2].map(i => (
                  <span
                    key={i}
                    className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce"
                    style={{ animationDelay: `${i * 150}ms` }}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input Bar */}
      <div className="mt-3 flex items-end gap-3 rounded-2xl border border-border/80 bg-card/75 p-3 backdrop-blur-xl">
        <Textarea
          placeholder="Ask about your customers, campaigns, or strategy… (Shift+Enter for new line)"
          value={input}
          onChange={e => onInput(e.target.value)}
          onKeyDown={handleKeyDown}
          rows={2}
          className="resize-none flex-1 min-h-0"
        />
        <Button
          onClick={onSend}
          disabled={loading || !input.trim()}
          size="icon"
          className="h-10 w-10 shrink-0"
          aria-label="Send message"
        >
          <Send className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}