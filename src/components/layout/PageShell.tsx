// Path: auraflow-frontend/src/components/layout/PageShell.tsx
// Purpose: Wraps every page with TopBar + scrollable content area

"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { useAuth } from "@/components/auth/AuthProvider";
import { showToast } from "@/lib/toast";

interface PageShellProps {
  title: string;
  description?: string;
  children: React.ReactNode;
  actions?: React.ReactNode;
}

export function PageShell({ title, description, children, actions }: PageShellProps) {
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
    <div className="flex min-w-0 flex-1 flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 flex min-h-20 items-center justify-between gap-4 border-b border-border/80 bg-background/80 px-4 py-4 shadow-[0_8px_32px_rgba(0,0,0,0.12)] backdrop-blur-2xl sm:px-6 lg:px-9">
        <div className="min-w-0">
          <h1 className="truncate text-lg font-semibold tracking-tight text-foreground sm:text-xl">{title}</h1>
          {description && (
            <p className="mt-1 line-clamp-2 text-xs text-muted-foreground sm:text-sm">{description}</p>
          )}
        </div>
        {(actions || user) && (
          <div className="flex shrink-0 items-center gap-2 sm:gap-4">
            {actions && <div className="flex items-center gap-2">{actions}</div>}
            {user && (
              <div className="flex items-center gap-2 text-xs sm:gap-3 sm:text-sm">
                <span className="max-w-[100px] truncate font-medium text-foreground sm:max-w-none">Hi {user.name}!</span>
                <button
                  type="button"
                  onClick={() => void handleLogout()}
                  aria-label="Logout"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  <span className="hidden sm:inline">Logout</span>
                  <LogOut className="h-4 w-4 sm:hidden" />
                </button>
              </div>
            )}
          </div>
        )}
      </header>

      {/* Content */}
      <main className="mx-auto w-full max-w-[1680px] flex-1 overflow-auto p-4 sm:p-6 lg:p-9">{children}</main>
    </div>
  );
}


