"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { X } from "lucide-react";

const STORAGE_KEY = "kov-newsletter-popup-seen-at";
const DISMISS_DAYS = 30;

type Status = "idle" | "error" | "success";

function shouldShowPopup() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return true;
    const seenAt = Number(raw);
    if (!Number.isFinite(seenAt)) return true;
    const daysSince = (Date.now() - seenAt) / (1000 * 60 * 60 * 24);
    return daysSince >= DISMISS_DAYS;
  } catch {
    return true;
  }
}

function markPopupSeen() {
  try {
    localStorage.setItem(STORAGE_KEY, String(Date.now()));
  } catch {
    // ignore
  }
}

/**
 * Newsletter popup, split modal: product photo left, content right.
 * Shows once, then stays hidden for 30 days after dismiss/submit.
 * Dismissible via close button, Esc, backdrop click, or "No thank you".
 */
export default function NewsletterPopup() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);

  // Show after a short delay, unless dismissed/submitted within 30 days.
  useEffect(() => {
    if (!shouldShowPopup()) return;
    const timer = window.setTimeout(() => {
      restoreFocusRef.current = document.activeElement as HTMLElement | null;
      setOpen(true);
    }, 5000);
    return () => window.clearTimeout(timer);
  }, []);

  // Focus management + scroll lock while open.
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    inputRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      restoreFocusRef.current?.focus?.();
    };
  }, [open]);

  function close() {
    markPopupSeen();
    setOpen(false);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.stopPropagation();
      close();
      return;
    }
    if (event.key !== "Tab") return;
    // Keep focus inside the dialog.
    const nodes = dialogRef.current?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    if (!nodes || nodes.length === 0) return;
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = email.trim();
    // TODO: connect a newsletter provider (Mailchimp, Buttondown, Resend…) here.
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      setStatus("error");
      return;
    }
    setStatus("success");
    markPopupSeen();
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div
        className="popup-fade absolute inset-0 bg-ink/70"
        aria-hidden="true"
        onClick={close}
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="newsletter-popup-title"
        onKeyDown={handleKeyDown}
        className="popup-enter relative grid max-h-[90vh] w-full max-w-3xl grid-cols-1 overflow-y-auto bg-card shadow-[0_24px_60px_rgba(71,32,0,0.35)] md:max-h-[34rem] md:grid-cols-2 md:overflow-hidden"
      >
        {/* Product panel */}
        <div className="relative hidden md:block">
          <Image
            src="/images/products/reviving-face-serum.jpg"
            alt="KOV Reviving Face Serum in an amber dropper bottle"
            fill
            sizes="(max-width: 768px) 0px, 50vw"
            className="object-cover object-center"
          />
        </div>

        {/* Content panel */}
        <div className="relative p-7 sm:p-9">
          <button
            type="button"
            onClick={close}
            aria-label="Close newsletter signup"
            className="absolute top-4 right-4 flex size-9 cursor-pointer items-center justify-center text-foreground transition-colors hover:bg-taupe"
          >
            <X className="size-5" aria-hidden="true" />
          </button>

          <p className="text-[11px] font-semibold tracking-[0.2em] text-olive uppercase">
            Newsletter
          </p>
          <h2
            id="newsletter-popup-title"
            className="mt-3 font-display text-[clamp(1.7rem,3vw,2.2rem)] leading-[1.1]"
          >
            Notes from the lab.
          </h2>
          <p className="mt-3 text-[0.95rem] leading-relaxed text-muted-foreground">
            New formulas, restocks, and stockist news, plus first word on every
            drop. Straight to your inbox.
          </p>
          <p className="mt-4 text-[11px] leading-relaxed text-muted-foreground">
            By subscribing you agree to receive marketing emails from KOV
            Formulation Laboratory. Unsubscribe at any time.
          </p>

          {status === "success" ? (
            <p
              role="status"
              className="mt-6 border border-olive px-4 py-3 text-sm text-foreground"
            >
              You are on the list. Look out for a note from the lab, new
              formulas, restocks, and stockist news.
            </p>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-6">
              <div className="flex items-stretch border border-ink bg-background">
                <label htmlFor="newsletter-popup-email" className="sr-only">
                  Email address
                </label>
                <input
                  ref={inputRef}
                  id="newsletter-popup-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="Email address"
                  value={email}
                  aria-invalid={status === "error"}
                  aria-describedby={
                    status === "error" ? "newsletter-popup-error" : undefined
                  }
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (status === "error") setStatus("idle");
                  }}
                  className="h-12 min-w-0 flex-1 bg-transparent px-4 text-sm outline-none placeholder:text-muted-foreground/80"
                />
                <button
                  type="submit"
                  className="shrink-0 cursor-pointer bg-ink px-5 text-[11px] font-semibold tracking-[0.18em] text-sand uppercase transition-colors hover:bg-panel focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                >
                  Continue
                </button>
              </div>
              {status === "error" && (
                <p
                  id="newsletter-popup-error"
                  role="alert"
                  className="mt-2 text-sm text-destructive"
                >
                  Enter a valid email address, like name@example.com.
                </p>
              )}
            </form>
          )}

          <button
            type="button"
            onClick={close}
            className="mt-6 block w-full cursor-pointer text-center text-sm underline underline-offset-4 transition-colors hover:text-olive"
          >
            No thank you
          </button>
        </div>
      </div>
    </div>
  );
}
