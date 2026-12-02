"use client";

import { useEffect, useState } from "react";
import { Menu, X, Sparkles } from "lucide-react";
import BrandIcon from "./BrandIcon";

export default function Navbar({ onDownload, locale = "es" }: { onDownload: () => void; locale?: "es" | "en" }) {
  const isEn = locale === "en";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 24);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  const links = isEn
    ? [
        { label: "Before / After", href: "#demo" },
        { label: "Who is it for?", href: "#para-quien" },
        { label: "The App", href: "#descargar" },
        { label: "Your Reading", href: "#tu-lectura" },
        { label: "Templates", href: "#plantillas" },
        { label: "FAQ", href: "#faq" },
        { label: "Support", href: "/en/support" },
      ]
    : [
        { label: "Antes / Después", href: "#demo" },
        { label: "¿Para quién?", href: "#para-quien" },
        { label: "La app", href: "#descargar" },
        { label: "Tu lectura", href: "#tu-lectura" },
        { label: "Plantillas", href: "#plantillas" },
        { label: "FAQ", href: "#faq" },
        { label: "Blog", href: "/blog" },
      ];

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* announcement */}
      <div className="bg-ink text-paper relative overflow-hidden">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-4 py-2 text-[11px] sm:text-xs font-jbmono tracking-[0.14em] uppercase">
          <Sparkles className="h-3.5 w-3.5 text-gold" />
          <span className="truncate">
            {isEn
              ? "Now on the App Store · your highlights → Instagram"
              : "Ya disponible en App Store · tus subrayados → Instagram"}
          </span>
          <Sparkles className="h-3.5 w-3.5 text-gold" />
        </div>
      </div>
      <div
        className={`transition-all duration-500 border-b ${
          scrolled ? "bg-paper/85 backdrop-blur-xl border-ink/10 shadow-[0_8px_30px_rgba(22,17,11,0.08)]" : "bg-transparent border-transparent"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 py-3">
          <a href="#top" className="group flex items-center gap-3">
            <span className="shadow-lg rounded-xl overflow-hidden block transition group-hover:rotate-[-4deg]">
              <BrandIcon size={40} />
            </span>
            <span className="leading-none">
              <span className="font-fraunces block text-[19px] font-black tracking-tight">
                Citando<span className="italic font-light text-[#9a3216]">Ando</span>
              </span>
              <span className="font-jbmono text-[10px] uppercase tracking-[0.22em] text-ink/70">
                {isEn ? "kindle → image → IG" : "kindle → imagen → IG"}
              </span>
            </span>
          </a>

          <div className="hidden lg:flex items-center gap-7">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="link-draw text-[13.5px] font-medium tracking-wide text-ink/70 hover:text-ink">
                {l.label}
              </a>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <a
              href={isEn ? "/" : "/en"}
              className="font-jbmono text-[11px] uppercase tracking-[0.16em] text-ink/60 hover:text-ink border border-ink/15 rounded-full px-2.5 py-1 transition"
            >
              {isEn ? "ES" : "EN"}
            </a>
            <button
              onClick={onDownload}
              className="group relative overflow-hidden rounded-full bg-clay-deep px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-clay-text"
            >
              <span className="relative z-10">{isEn ? "Download Free" : "Descargar gratis"}</span>
            </button>
          </div>

          <button onClick={() => setOpen(!open)} aria-label={open ? (isEn ? "Close menu" : "Cerrar menú") : (isEn ? "Open menu" : "Abrir menú")} aria-expanded={open} className="lg:hidden grid h-10 w-10 place-items-center rounded-full border border-ink/15 bg-paper/70 backdrop-blur">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>

        {open && (
          <div className="lg:hidden border-t border-ink/10 bg-paper/95 backdrop-blur-xl px-4 py-4 space-y-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 font-fraunces text-xl hover:bg-ink hover:text-paper transition"
              >
                {l.label}
              </a>
            ))}
            <a
              href={isEn ? "/" : "/en"}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-4 py-3 font-jbmono text-sm uppercase tracking-widest text-ink/70"
            >
              {isEn ? "Ver en Español (ES)" : "View in English (EN)"}
            </a>
            <button onClick={() => { setOpen(false); onDownload(); }} className="mt-2 w-full rounded-xl bg-clay py-3.5 text-white font-semibold">
              {isEn ? "Download Free" : "Descargar gratis"}
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
