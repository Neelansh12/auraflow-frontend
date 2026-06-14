// Path: src/lib/toast.ts
export function showToast(message: string, type: "success" | "error" | "info" = "success") {
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("toast", {
        detail: { message, type },
      })
    );
  }
}
