"use client";

import { useEffect } from "react";
import { CheckCircle2, CircleAlert, Info, X } from "lucide-react";
import { useToastStore } from "@/store/toastStore";

export function ToastNotification() {
  const message = useToastStore((state) => state.message);
  const tone = useToastStore((state) => state.tone);
  const hide = useToastStore((state) => state.hide);

  useEffect(() => {
    if (!message) return;
    const timer = window.setTimeout(hide, 2800);
    return () => window.clearTimeout(timer);
  }, [message, hide]);

  if (!message) return null;

  const Icon =
    tone === "success" ? CheckCircle2 : tone === "error" ? CircleAlert : Info;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fade-in pointer-events-none fixed left-1/2 z-[80] w-[min(92vw,420px)] -translate-x-1/2 px-0"
      style={{
        top: "calc(var(--header-h) + var(--safe-top) + 12px)",
      }}
    >
      <div className="pointer-events-auto flex items-start gap-3 rounded-2xl border border-[#333] bg-[#1b1b1b] px-4 py-3 shadow-2xl">
        <Icon
          className={`mt-0.5 h-5 w-5 shrink-0 ${
            tone === "success"
              ? "text-cream"
              : tone === "error"
                ? "text-soft"
                : "text-muted"
          }`}
        />
        <p className="flex-1 text-sm text-cream">{message}</p>
        <button
          type="button"
          onClick={hide}
          className="flex h-11 w-11 items-center justify-center rounded-xl text-muted transition duration-200 hover:text-cream"
          aria-label="Cerrar notificación"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
