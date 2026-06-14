// Path: src/components/customers/CsvDropzone.tsx
"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import Papa from "papaparse";
import { Upload, FileText, AlertCircle, CheckCircle2, X, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { postForm } from "@/lib/api";

interface CsvDropzoneProps {
  onUploadSuccess: (count: number) => void;
  type?: "customers" | "orders";
}

type UploadState = "idle" | "parsing" | "preview" | "uploading" | "success" | "error";

export function CsvDropzone({ onUploadSuccess, type = "customers" }: CsvDropzoneProps) {
  const [state, setState] = useState<UploadState>("idle");
  const [file, setFile] = useState<File | null>(null);
  const [headers, setHeaders] = useState<string[]>([]);
  const [previewRows, setPreviewRows] = useState<Record<string, string>[]>([]);
  const [totalRows, setTotalRows] = useState(0);
  const [errorMsg, setErrorMsg] = useState("");
  const [uploadedCount, setUploadedCount] = useState(0);

  const onDrop = useCallback((accepted: File[]) => {
    const f = accepted[0];
    if (!f) return;
    setFile(f);
    setState("parsing");
    setErrorMsg("");

    Papa.parse<Record<string, string>>(f, {
      header: true,
      skipEmptyLines: true,
      preview: 5,
      complete: (results) => {
        if (results.data.length === 0) {
          setErrorMsg("CSV appears to be empty or has no valid rows.");
          setState("error");
          return;
        }
        setHeaders(results.meta.fields ?? []);
        setPreviewRows(results.data);
        setState("preview");
      },
      error: () => {
        setErrorMsg("Failed to parse CSV. Ensure the file has headers and valid data.");
        setState("error");
      },
    });

    Papa.parse<unknown>(f, {
      header: true,
      skipEmptyLines: true,
      complete: (r) => setTotalRows(r.data.length),
    });
  }, []);

  const { getRootProps, getInputProps, isDragActive, fileRejections } = useDropzone({
    onDrop,
    accept: { "text/csv": [".csv"] },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024,
  });

  async function handleUpload() {
    if (!file) return;
    setState("uploading");
    try {
      const formData = new FormData();
      formData.append("file", file);
      
      const uploadUrl = type === "orders" ? "/customers/upload-orders" : "/customers/upload";
      const res = await postForm<{ success: boolean; data: { count: number } }>(
        uploadUrl,
        formData
      );
      setUploadedCount(res.data.count);
      setState("success");
      onUploadSuccess(res.data.count);
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Upload failed. Please try again.");
      setState("error");
    }
  }

  function reset() {
    setFile(null);
    setHeaders([]);
    setPreviewRows([]);
    setTotalRows(0);
    setErrorMsg("");
    setState("idle");
  }

  if (state === "success") {
    return (
      <div className="flex flex-col items-center gap-4 rounded-xl border border-emerald-200 bg-emerald-50 p-12 text-center dark:border-emerald-900/40 dark:bg-emerald-950/20">
        <div className="rounded-full bg-emerald-100 dark:bg-emerald-900/30 p-4">
          <CheckCircle2 className="h-8 w-8 text-emerald-600" />
        </div>
        <div>
          <p className="text-lg font-bold text-foreground">
            {uploadedCount.toLocaleString()} {type === "orders" ? "orders" : "customers"} uploaded!
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            {type === "orders"
              ? "Your order transactions have been successfully recorded and customer metrics updated."
              : "Your data is now in AuraFlow and ready for audience segmentation."}
          </p>
        </div>
        <Button variant="outline" onClick={reset}>Upload Another File</Button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {(state === "idle" || state === "parsing") && (
        <>
          <div
            {...getRootProps()}
            className={cn(
              "flex cursor-pointer flex-col items-center justify-center gap-4 rounded-xl border-2 border-dashed px-8 py-14 text-center transition-colors",
              isDragActive
                ? "border-primary bg-primary/5"
                : "border-muted-foreground/25 hover:border-primary/50 hover:bg-muted/20"
            )}
          >
            <input {...getInputProps()} />
            <div className="rounded-2xl bg-primary/10 p-5">
              <Upload className="h-8 w-8 text-primary" />
            </div>
            <div>
              <p className="text-base font-semibold text-foreground">
                {isDragActive
                  ? "Drop the CSV file here"
                  : type === "orders"
                  ? "Drag & drop your orders CSV"
                  : "Drag & drop your customer CSV"}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                or <span className="font-medium text-primary">click to browse</span> · Max 10 MB
              </p>
            </div>
            <div className="flex items-start gap-2 rounded-lg bg-muted px-4 py-2.5 text-left max-w-md">
              <Info className="h-4 w-4 shrink-0 text-muted-foreground mt-0.5" />
              {type === "orders" ? (
                <p className="text-xs text-muted-foreground">
                  <span className="font-semibold text-foreground">Required:</span>{" "}
                  <code className="font-mono">orderId</code>, <code className="font-mono">customerId</code>,{" "}
                  <code className="font-mono">amount</code>
                  <br />
                  <span className="font-semibold text-foreground">Optional:</span>{" "}
                  customerEmail, productName, category, purchaseDate, status
                </p>
              ) : (
                <p className="text-xs text-muted-foreground">
                  <span className="font-semibold text-foreground">Required:</span>{" "}
                  <code className="font-mono">name</code>, <code className="font-mono">email</code>,{" "}
                  <code className="font-mono">totalSpend</code>
                  <br />
                  <span className="font-semibold text-foreground">Optional:</span>{" "}
                  phone, city, age, gender, preferredCategory, orderCount, lastOrderDate, loyaltyTier
                </p>
              )}
            </div>
          </div>

          {fileRejections.length > 0 && (
            <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3">
              <AlertCircle className="h-4 w-4 shrink-0 text-red-500 mt-0.5" />
              <p className="text-sm text-red-700">
                {fileRejections[0]?.errors[0]?.message ?? "Invalid file"}
              </p>
            </div>
          )}

          {state === "parsing" && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
              Parsing file…
            </div>
          )}
        </>
      )}

      {(state === "preview" || state === "uploading") && file && (
        <div className="space-y-4">
          <div className="flex items-center justify-between rounded-lg border border-border bg-muted/30 px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-primary/10 p-2">
                <FileText className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">{file.name}</p>
                <p className="text-xs text-muted-foreground">
                  {totalRows.toLocaleString()} rows · {(file.size / 1024).toFixed(1)} KB
                </p>
              </div>
            </div>
            {state !== "uploading" && (
              <button onClick={reset} className="rounded p-1 text-muted-foreground hover:text-foreground" aria-label="Remove file">
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Preview — first 5 rows
            </p>
            <div className="overflow-x-auto rounded-lg border border-border">
              <table className="w-full text-sm">
                <thead className="border-b border-border bg-muted/50">
                  <tr>
                    {headers.map((h) => (
                      <th key={h} className="whitespace-nowrap px-3 py-2.5 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {previewRows.map((row, i) => (
                    <tr key={i} className="border-b border-border last:border-0 hover:bg-muted/30">
                      {headers.map((h) => (
                        <td key={h} className="max-w-[180px] truncate px-3 py-2 text-foreground" title={row[h]}>
                          {row[h] ?? "—"}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-1.5 text-xs text-muted-foreground">
              Showing 5 of {totalRows.toLocaleString()} rows. All rows will be uploaded.
            </p>
          </div>

          <div className="flex gap-2">
            <Button onClick={handleUpload} disabled={state === "uploading"} className="flex-1">
              {state === "uploading" ? (
                <><span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />Uploading {totalRows.toLocaleString()} {type === "orders" ? "orders" : "customers"}…</>
              ) : (
                <><Upload className="mr-2 h-4 w-4" />Upload {totalRows.toLocaleString()} {type === "orders" ? "Orders" : "Customers"}</>
              )}
            </Button>
            <Button variant="outline" onClick={reset} disabled={state === "uploading"}>Cancel</Button>
          </div>
        </div>
      )}

      {state === "error" && (
        <div className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4 dark:border-red-900/40 dark:bg-red-950/20">
          <AlertCircle className="h-5 w-5 shrink-0 text-red-500 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm font-semibold text-red-700 dark:text-red-400">Upload Failed</p>
            <p className="mt-0.5 text-sm text-red-600 dark:text-red-300">{errorMsg}</p>
          </div>
          <button onClick={reset} className="text-red-400 hover:text-red-600">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
