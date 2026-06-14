// Path: src/app/customers/page.tsx
"use client";

import { useState } from "react";
import { PageShell } from "@/components/layout/PageShell";
import { CsvDropzone } from "@/components/customers/CsvDropzone";
import { CustomerTable } from "@/components/customers/CustomerTable";
import { Button } from "@/components/ui/button";
import { useCustomers } from "@/hooks/useCustomers";
import { ChevronLeft, ChevronRight, Users, Download } from "lucide-react";
import { cn } from "@/lib/utils";
import { showToast } from "@/lib/toast";

const PAGE_SIZE = 15;

export default function CustomersPage() {
  const [page, setPage] = useState(1);
  const { customers, total, isLoading, mutate } = useCustomers(page, PAGE_SIZE);
  const totalPages = Math.ceil(total / PAGE_SIZE) || 1;

  const [uploadType, setUploadType] = useState<"customers" | "orders">("customers");

  function handleUploadSuccess(count: number) {
    mutate();
    setPage(1);
    showToast(`${count.toLocaleString()} ${uploadType === "orders" ? "orders" : "customer"} records uploaded successfully!`, "success");
  }

  return (
    <PageShell
      title="Customer Data"
      description="Upload customer and transaction CSV files to browse your audience"
      actions={
        total > 0 ? (
          <div className="flex items-center gap-2 rounded-lg border border-border bg-muted/40 px-3 py-1.5">
            <Users className="h-4 w-4 text-primary" />
            <span className="text-sm font-semibold text-foreground">{total.toLocaleString()}</span>
            <span className="text-sm text-muted-foreground">customers</span>
          </div>
        ) : undefined
      }
    >
      <div className="space-y-8">
        <section>
          <div className="mb-4 flex gap-4 border-b border-border/60 pb-1">
            <button
              onClick={() => setUploadType("customers")}
              className={cn(
                "pb-2 px-1 text-sm font-bold border-b-2 transition-all relative top-[2px] cursor-pointer",
                uploadType === "customers"
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              )}
            >
              Upload Customer CSV
            </button>
            <button
              onClick={() => setUploadType("orders")}
              className={cn(
                "pb-2 px-1 text-sm font-bold border-b-2 transition-all relative top-[2px] cursor-pointer",
                uploadType === "orders"
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              )}
            >
              Upload Orders CSV
            </button>
          </div>
          <div className="mb-4 space-y-2">
            <p className="mt-0.5 text-xs text-muted-foreground">
              {uploadType === "orders" ? (
                <>
                  Required columns: <code className="font-mono">orderId</code>,{" "}
                  <code className="font-mono">customerId</code> or <code className="font-mono">customerEmail</code>, and{" "}
                  <code className="font-mono">amount</code>. Automatically recalculates customer spends and loyalty tiers.
                </>
              ) : (
                <>
                  Required columns: <code className="font-mono">name</code>, <code className="font-mono">email</code>,{" "}
                  <code className="font-mono">totalSpend</code>. Automatically parses categories and loyalty tiers.
                </>
              )}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <span className="text-xs font-semibold text-foreground">Test Datasets:</span>
              <a
                href="/customers.csv"
                download="customers.csv"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline hover:text-primary/80 transition-colors cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" /> Download Sample Customers CSV
              </a>
              <span className="text-muted-foreground/30 text-xs">|</span>
              <a
                href="/orders.csv"
                download="orders.csv"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline hover:text-primary/80 transition-colors cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" /> Download Sample Orders CSV
              </a>
            </div>
          </div>
          <CsvDropzone type={uploadType} onUploadSuccess={handleUploadSuccess} />
        </section>

        <div className="flex items-center gap-3">
          <div className="h-px flex-1 bg-border" />
          <span className="whitespace-nowrap text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {total > 0 ? `${total.toLocaleString()} customer records` : "Customer Records"}
          </span>
          <div className="h-px flex-1 bg-border" />
        </div>

        <section className="space-y-3">
          <CustomerTable customers={customers} isLoading={isLoading} />

          {totalPages > 1 && (
            <div className="flex items-center justify-between pt-1">
              <p className="text-sm text-muted-foreground">
                Page <span className="font-semibold text-foreground">{page}</span> of{" "}
                <span className="font-semibold text-foreground">{totalPages}</span>
                {" "}— showing {Math.min((page - 1) * PAGE_SIZE + 1, total).toLocaleString()}–
                {Math.min(page * PAGE_SIZE, total).toLocaleString()} of {total.toLocaleString()}
              </p>
              <div className="flex items-center gap-1.5">
                <Button variant="outline" size="sm" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1 || isLoading}>
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  const pageNum = totalPages <= 5 ? i + 1 : page <= 3 ? i + 1 : page >= totalPages - 2 ? totalPages - 4 + i : page - 2 + i;
                  return (
                    <Button key={pageNum} variant={page === pageNum ? "default" : "outline"} size="sm" className="w-8" onClick={() => setPage(pageNum)} disabled={isLoading}>
                      {pageNum}
                    </Button>
                  );
                })}
                <Button variant="outline" size="sm" onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages || isLoading}>
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
        </section>
      </div>
    </PageShell>
  );
}
