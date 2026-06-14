// Path: src/app/page.tsx
"use client";

import Link from "next/link";
import { Sparkles, Users, Target, Megaphone, BarChart3, Bot, ArrowRight, CheckCircle2, Shield, Heart } from "lucide-react";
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
  const scrollFeatures = () => {
    document.getElementById("features")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans">
      {/* Header / Navbar */}
      <header className="border-b border-border bg-card/60 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Sparkles className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-base font-bold tracking-tight text-foreground">
              AuraFlow
            </span>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/dashboard">
              <Button size="sm" className="font-semibold text-sm cursor-pointer bg-primary hover:bg-primary/95">
                Enter Demo
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-24 md:py-32 border-b border-border/40 bg-gradient-to-b from-amber-50/20 via-background to-background dark:from-zinc-900/30 dark:via-background dark:to-background">
        {/* Decorative background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-[#E8C4A2]/30 via-[#D4AF37]/10 to-transparent rounded-full blur-[100px] pointer-events-none -z-10" />

        <div className="max-w-4xl mx-auto px-6 text-center space-y-8 relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-100/90 border border-amber-200 dark:bg-amber-950/40 dark:border-amber-900/50 text-amber-800 dark:text-amber-300 text-xs font-bold tracking-wider uppercase animate-fade-in shadow-sm">
            <Sparkles className="h-3.5 w-3.5 animate-pulse text-[#D4AF37]" /> AI-Powered Customer Intelligence
          </div>

          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-foreground animate-fade-in">
              AuraFlow
            </h1>
            <p className="text-xs md:text-sm uppercase tracking-[0.25em] text-[#D4AF37] font-extrabold max-w-xl mx-auto">
              CRM Platform for Beauty Brands
            </p>
          </div>

          <p className="text-base md:text-lg text-foreground max-w-2xl mx-auto leading-relaxed font-medium">
            Transform customer transactions into personalized brand journeys. Segment cohorts with natural language, generate Gemini campaign copy, and track real-time delivery conversion funnels.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link href="/dashboard">
              <Button size="lg" className="h-12 px-8 text-sm font-bold bg-[#D4AF37] hover:bg-[#D4AF37]/90 text-white transition-all shadow-md rounded-md cursor-pointer flex items-center border-0">
                Enter Demo <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Button variant="outline" size="lg" onClick={scrollFeatures} className="h-12 px-8 text-sm font-bold border border-border bg-white dark:bg-zinc-800 text-foreground hover:bg-muted rounded-md cursor-pointer flex items-center">
              Explore Features
            </Button>
          </div>
        </div>
      </section>

      {/* Feature Cards Grid */}
      <section id="features" className="py-24 max-w-6xl mx-auto px-6 space-y-16 border-b border-border/30">
        <div className="text-center space-y-3">
          <h2 className="text-xl md:text-2xl uppercase tracking-[0.2em] font-extrabold text-foreground">AI-Driven Capabilities</h2>
          <p className="text-xs uppercase tracking-[0.15em] text-[#D4AF37] font-bold max-w-md mx-auto">
            Bespoke campaign generation, intelligent cohort parsing, and active advisor summaries.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((f, i) => {
            const Icon = f.icon;
            return (
              <div key={i} className="group p-6 rounded-lg border border-border bg-card transition-all duration-300 hover:border-accent hover:shadow-md hover:shadow-accent/5">
                <div className="h-10 w-10 rounded-lg bg-accent/10 border border-accent/20 text-accent flex items-center justify-center mb-4 transition-transform group-hover:scale-105">
                  <Icon className="h-5 w-5 text-[#D4AF37]" />
                </div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground mb-2">{f.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed font-medium">{f.desc}</p>
              </div>
            );
          })}

          {/* Highlight demo capability card */}
          <div className="p-6 rounded-lg border border-dashed border-accent/40 bg-accent/[0.03] flex flex-col justify-between">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-accent/10 text-accent text-[9px] font-bold uppercase tracking-widest">
                Evaluator Entry
              </div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">Instant Sandbox Testing</h3>
              <p className="text-xs text-muted-foreground leading-relaxed font-medium">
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
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Campaign Flow Progression</h2>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            From importing data to live checkouts, experience the entire lifecycle of event-driven CRM messaging.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {STEPS.map((s, i) => (
            <div key={i} className="space-y-4 relative">
              <div className="text-4xl font-extrabold text-primary/15 tracking-tight font-mono">{s.step}</div>
              <h3 className="text-sm font-bold text-foreground">{s.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-border bg-card py-12">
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