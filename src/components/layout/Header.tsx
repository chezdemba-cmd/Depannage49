"use client";

import { useState, useEffect, useId, useRef } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { buttonVariants } from "@/components/ui/button";
import { Menu, X, Phone, ChevronDown, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { getServicesList } from "@/modules/services";

const services = getServicesList();

function CatalogueMenu({ inDrawer = false, onSelect }: {
  inDrawer?: boolean;
  onSelect?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const pathname = usePathname();
  const container = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function closeOutside(event: Event) {
      if (!container.current?.contains(event.target as Node)) setOpen(false);
    }
    function onEscape(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    }
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    document.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      document.removeEventListener("keydown", onEscape);
    };
  }, [open]);

  function focusItem(edge: "first" | "last") {
    const links = container.current?.querySelectorAll<HTMLAnchorElement>("a");
    if (links?.length) links[edge === "first" ? 0 : links.length - 1].focus();
  }

  function handleKeys(event: React.KeyboardEvent<HTMLDivElement>) {
    const { key } = event;
    if (key !== "ArrowDown" && key !== "ArrowUp" && key !== "Home" && key !== "End") return;
    if (!open && (key === "Home" || key === "End")) return;
    event.preventDefault();
    if (event.target === trigger.current || key === "Home" || key === "End") {
      const edge = key === "ArrowUp" || key === "End" ? "last" : "first";
      if (open) focusItem(edge);
      else {
        setOpen(true);
        requestAnimationFrame(() => focusItem(edge));
      }
      return;
    }
    const links = Array.from(container.current?.querySelectorAll("a") ?? []);
    const current = links.findIndex(link => link === event.target);
    if (current >= 0) links[(current + (key === "ArrowDown" ? 1 : -1) + links.length) % links.length].focus();
  }

  function select() {
    setOpen(false);
    onSelect?.();
  }

  return (
    <div ref={container} onKeyDown={handleKeys} className={inDrawer ? "w-full" : "xl:relative"}>
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={event => {
          if (!open && event.detail === 0) requestAnimationFrame(() => focusItem("first"));
          setOpen(!open);
        }}
        className={cn(
          "flex items-center gap-1.5 rounded-lg font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
          inDrawer ? "w-full justify-between text-lg" : "min-h-11 px-2.5 text-sm hover:bg-slate-100",
          !inDrawer && (open || pathname.startsWith("/services")) && "bg-slate-100 text-primary"
        )}
      >
        Catalogue
        <ChevronDown aria-hidden="true" className={cn("size-4 transition-transform", open && "rotate-180")} />
      </button>
      <div
        id={panelId}
        hidden={!open}
        className={cn(
          "text-primary",
          inDrawer
            ? "mt-3 border-l border-slate-200 pl-2"
            : "absolute inset-x-4 top-full z-50 mx-auto max-h-[calc(100dvh-6.5rem)] max-w-80 overflow-y-auto overscroll-contain rounded-2xl border border-slate-200 bg-white p-2 shadow-xl md:inset-x-auto md:left-[calc(50%-19rem)] md:w-80 xl:left-0 xl:mt-2"
        )}
      >
        <Link
          href="/services"
          onClick={select}
          aria-current={pathname === "/services" ? "page" : undefined}
          className="mb-1 flex min-h-11 items-center justify-between rounded-xl bg-primary px-3 text-sm font-semibold text-white hover:bg-primary/90"
        >
          Tous les services <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
        {services.map(({ id, title, icon: Icon, color, bg }) => (
          <Link
            key={id}
            href={`/services/${id}`}
            aria-current={pathname === `/services/${id}` ? "page" : undefined}
            onClick={select}
            className="flex min-h-11 items-center gap-3 rounded-xl px-2.5 py-1.5 text-sm font-medium hover:bg-slate-50 focus-visible:bg-slate-100 aria-[current=page]:bg-slate-100"
          >
            <span className={cn("grid size-8 shrink-0 place-items-center rounded-lg", bg, color)}>
              <Icon className="size-[18px]" aria-hidden="true" />
            </span>
            {title}
          </Link>
        ))}
      </div>
    </div>
  );
}

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const drawer = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const panel = drawer.current;
    const button = opener.current;
    const wide = window.matchMedia("(min-width: 80rem)");
    function closeWide() {
      if (wide.matches) setMobileMenuOpen(false);
    }
    panel?.querySelector("button")?.focus();
    function keys(event: KeyboardEvent) {
      if (!panel) return;
      if (event.key === "Escape" && !panel.querySelector('[aria-expanded="true"]')) {
        setMobileMenuOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const links = Array.from(panel.querySelectorAll<HTMLElement>("button, a[href]"))
        .filter(el => el.getClientRects().length);
      const first = links[0], last = links.at(-1);
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }
    document.addEventListener("keydown", keys, true);
    wide.addEventListener("change", closeWide);
    return () => {
      document.removeEventListener("keydown", keys, true);
      wide.removeEventListener("change", closeWide);
      if (!document.querySelector('[aria-labelledby="quote-modal-title"]')) button?.focus();
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300",
        isScrolled
          ? "bg-white/90 backdrop-blur-md shadow-sm py-3"
          : "bg-transparent py-5"
      )}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex shrink-0 items-center gap-2">
            <Image
              src="/logo.png"
              alt="Logo Dépannage 49 - Entreprise multiservices Angers"
              width={180}
              height={50}
              className="h-10 w-auto object-contain"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Navigation principale" className="flex items-center gap-6 md:max-xl:ml-6 max-xl:[&>a]:hidden">
            <Link
              href="/entreprise"
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              L&apos;entreprise
            </Link>
            
            <CatalogueMenu />
            <Link
              href="/clients"
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              Nos clients
            </Link>
            <Link
              href="/realisations"
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              Réalisations
            </Link>
            <Link
              href="/actualites"
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              Conseils & Actualités
            </Link>
            <Link
              href="/contact"
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              Contact
            </Link>
          </nav>

          <div className="ml-auto mr-4 hidden items-center gap-3 md:flex xl:mx-0 xl:gap-4">
            <div className="mr-2 hidden items-center gap-3 xl:flex">
              <a href="https://www.facebook.com/profile.php?id=61592804099219" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-primary transition-colors">
                <span className="sr-only">Facebook</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="https://www.tiktok.com/@depannage49" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-primary transition-colors">
                <span className="sr-only">TikTok</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>
              </a>
            </div>
            <a 
              href="#devis"
              className={cn(buttonVariants(), "max-xl:h-11 bg-primary hover:bg-primary/90 text-white font-medium")}
            >
              Demander un devis
            </a>
            <a 
              href="tel:+33759046370"
              className={cn(buttonVariants({ variant: "outline" }), "max-xl:h-11 border-secondary text-primary hover:bg-secondary hover:text-primary group")}
            >
              <Phone className="mr-2 h-4 w-4 group-hover:animate-pulse" />
              Urgence
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            ref={opener}
            aria-expanded={mobileMenuOpen}
            aria-haspopup="dialog"
            className="inline-flex size-11 shrink-0 items-center justify-center text-slate-800 xl:hidden"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Ouvrir le menu"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            ref={drawer}
            role="dialog"
            aria-label="Menu principal"
            aria-modal="true"
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", bounce: 0, duration: 0.4 }}
            className="fixed inset-x-0 top-0 z-50 h-dvh bg-white"
          >
            <div className="flex flex-col h-full overflow-y-auto">
              <div className="flex items-center justify-between p-4 border-b">
                <Image
                  src="/logo.png"
                  alt="Logo Dépannage 49 - Entreprise multiservices Angers"
                  width={150}
                  height={40}
                  className="h-8 w-auto object-contain"
                />
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Fermer le menu"
                  className="p-2 text-slate-500 hover:text-slate-800"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto py-6 px-4">
                <nav className="flex flex-col gap-6">
                  <Link
                    href="/"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-lg font-medium"
                  >
                    Accueil
                  </Link>
                  <Link
                    href="/entreprise"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-lg font-medium"
                  >
                    L&apos;entreprise
                  </Link>
                  <CatalogueMenu inDrawer onSelect={() => setMobileMenuOpen(false)} />
                  <Link
                    href="/clients"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-lg font-medium"
                  >
                    Nos clients
                  </Link>
                  <Link
                    href="/realisations"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-lg font-medium"
                  >
                    Réalisations
                  </Link>
                  <Link
                    href="/actualites"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-lg font-medium"
                  >
                    Conseils & Actualités
                  </Link>
                  <Link
                    href="/contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-lg font-medium"
                  >
                    Contact
                  </Link>
                </nav>
              </div>
              <div className="p-4 border-t flex flex-col gap-3">
                <a 
                  href="#devis" 
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(buttonVariants(), "w-full bg-primary")}
                >
                  Demander un devis
                </a>
                <a 
                  href="tel:+33759046370"
                  className={cn(buttonVariants({ variant: "outline" }), "w-full border-secondary text-primary")}
                >
                  <Phone className="mr-2 h-4 w-4" />
                  Appeler une urgence
                </a>
                <div className="flex items-center justify-center gap-4 pt-4 mt-2 border-t border-slate-100">
                  <a href="https://www.facebook.com/profile.php?id=61592804099219" target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-50 rounded-full text-slate-500 hover:text-primary transition-colors">
                    <span className="sr-only">Facebook</span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                  </a>
                  <a href="https://www.tiktok.com/@depannage49" target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-50 rounded-full text-slate-500 hover:text-primary transition-colors">
                    <span className="sr-only">TikTok</span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
