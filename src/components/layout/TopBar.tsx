// Path: auraflow-frontend/src/components/layout/TopBar.tsx
// Purpose: Top header bar — page breadcrumb, theme toggle, live status indicator.

"use client";

import { usePathname } from "next/navigation";
import { Sun, Moon, Wifi } from "lucide-react";
import { useState, useEffect } from "react";
import Link from "next/link";

const ROUTE_LABELS: Record<string, string> = {
  "/dashboard":  "Dashboard",
  "/customers":  "Customers",
  "/insights":   "AI Insights",
  "/audience":   "Audience Builder",
  "/campaigns":  "Campaign Studio",
  "/analytics":  "Analytics",
  "/advisor":    "AI Advisor",
};

export function TopBar() {
  const pathname  = usePathname();
  const [dark, setDark] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-color-scheme: dark)").matches
      : false
  );

  // Sync with system preference on mount
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const updateTheme = (event: MediaQueryListEvent) => setDark(event.matches);

    document.documentElement.classList.toggle("dark", dark);
    media.addEventListener("change", updateTheme);
    return () => media.removeEventListener("change", updateTheme);
  }, [dark]);

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
  }

  const label = ROUTE_LABELS[pathname] ?? "AuraFlow";

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border/80 bg-background/80 px-6 shadow-[0_8px_32px_rgba(0,0,0,0.12)] backdrop-blur-2xl">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm">
        <Link href="/" className="text-muted-foreground hover:text-foreground font-medium transition-colors cursor-pointer">
          AuraFlow
        </Link>
        <span className="text-muted-foreground/60">/</span>
        <span className="font-semibold tracking-tight">{label}</span>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3">
        {/* Live indicator */}
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Wifi className="h-3.5 w-3.5 text-primary" />
          <span className="hidden sm:inline">Live</span>
        </div>

        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-border/70 bg-white/[0.025] text-muted-foreground transition-colors hover:bg-white/[0.07] hover:text-foreground"
        >
          {dark
            ? <Sun  className="h-4 w-4" />
            : <Moon className="h-4 w-4" />
          }
        </button>
      </div>
    </header>
  );
}