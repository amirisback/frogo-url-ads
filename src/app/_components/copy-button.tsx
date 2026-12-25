"use client";

import { useEffect, useRef, useState } from "react";
import { CheckIcon, CopyIcon } from "./platform-icons";

interface CopyButtonProps {
  text: string;
  ariaLabel: string;
  copyLabel: string;
  copiedLabel: string;
  failedLabel: string;
  className?: string;
}

function legacyCopy(text: string): boolean {
  const previousFocus =
    document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
  const field = document.createElement("textarea");
  field.value = text;
  field.setAttribute("readonly", "");
  field.className = "fixed top-0 left-0 opacity-0 pointer-events-none";
  document.body.appendChild(field);
  field.select();
  try {
    return document.execCommand("copy");
  } finally {
    field.remove();
    previousFocus?.focus({ preventScroll: true });
  }
}

export function CopyButton({
  text,
  ariaLabel,
  copyLabel,
  copiedLabel,
  failedLabel,
  className = "",
}: CopyButtonProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastMsgRef = useRef<string>("");
  const [announcement, setAnnouncement] = useState<string>("");

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    if (timerRef.current) clearTimeout(timerRef.current);

    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        ok = true;
      } else {
        ok = legacyCopy(text);
      }
    } catch {
      ok = legacyCopy(text);
    }

    const baseMsg = ok ? copiedLabel : failedLabel;
    const uniqueMsg =
      baseMsg === lastMsgRef.current ? `${baseMsg}\u00A0` : baseMsg;
    lastMsgRef.current = uniqueMsg;

    setStatus(ok ? "copied" : "failed");
    setAnnouncement("");
    requestAnimationFrame(() => setAnnouncement(uniqueMsg));

    timerRef.current = setTimeout(() => {
      setStatus("idle");
      setAnnouncement("");
    }, 2000);
  };

  return (
    <span className={`relative inline-flex items-center ${className}`}>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={ariaLabel}
        className={`inline-flex min-h-8 min-w-8 cursor-pointer items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
          status === "copied"
            ? "border-emerald/50 bg-emerald-soft text-emerald-foreground"
            : status === "failed"
              ? "border-destructive/50 bg-destructive/10 text-destructive"
              : "border-code-border bg-code-bg text-code-fg hover:bg-white/10"
        }`}
      >
        {status === "copied" ? (
          <CheckIcon className="h-3.5 w-3.5" />
        ) : (
          <CopyIcon className="h-3.5 w-3.5" />
        )}
        <span>
          {status === "copied"
            ? copiedLabel
            : status === "failed"
              ? failedLabel
              : copyLabel}
        </span>
      </button>
      <span role="status" className="sr-only">
        {announcement}
      </span>
    </span>
  );
}
