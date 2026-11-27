// Path: src/components/layout/AppLayout.tsx
"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Sidebar } from "./Sidebar";
import { cn } from "@/lib/utils";
import { CheckCircle2, AlertCircle, X, Info } from "lucide-react";

interface Toast {
  id: string;
  message: string;
  type: "success" | "error" | "info";
}

export function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLanding = pathname === "/";
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    function handleToast(e: Event) {
      const customEvent = e as CustomEvent<{ message: string; type: "success" | "error" | "info" }>;
      if (!customEvent.detail) return;
      const { message, type = "success" } = customEvent.detail;
      const id = Math.random().toString(36).substring(2, 9);
      setToasts((prev) => [...prev, { id, message, type }]);

      // Auto-remove after 4 seconds
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4000);
    }

    window.addEventListener("toast", handleToast);
    return () => {
      window.removeEventListener("toast", handleToast);
    };
  }, []);

  return (
    <div className="flex min-h-screen w-full relative">
      {!isLanding && <Sidebar />}
      <div className={cn("flex-1 flex flex-col min-h-screen min-w-0", !isLanding && "pb-20 md:ml-64 md:pb-0")}>
        {children}
      </div>

      {/* Floating Toasts container */}
      <div className="fixed bottom-20 right-4 z-50 flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2 pointer-events-none md:bottom-4">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={cn(
              "flex items-start gap-3 rounded-xl border border-border/80 bg-popover/90 p-4 text-foreground shadow-2xl backdrop-blur-xl pointer-events-auto transition-all duration-300",
              t.type === "success" && "border-l-4 border-l-white/50",
              t.type === "error" && "border-l-4 border-l-white/25",
              t.type === "info" && "border-l-4 border-l-accent"
            )}
          >
            {t.type === "success" && <CheckCircle2 className="h-5 w-5 text-foreground shrink-0" />}
            {t.type === "error" && <AlertCircle className="h-5 w-5 text-muted-foreground shrink-0" />}
            {t.type === "info" && <Info className="h-5 w-5 text-accent shrink-0" />}
            
            <div className="flex-1 text-sm font-medium pr-2 text-left">{t.message}</div>
            
            <button
              onClick={() => setToasts((prev) => prev.filter((toast) => toast.id !== t.id))}
              className="text-muted-foreground hover:text-foreground shrink-0 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
