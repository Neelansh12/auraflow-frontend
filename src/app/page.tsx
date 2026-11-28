// Path: src/app/page.tsx
"use client";

import Link from "next/link";
import { Sparkles, Users, Target, Megaphone, BarChart3, Bot, ArrowRight, CheckCircle2, Shield, Heart } from "lucide-react";
import { useAuth } from "@/components/auth/AuthProvider";
import { showToast } from "@/lib/toast";
import { Button } from "@/components/ui/button";

const FEATURES = [
  {
    title: "AI Customer Insights",
    desc: "Parse categories, analyze transaction histories, and generate deep intelligence reports on your customer base automatically.",
    icon: Sparkles,
  },
  {
    title: "Audience Builder",
    desc: "Translate natural language target criteria directly into secure, sanitized database queries without writing code.",
    icon: Target,
  },
  {
    title: "Campaign Studio",
    desc: "Write personalized omnichannel campaign drafts via Gemini, inspect live previews, edit copies, and launch instantly.",
    icon: Megaphone,
  },
  {
    title: "Analytics Dashboard",
    desc: "Follow conversions using a real-time event-driven analytics funnel (Sent → Delivered → Opened → Clicked → Purchased).",
    icon: BarChart3,
  },
  {
    title: "AI Advisor",
    desc: "Ask the campaign advisor questions about customer trends. Powered by Gemini with direct context from active DB metrics.",
    icon: Bot,
  },
];

const STEPS = [
  {
    step: "01",
    title: "Upload Customers",
    desc: "Drag and drop customer and transaction history CSV files. Tiers and totals are calculated instantly.",
  },
  {
    step: "02",
    title: "Generate Insights",
    desc: "Generate comprehensive intelligence summaries pinpointing inactive buyers and top-performing categories.",
  },
  {
    step: "03",
    title: "Build Audience",
    desc: "Type cohort criteria in plain English. Preview customer matches, sizes, and logic reasoning on a dry run.",
  },
  {
    step: "04",
    title: "Launch Campaign",
    desc: "Review Gemini drafts, edit calls to action, and dispatch chunked parallel delivery channels asynchronously.",
  },
  {
    step: "05",
    title: "Track Performance",
    desc: "Watch live event timeline callbacks progress from deliveries to checkouts via simulated event webhooks.",
  },
];

