"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { QuoteForm } from "./QuoteForm";

const FOCUSABLE_SELECTOR =
  'a[href], button:enabled, textarea:enabled, input:enabled:not([hidden]), select:enabled, [tabindex]:not([tabindex="-1"])';

export function QuoteModal() {
  const [isOpen, setIsOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === "#devis") {
        if (!panelRef.current && !lastFocusedRef.current)
          lastFocusedRef.current = document.activeElement as HTMLElement;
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
      if (link && link.getAttribute("href")?.includes("#devis")) {
        lastFocusedRef.current = link;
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
    const controls = () => panel?.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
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

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="quote-modal-title"
        className="bg-white rounded-3xl w-full max-w-2xl shadow-2xl overflow-hidden relative max-h-[90vh] flex flex-col animate-in zoom-in-95 duration-200"
      >
        <div className="flex items-center justify-between gap-2 px-4 py-3 md:px-10 border-b">
          <h2 id="quote-modal-title" className="text-2xl font-bold font-heading text-primary">Demande de devis</h2>
          <button
            onClick={closeModal}
            aria-label="Fermer"
            className="shrink-0 p-2 bg-slate-100 hover:bg-slate-200 rounded-full text-slate-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-4 md:p-10 overflow-y-auto min-w-0 scroll-pt-16">
          <p className="text-slate-500 mb-8">
            Remplissez les champs puis choisissez l’envoi en ligne ou par e-mail.
          </p>

          <QuoteForm source="devis" />
        </div>
      </div>
    </div>
  );
}
