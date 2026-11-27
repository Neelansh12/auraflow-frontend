// Path: src/app/campaigns/page.tsx
"use client";

import { useState, useEffect } from "react";
import { PageShell } from "@/components/layout/PageShell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { CampaignForm } from "@/components/campaigns/CampaignForm";
import { MessagePreview } from "@/components/campaigns/MessagePreview";
import { CampaignStatusBadge } from "@/components/campaigns/CampaignStatusBadge";
import {
  Sparkles, Send, Users, MessageSquare,
  Mail, MessageCircle, Bell, Phone, AlertCircle
} from "lucide-react";
import { post } from "@/lib/api";
import { cn, timeAgo } from "@/lib/utils";
import { useCampaigns } from "@/hooks/useCampaigns";
import { showToast } from "@/lib/toast";
import type { Campaign, CampaignChannel, GeneratedMessage } from "@/lib/types";

interface PendingAudience {
  query?: string;
  audienceSize?: number;
  filter?: Record<string, unknown>;
  reasoning?: string;
}

function getPendingAudience(): PendingAudience {
  if (typeof window === "undefined") return {};
  const pending = window.sessionStorage.getItem("pendingAudience");
  if (!pending) return {};
  try {
    return JSON.parse(pending) as PendingAudience;
  } catch {
    return {};
  }
}

const CHANNELS: { value: CampaignChannel; label: string; icon: React.ElementType }[] = [
  { value: "EMAIL", label: "Email", icon: Mail },
  { value: "SMS", label: "SMS", icon: MessageSquare },
  { value: "WHATSAPP", label: "WhatsApp", icon: MessageCircle },
  { value: "PUSH", label: "Push", icon: Bell },
];

