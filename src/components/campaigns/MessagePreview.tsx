// Path: auraflow-frontend/src/components/campaigns/MessagePreview.tsx
// Purpose: Shows the AI-generated message in a device-frame preview (email/sms/whatsapp/push).
//          Parent passes message string + channel; this component renders appropriate frame.

"use client";

import { Smartphone, Mail, MessageSquare, Bell } from "lucide-react";
import { cn } from "@/lib/utils";

interface MessagePreviewProps {
  channel: "EMAIL" | "SMS" | "WHATSAPP" | "PUSH";
  subject?: string;
  message: string;
  className?: string;
}

const CHANNEL_META = {
  EMAIL:     { icon: Mail,          label: "Email Preview",     color: "text-accent"  },
  SMS:       { icon: Smartphone,    label: "SMS Preview",       color: "text-accent" },
  WHATSAPP:  { icon: MessageSquare, label: "WhatsApp Preview",  color: "text-primary" },
  PUSH:      { icon: Bell,          label: "Push Notification", color: "text-accent" },
};

export function MessagePreview({ channel, subject, message, className }: MessagePreviewProps) {
  const meta = CHANNEL_META[channel];
  const Icon = meta.icon;

  if (channel === "EMAIL") {
    return (
      <div className={cn("rounded-lg border bg-white dark:bg-zinc-900 overflow-hidden shadow-sm", className)}>
        {/* Email Header */}
        <div className="bg-muted/60 border-b px-4 py-3 flex items-center gap-2">
          <Icon className={cn("h-4 w-4 shrink-0", meta.color)} />
          <span className="text-xs font-medium text-muted-foreground">{meta.label}</span>
        </div>

        {/* Email Content */}
        <div className="p-4 space-y-3">
          {/* From */}
          <div className="flex gap-2 text-xs text-muted-foreground border-b pb-2">
            <span className="font-medium w-12 shrink-0">From:</span>
            <span>AuraFlow Brand &lt;noreply@auraflow.ai&gt;</span>
          </div>

          {/* Subject */}
          {subject && (
            <div className="flex gap-2 text-xs text-muted-foreground border-b pb-2">
              <span className="font-medium w-12 shrink-0">Subject:</span>
              <span className="font-medium text-foreground">{subject}</span>
            </div>
          )}

          {/* Body */}
          <div className="text-sm leading-relaxed whitespace-pre-wrap text-foreground pt-1">
            {message}
          </div>
        </div>
      </div>
    );
  }

  if (channel === "SMS") {
    return (
      <div className={cn("rounded-lg border bg-white dark:bg-zinc-900 overflow-hidden shadow-sm", className)}>
        <div className="bg-muted/60 border-b px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Icon className={cn("h-4 w-4", meta.color)} />
            <span className="text-xs font-medium text-muted-foreground">{meta.label}</span>
          </div>
          <span className={cn("text-xs font-mono", message.length > 160 ? "text-destructive font-bold" : "text-muted-foreground")}>
            {message.length}/160
          </span>
        </div>
        <div className="p-4">
          {/* Phone frame */}
          <div className="max-w-[280px] mx-auto bg-card border border-border/60 rounded-xl p-4">
            <div className="bg-secondary rounded-xl rounded-tl-sm px-3 py-2 border border-border/80">
              <p className="text-sm text-foreground leading-relaxed">{message}</p>
            </div>
            <p className="text-[10px] text-muted-foreground mt-1 text-right">Delivered</p>
          </div>
        </div>
      </div>
    );
  }

  if (channel === "WHATSAPP") {
    return (
      <div className={cn("rounded-lg border bg-white dark:bg-zinc-900 overflow-hidden shadow-sm", className)}>
        <div className="flex items-center gap-2 border-b border-border/70 bg-card/90 px-4 py-3">
          <Icon className="h-4 w-4 text-white" />
          <span className="text-xs font-medium text-foreground">{meta.label}</span>
        </div>
        <div className="min-h-[100px] bg-[#080808] p-4">
          <div className="max-w-[80%] rounded-lg rounded-tl-none border border-white/[0.07] bg-[#171717] px-3 py-2 shadow-sm">
            <p className="text-sm leading-relaxed">{message}</p>
            <p className="text-xs text-muted-foreground text-right mt-1">✓✓</p>
          </div>
        </div>
      </div>
    );
  }

  // PUSH notification
  return (
    <div className={cn("rounded-lg border bg-white dark:bg-zinc-900 overflow-hidden shadow-sm", className)}>
      <div className="bg-muted/60 border-b px-4 py-3 flex items-center gap-2">
        <Icon className={cn("h-4 w-4", meta.color)} />
        <span className="text-xs font-medium text-muted-foreground">{meta.label}</span>
      </div>
      <div className="p-4">
        <div className="border rounded-xl p-3 flex gap-3 bg-muted/30 shadow-sm max-w-sm mx-auto">
          <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center shrink-0">
            <Bell className="h-5 w-5 text-primary-foreground" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold">AuraFlow Brand</p>
            {subject && <p className="text-xs font-medium mt-0.5 truncate">{subject}</p>}
            <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">{message}</p>
          </div>
        </div>
      </div>
    </div>
  );
}