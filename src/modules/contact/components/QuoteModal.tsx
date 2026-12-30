"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { QuoteForm } from "./QuoteForm";

const FOCUSABLE_SELECTOR =
  'a[href], button:enabled, textarea:enabled, input:enabled:not([hidden]), select:enabled, [tabindex]:not([tabindex="-1"])';

export function QuoteModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [started, setStarted] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    function showInlineForm() {
      const inline = document.getElementById("demande-devis") ?? document.getElementById("partenariat");
      if (!inline) return false;
      const title = inline.querySelector<HTMLElement>("form h3, [role=status]");
      (title ?? inline).scrollIntoView({ block: "start" });
      title?.focus({ preventScroll: true });
      return true;
    }
    const handleHashChange = () => {
      if (window.location.hash === "#devis") {
        if (showInlineForm()) return;
        if (!panelRef.current && !lastFocusedRef.current)
          lastFocusedRef.current = document.activeElement as HTMLElement;
        setStarted(true);
        setIsOpen(true);
        document.body.style.overflow = "hidden"; // Prevent scrolling behind modal
      } else {
        setIsOpen(false);
        document.body.style.overflow = "unset";
        lastFocusedRef.current?.focus();
        lastFocusedRef.current = null;
      }
    };

    // Check on mount
    handleHashChange();

    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const link = target.closest("a");
      if (link && link.getAttribute("href") === "#devis" && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey) {
        if (showInlineForm()) {
          e.preventDefault();
          return;
        }
        lastFocusedRef.current = link;
        setStarted(true);
        setIsOpen(true);
        document.body.style.overflow = "hidden";
      }
    };

    window.addEventListener("hashchange", handleHashChange);
    window.addEventListener("click", handleClick);
    return () => {
      window.removeEventListener("hashchange", handleHashChange);
      window.removeEventListener("click", handleClick);
    };
  }, []);

  const closeModal = () => {
    window.location.hash = "";
  };

  // Focus trap + Escape-to-close, active only while the modal is open.
  useEffect(() => {
    if (!isOpen) return;

    const panel = panelRef.current;
    const controls = () => Array.from(panel?.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR + ", summary") ?? [])
      .filter(el => el.getClientRects().length && el.tabIndex >= 0);
    controls()?.[0]?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeModal();
        return;
      }
      const focusables = controls();
      if (e.key !== "Tab" || !focusables || focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  if (!started) return null;

  return (
    <div hidden={!isOpen} className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-2 sm:p-5 animate-in fade-in duration-200">
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="quote-modal-title"
        className="bg-white rounded-3xl w-full max-w-[610px] shadow-2xl overflow-hidden relative max-h-[96dvh] flex flex-col animate-in zoom-in-95 duration-200"
      >
        <div className="flex items-center justify-between gap-2 pl-5 pr-3 py-2 sm:pl-9 bg-primary text-white">
          <h2 id="quote-modal-title" className="text-base sm:text-lg font-bold font-heading"><span className="text-orange-300">Mon devis</span> · Dépannage 49</h2>
          <button
            onClick={closeModal}
            aria-label="Fermer"
            className="shrink-0 p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="overflow-y-auto overscroll-contain min-w-0">
          <QuoteForm source="devis" />
        </div>
      </div>
    </div>
  );
}