export default function Home() {
  const { user, logout } = useAuth();
  const scrollFeatures = () => {
    document.getElementById("features")?.scrollIntoView({ behavior: "smooth" });
  };

  async function handleLogout() {
    try {
      await logout();
    } catch (error) {
      showToast(error instanceof Error ? error.message : "Unable to log out. Please try again.", "error");
    }
  }

  const entryHref = user ? "/dashboard" : "/login";
  const entryLabel = user ? "Open Dashboard" : "Login";

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans">
      {/* Header / Navbar */}
      <header className="sticky top-0 z-50 border-b border-border/80 bg-background/80 backdrop-blur-2xl">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary shadow-[0_0_24px_rgba(255,255,255,0.08)]">
              <Sparkles className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-base font-bold tracking-tight text-foreground">
              AuraFlow
            </span>
          </div>

          <div className="flex items-center gap-3">
            {user ? (
              <>
                <span className="max-w-[140px] truncate text-sm font-medium text-foreground sm:max-w-none">
                  Hi {user.name}!
                </span>
                <button
                  type="button"
                  onClick={() => void handleLogout()}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link href="/login">
                <Button size="sm" className="font-semibold text-sm cursor-pointer bg-primary hover:bg-primary/95">
                  Login
                </Button>
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border/50 bg-background py-24 md:py-32">
        {/* Decorative background glow */}
        <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[280px] w-[480px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(255,255,255,0.035),transparent_68%)] blur-3xl" />

        <div className="max-w-4xl mx-auto px-6 text-center space-y-8 relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-foreground/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
            <Sparkles className="h-3.5 w-3.5 text-primary" /> AI-Powered Customer Intelligence
          </div>

          <div className="space-y-4">
            <h1 className="text-5xl font-semibold tracking-[-0.06em] text-foreground sm:text-6xl md:text-8xl">
              AuraFlow
            </h1>
            <p className="mx-auto max-w-xl text-xs font-semibold uppercase tracking-[0.22em] text-primary sm:text-sm">
              CRM Platform for Beauty Brands
            </p>
          </div>

          <p className="mx-auto max-w-2xl text-base font-normal leading-relaxed text-muted-foreground md:text-lg">
            Transform customer transactions into personalized brand journeys. Segment cohorts with natural language, generate Gemini campaign copy, and track real-time delivery conversion funnels.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link href={entryHref}>
              <Button size="lg" className="h-12 rounded-xl border-0 px-8 text-sm font-semibold shadow-[0_8px_28px_rgba(255,255,255,0.08)]">
                {entryLabel} <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
              <Button variant="outline" size="lg" onClick={scrollFeatures} className="h-12 rounded-xl border-white/12 bg-white/[0.035] px-8 text-sm font-medium hover:bg-white/[0.07]">
              Explore Features
            </Button>
          </div>
        </div>
      </section>

      {/* Feature Cards Grid */}
      <section id="features" className="mx-auto max-w-6xl space-y-14 border-b border-border/30 px-6 py-24">
        <div className="text-center space-y-3">
          <h2 className="text-xl font-semibold tracking-tight text-foreground md:text-2xl">AI-Driven Capabilities</h2>
          <p className="mx-auto max-w-md text-xs font-medium uppercase tracking-[0.14em] text-primary">
            Bespoke campaign generation, intelligent cohort parsing, and active advisor summaries.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => {
            const Icon = f.icon;
            return (
              <div key={i} className="group rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-[0_20px_50px_rgba(0,0,0,0.28)]">
                <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl border border-primary/15 bg-primary/10 text-primary transition-transform group-hover:scale-105">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mb-2 text-sm font-semibold tracking-tight text-foreground">{f.title}</h3>
                <p className="text-sm font-normal leading-relaxed text-muted-foreground">{f.desc}</p>
              </div>
            );
          })}

          {/* Highlight demo capability card */}
          <div className="flex flex-col justify-between rounded-2xl border border-dashed border-primary/30 bg-primary/[0.025] p-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-1 rounded-full border border-primary/20 bg-primary/10 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-widest text-primary">
                Evaluator Entry
              </div>
              <h3 className="text-sm font-semibold tracking-tight text-foreground">Instant Sandbox Testing</h3>
              <p className="text-sm font-normal leading-relaxed text-muted-foreground">
                Test data imports and active messaging flows in seconds using our pre-compiled CSV customer datasets included in the dashboard.
              </p>
            </div>
            <Link href="/dashboard" className="mt-6">
              <Button variant="link" className="p-0 h-auto font-bold text-xs text-accent hover:text-accent/80 items-center uppercase tracking-widest">
                Launch Sandbox <ArrowRight className="ml-1 h-3.5 w-3.5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 max-w-6xl mx-auto px-6 space-y-16">
        <div className="text-center space-y-3">
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Campaign Flow Progression</h2>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            From importing data to live checkouts, experience the entire lifecycle of event-driven CRM messaging.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:grid-cols-5">
          {STEPS.map((s, i) => (
            <div key={i} className="relative space-y-3 rounded-2xl border border-border/70 bg-white/[0.02] p-5">
              <div className="font-mono text-2xl font-medium tracking-tight text-primary/70">{s.step}</div>
              <h3 className="text-sm font-semibold text-foreground">{s.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-border/80 bg-card/60 py-10 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded bg-primary/10 text-primary">
              <Sparkles className="h-3 w-3" />
            </div>
            <span className="text-xs font-bold text-foreground">AuraFlow</span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
            <span>Built with:</span>
            <span className="font-semibold text-foreground px-2 py-0.5 rounded bg-muted/60">Next.js</span>
            <span className="font-semibold text-foreground px-2 py-0.5 rounded bg-muted/60">MongoDB</span>
            <span className="font-semibold text-foreground px-2 py-0.5 rounded bg-muted/60">Gemini AI</span>
          </div>

          <div className="text-xs text-muted-foreground">
            © 2026 AuraFlow. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}