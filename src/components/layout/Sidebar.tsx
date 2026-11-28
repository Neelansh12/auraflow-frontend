// Path: auraflow-frontend/src/components/layout/Sidebar.tsx
// Purpose: Persistent left navigation with active route highlighting

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Lightbulb,
  Target,
  Megaphone,
  BarChart3,
  Bot,
  Sparkles,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/components/auth/AuthProvider";
import { useRouter } from "next/navigation";
import { showToast } from "@/lib/toast";

const NAV_ITEMS = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Customers", href: "/customers", icon: Users },
  { label: "AI Insights", href: "/insights", icon: Lightbulb },
  { label: "Audience", href: "/audience", icon: Target },
  { label: "Campaigns", href: "/campaigns", icon: Megaphone },
  { label: "Analytics", href: "/analytics", icon: BarChart3 },
  { label: "AI Advisor", href: "/advisor", icon: Bot },
];

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();

  async function handleLogout() {
    try {
      await logout();
      router.replace("/");
    } catch (error) {
      showToast(error instanceof Error ? error.message : "Unable to log out. Please try again.", "error");
    }
  }

  return (
    <aside className="mobile-bottom-nav fixed inset-x-0 bottom-0 top-auto z-40 flex h-16 w-full flex-row border-t border-border bg-card/90 pb-[env(safe-area-inset-bottom)] shadow-[0_-12px_36px_rgba(0,0,0,0.28)] backdrop-blur-2xl md:inset-y-0 md:right-auto md:h-screen md:w-64 md:flex-col md:border-r md:border-t-0 md:pb-0 md:shadow-none">
      {/* Logo */}
      <Link href="/" aria-label="AuraFlow home" className="flex h-full w-12 shrink-0 items-center justify-center transition-opacity hover:opacity-90 md:h-20 md:w-full md:justify-start md:gap-3 md:border-b md:border-border/80 md:px-6">
        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary shadow-[0_0_24px_rgba(255,255,255,0.08)]">
          <Sparkles className="h-4 w-4 text-primary-foreground" />
        </div>
        <span className="hidden text-base font-semibold tracking-tight text-foreground md:inline">
          AuraFlow
        </span>
      </Link>

      {/* Navigation */}
      <nav aria-label="Main navigation" className="flex min-w-0 flex-1 flex-row items-stretch justify-around gap-1 overflow-x-auto px-1.5 py-1 md:flex-col md:items-stretch md:justify-start md:gap-1.5 md:overflow-y-auto md:overflow-x-hidden md:px-3 md:py-5">
        {NAV_ITEMS.map(({ label, href, icon: Icon }) => {
          const isActive = pathname === href || pathname.startsWith(`${href}/`);
          return (
            <Link
              key={href}
              href={href}
              aria-label={label}
              title={label}
              className={cn(
                "flex min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-xl px-1 py-1 text-[9px] font-medium transition-all md:flex-none md:flex-row md:justify-start md:gap-3 md:px-3 md:py-2.5 md:text-sm",
                isActive
                  ? "bg-primary/10 text-primary md:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.12)]"
                  : "text-muted-foreground hover:bg-white/[0.045] hover:text-foreground"
              )}
            >
              <Icon className="h-[18px] w-[18px] shrink-0 md:h-4 md:w-4" />
              <span className="hidden md:inline">{label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="mt-auto hidden border-t border-border/80 px-6 py-4 md:block">
        <p className="text-xs text-muted-foreground">
          Powered by Gemini 2.5 Flash
        </p>
        {user && (
          <div className="mt-4 flex items-center justify-between gap-2">
            <span className="truncate text-sm font-medium text-foreground">{user.name}</span>
            <button
              type="button"
              onClick={() => void handleLogout()}
              aria-label="Logout"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}