export default function CampaignsPage() {
  const { campaigns, isLoading, mutate } = useCampaigns();

  const [step, setStep] = useState<"form" | "preview" | "launched">("form");
  const [name, setName] = useState("");
  const [objective, setObjective] = useState("");
  const [channel, setChannel] = useState<CampaignChannel>("EMAIL");
  const [pendingAudience] = useState(getPendingAudience);
  const [nlQuery, setNlQuery] = useState(pendingAudience.query ?? "");
  const [audienceSize, setAudienceSize] = useState(pendingAudience.audienceSize ?? 0);
  const [audienceFilter, setAudienceFilter] = useState<Record<string, unknown> | undefined>(pendingAudience.filter);
  const [aiReasoning, setAiReasoning] = useState<string | undefined>(pendingAudience.reasoning);
  const [generatedMsg, setGeneratedMsg] = useState<GeneratedMessage | null>(null);
  const [editedSubject, setEditedSubject] = useState("");
  const [editedMessage, setEditedMessage] = useState("");
  const [editedCallToAction, setEditedCallToAction] = useState("");
  const [generating, setGenerating] = useState(false);
  const [launching, setLaunching] = useState(false);
  const [error, setError] = useState("");
  const [launchedCampaign, setLaunchedCampaign] = useState<Campaign | null>(null);

  // Pick up audience from Audience Builder page
  useEffect(() => {
    window.sessionStorage.removeItem("pendingAudience");
  }, []);

  async function generateMessage() {
    if (!objective.trim() || !nlQuery.trim()) {
      setError("Please fill in objective and audience description.");
      return;
    }
    setGenerating(true);
    setError("");
    try {
      const res = await post<{ success: boolean; data: GeneratedMessage }>(
        "/campaigns/generate-message",
        { objective, channel, audienceDescription: nlQuery, audienceSize }
      );
      setGeneratedMsg(res.data);
      setEditedSubject(res.data.subject ?? "");
      setEditedMessage(res.data.message ?? "");
      setEditedCallToAction(res.data.callToAction ?? "");
      setStep("preview");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Message generation failed");
    } finally {
      setGenerating(false);
    }
  }

  async function launchCampaign() {
    if (!generatedMsg) return;
    setLaunching(true);
    setError("");
    try {
      const fullMessage = editedMessage + (editedCallToAction ? `\n\n${editedCallToAction}` : "");
      const res = await post<{ success: boolean; data: Campaign }>("/campaigns/create", {
        campaignName: name || `${channel} Campaign — ${new Date().toLocaleDateString("en-IN")}`,
        objective,
        naturalLanguageQuery: nlQuery,
        channel,
        message: fullMessage,
        subject: generatedMsg.subject !== null ? editedSubject : undefined,
        audienceSize,
        audienceFilter,
        aiReasoning,
      });
      setLaunchedCampaign(res.data);
      setStep("launched");
      mutate();
      showToast("Campaign launched successfully", "success");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Launch failed");
    } finally {
      setLaunching(false);
    }
  }

  function resetForm() {
    setStep("form");
    setName("");
    setObjective("");
    setChannel("EMAIL");
    setNlQuery("");
    setAudienceSize(0);
    setGeneratedMsg(null);
    setEditedMessage("");
    setEditedSubject("");
    setEditedCallToAction("");
    setError("");
    setLaunchedCampaign(null);
  }

  return (
    <PageShell
      title="Campaign Studio"
      description="AI-generate campaign messages and launch to your audience"
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        {/* Form Panel */}
        <div className="lg:col-span-3 space-y-5">
          {step === "launched" && launchedCampaign ? (
            <Card className="border-border bg-muted/40">
              <CardContent className="p-6 space-y-3 text-center">
                <div className="flex justify-center">
                  <div className="rounded-full bg-white/[0.06] p-4">
                    <Send className="h-8 w-8 text-foreground" />
                  </div>
                </div>
                <p className="text-lg font-bold text-foreground">
                  Campaign Launched!
                </p>
                <p className="text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">{launchedCampaign.campaignName}</span> is now active. Messages are being delivered to {launchedCampaign.audienceSize.toLocaleString()} customers.
                </p>
                <Button onClick={resetForm} className="mt-2">
                  Create Another Campaign
                </Button>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-semibold">
                  {step === "form" ? "Campaign Details" : "Review & Edit Message"}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {step === "form" && (
                  <CampaignForm
                    campaignName={name}
                    objective={objective}
                    nlQuery={nlQuery}
                    channel={channel}
                    loading={generating}
                    error={error || null}
                    onCampaignName={(v) => setName(v)}
                    onObjective={(v) => setObjective(v)}
                    onNlQuery={(v) => setNlQuery(v)}
                    onChannel={(v) => setChannel(v)}
                    onSubmit={generateMessage}
                  />
                )}

                {step === "preview" && generatedMsg && (
                  <>
                    {generatedMsg.subject !== null && (
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                          Subject Line
                        </label>
                        <div className="mt-1">
                          <Input
                            value={editedSubject}
                            onChange={(e) => setEditedSubject(e.target.value)}
                            className="w-full rounded-md border bg-background px-3 py-2 text-sm focus:ring-2 focus:ring-primary"
                          />
                        </div>
                      </div>
                    )}

                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                          Edit Message
                        </label>
                        <Badge variant="secondary" className="text-xs">
                          Tone: {generatedMsg.tone}
                        </Badge>
                      </div>
                      <Textarea
                        value={editedMessage}
                        onChange={(e) => setEditedMessage(e.target.value)}
                        className="w-full min-h-[120px] rounded-md border bg-background px-3 py-2 text-sm focus:ring-2 focus:ring-primary"
                        placeholder="Edit generated campaign message body..."
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                        Call to Action
                      </label>
                      <Input
                        value={editedCallToAction}
                        onChange={(e) => setEditedCallToAction(e.target.value)}
                        className="w-full rounded-md border bg-background px-3 py-2 text-sm focus:ring-2 focus:ring-primary"
                        placeholder="Enter Call to Action text..."
                      />
                    </div>

                    <div className="space-y-1.5 pt-2">
                      <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                        Live Preview
                      </label>
                      <MessagePreview
                        channel={channel}
                        subject={generatedMsg.subject !== null ? editedSubject : undefined}
                        message={editedMessage + (editedCallToAction ? `\n\n${editedCallToAction}` : "")}
                      />
                    </div>

                    {error && (
                      <div className="flex items-start gap-2 rounded-xl border border-white/10 bg-white/[0.04] p-3">
                        <AlertCircle className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5" />
                        <p className="text-sm text-muted-foreground">{error}</p>
                      </div>
                    )}

                    <div className="flex gap-2 pt-2">
                      <Button
                        onClick={launchCampaign}
                        disabled={launching}
                        className="flex-1 font-semibold"
                      >
                        {launching ? (
                          <>
                            <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                            Launching…
                          </>
                        ) : (
                          <>
                            <Send className="mr-2 h-4 w-4" />
                            Launch Campaign
                          </>
                        )}
                      </Button>
                      <Button variant="outline" onClick={() => setStep("form")}>
                        Back
                      </Button>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          )}
        </div>

        {/* Campaigns List */}
        <div className="lg:col-span-2 space-y-3">
          <h3 className="text-sm font-semibold text-foreground">All Campaigns</h3>
          {isLoading &&
            Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-20 animate-pulse rounded-lg bg-muted" />
            ))}
          {!isLoading && campaigns.length === 0 && (
            <p className="text-sm text-muted-foreground py-8 text-center">
              Create your first AI-powered campaign.
            </p>
          )}
          {!isLoading &&
            campaigns.map((c) => (
              <Card key={c._id} className="transition-shadow hover:shadow-sm">
                <CardContent className="p-4 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-medium text-foreground leading-snug">
                      {c.campaignName}
                    </p>
                    <CampaignStatusBadge status={c.status} />
                  </div>
                  <p className="text-xs text-muted-foreground truncate">{c.objective}</p>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Users className="h-3 w-3" />
                      {c.audienceSize.toLocaleString()}
                    </span>
                    <span>{c.channel}</span>
                    <span className="ml-auto">{timeAgo(c.createdAt)}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
        </div>
      </div>
    </PageShell>
  );
}
