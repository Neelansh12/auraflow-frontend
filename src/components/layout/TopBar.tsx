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
  const [dark, setDark] = useState(false);

  // Sync with system preference on mount
  useEffect(() => {
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    setDark(prefersDark);
    document.documentElement.classList.toggle("dark", prefersDark);
  }, []);

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
  }

  const label = ROUTE_LABELS[pathname] ?? "AuraFlow";

  return (
    <header className="h-14 border-b bg-card flex items-center justify-between px-6 sticky top-0 z-10">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm">
        <Link href="/" className="text-muted-foreground hover:text-foreground font-medium transition-colors cursor-pointer">
          AuraFlow
        </Link>
        <span className="text-muted-foreground">/</span>
        <span className="font-medium">{label}</span>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3">
        {/* Live indicator */}
        <div className="flex items-center gap-1.5 text-xs text-green-600 dark:text-green-400">
          <Wifi className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Live</span>
        </div>

        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
          className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-accent transition-colors"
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