"use client";

import { COPY } from "@/lib/landing/copy";
import { useEffect, useState } from "react";
import { Download, QrCode, ShieldCheck, Zap } from "lucide-react";
import BrandIcon from "./BrandIcon";
import { Reveal } from "./Hero";
import { APP_CONFIG, detectPlatform, iosUrl, smartDownload, scrollToDownload } from "@/lib/landing/download";

/** Logotipo de Apple (el de la manzana mordida), que sí hereda el color del texto. */
function Apple({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
    </svg>
  );
}

/* ── Insignia oficial de Apple ("Descargar en la App Store") ──
   Se usa tal cual la entrega Apple (sin modificarla) y enlaza a la ficha cuando la app está publicada.
   Mientras no lo esté, se muestra la etiqueta informativa de la beta. */
export function StoreButtons({ compact = false, large = false, locale = "es" }: { compact?: boolean; large?: boolean; onSoon?: () => void; locale?: "es" | "en" }) {
  const isEn = locale === "en";
  if (APP_CONFIG.APPLE_LIVE && APP_CONFIG.APPLE_URL !== "#") {
    if (isEn) {
      return (
        <div className="flex">
          <a
            href={APP_CONFIG.APPLE_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Download CitandoAndo on the App Store"
            className="inline-flex items-center gap-3 rounded-xl bg-black px-4 py-2 text-white border border-white/15 transition-transform hover:-translate-y-0.5"
          >
            <Apple className={large ? "h-7 w-7 shrink-0" : "h-6 w-6 shrink-0"} />
            <span className="leading-tight text-left">
              <span className="block text-[10px] tracking-wide opacity-80">Download on the</span>
              <span className={`font-semibold ${large ? "text-[19px]" : "text-[16px]"}`}>App Store</span>
            </span>
          </a>
        </div>
      );
    }
    return (
      <div className="flex">
        <a
          href={APP_CONFIG.APPLE_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Descargar CitandoAndo en la App Store"
          className="inline-block transition-transform hover:-translate-y-0.5"
        >
          <img
            src="/download-on-the-app-store-es-mx/black.svg"
            alt="Descargar en la App Store"
            width={180}
            height={60}
            decoding="async"
            className={large ? "h-14 sm:h-[60px] w-auto" : compact ? "h-11 w-auto" : "h-12 w-auto"}
          />
        </a>
      </div>
    );
  }
  return (
    <div className={`flex ${compact ? "flex-row" : "flex-col sm:flex-row"} gap-2.5`}>
      <div className="flex cursor-default select-none items-center gap-3 rounded-2xl bg-ink px-5 py-3 text-paper">
        <Apple className="h-7 w-7 shrink-0" />
        <span>
          <span className="block text-[10.5px] uppercase tracking-widest opacity-60">{isEn ? "Open beta on" : "Beta abierta en"}</span>
          <span className={`font-bold ${compact ? "text-[15px]" : "text-[17px]"}`}>TestFlight</span>
        </span>
      </div>
    </div>
  );
}

/* ── Botón inteligente (abre la tienda de tu móvil) ─── */
export function SmartDownloadButton({ big = false, light = false, openStore = false, locale = "es" }: { big?: boolean; light?: boolean; openStore?: boolean; locale?: "es" | "en" }) {
  const isEn = locale === "en";
  const [platform, setPlatform] = useState<"ios" | "other">("other");
  // Se detecta tras la hidratación para que el HTML del servidor y el del cliente coincidan.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setPlatform(detectPlatform()), []);
  const store = APP_CONFIG.APPLE_LIVE ? "App Store" : "TestFlight";
  return (
    <button
      onClick={openStore ? () => { window.open(iosUrl(), "_blank", "noopener"); } : smartDownload}
      className={`group flex items-center justify-center gap-3 rounded-full font-bold transition-all hover:-translate-y-0.5 ${
        big ? "px-8 py-4 text-[16px] sm:text-lg" : "px-7 py-3.5 text-[15px]"
      } ${light ? "bg-paper text-ink hover:bg-white shadow-xl" : "bg-clay-deep text-white shadow-[0_18px_40px_-12px_rgba(199,67,31,0.6)] hover:bg-[#a8381a]"}`}
    >
      {platform === "ios" ? <Apple className="h-5 w-5" /> : <Download className="h-5 w-5" />}
      {isEn ? "Download Free" : "Descargar gratis"}
      <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-jbmono uppercase tracking-widest ${light ? "bg-ink/10" : "bg-black/15"}`}>{store}</span>
    </button>
  );
}

/* ── Sección principal de descarga ──────────────────── */
export function DownloadSection({ locale = "es" }: { locale?: "es" | "en" }) {
  const isEn = locale === "en";
  const [qrOk, setQrOk] = useState(true);
  return (
    <section id="descargar" className="defer-section bg-paper py-16 sm:py-24 scroll-mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] bg-ink text-paper grain-light">
            <div className="pointer-events-none absolute inset-0 dot-grid-light opacity-40" />
            <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-clay/25 blur-[90px]" />
            <div className="absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-[#425F3B]/60 blur-[90px]" />
            <div className="relative grid lg:grid-cols-[1.1fr_0.9fr] gap-10 p-7 sm:p-12">
              <div>
                <p className="font-jbmono text-[11px] uppercase tracking-[0.24em] text-gold">
                  ● {isEn ? "Now on the App Store · free to start" : COPY.storeFree}
                </p>
                <h2 className="font-fraunces mt-3 text-4xl sm:text-6xl font-black leading-[0.95] tracking-tight">
                  {isEn ? (
                    <>Keep it in your pocket.<br /><span className="italic font-light text-clay-soft">Highlight and share.</span></>
                  ) : (
                    <>Llévala en el bolsillo.<br /><span className="italic font-light text-clay-soft">Subraya y comparte.</span></>
                  )}
                </h2>
                <p className="mt-4 max-w-md text-[15.5px] leading-relaxed text-paper/65">
                  {isEn
                    ? "Everything you've seen — library, styles, PDF export, and shareable images — lives inside the app and never even asks for your email."
                    : "Todo lo que has visto —biblioteca, estilos e imágenes listas para compartir— vive dentro de la app y no te pide ni el email."}
                </p>
                {COPY.proNote && (
                  <p className="mt-3 max-w-md text-[13.5px] leading-relaxed text-paper/65">
                    {isEn
                      ? "Optional one-time Pro upgrade: custom colors, photo or book-cover backgrounds, and stickers. No subscription."
                      : COPY.proNote}
                  </p>
                )}
                <div className="mt-5 flex flex-wrap gap-2 text-[12.5px] font-semibold">
                  {(isEn
                    ? [
                        { icon: <Apple className="h-3.5 w-3.5" />, t: "iOS only for now" },
                        { icon: <Zap className="h-3.5 w-3.5" />, t: "No account" },
                        { icon: <ShieldCheck className="h-3.5 w-3.5" />, t: "Your quotes, on your iPhone" },
                      ]
                    : [
                        { icon: <Apple className="h-3.5 w-3.5" />, t: "Solo en iOS por ahora" },
                        { icon: <Zap className="h-3.5 w-3.5" />, t: "Sin registro" },
                        { icon: <ShieldCheck className="h-3.5 w-3.5" />, t: "Tus citas, en tu iPhone" },
                      ]
                  ).map((b) => (
                    <span key={b.t} className="flex items-center gap-1.5 rounded-full border border-paper/15 bg-paper/[0.06] px-3.5 py-1.5">{b.icon}{b.t}</span>
                  ))}
                </div>
                <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-3">
                  <SmartDownloadButton big openStore locale={locale} />
                </div>
                <div className="mt-4">
                  <StoreButtons compact large onSoon={scrollToDownload} locale={locale} />
                </div>
              </div>

              <div className="flex flex-col items-center justify-center gap-4">
                <div id="qr-descarga" className="w-full max-w-[320px] rounded-[26px] bg-paper text-ink p-6 text-center shadow-2xl rotate-[1.5deg]">
                  <BrandIcon size={64} />
                  <p className="font-fraunces mt-3 text-2xl font-black">Citando<em className="font-light text-clay">Ando</em></p>
                  <p className="font-jbmono text-[10.5px] uppercase tracking-[0.2em] text-ink/70">{isEn ? "kindle → image → IG" : "kindle → imagen → IG"}</p>
                  {qrOk ? (
                    <div className="mx-auto mt-4 w-fit rounded-2xl border border-ink/10 bg-white p-3">
                      <img
                        src="/qr-app.svg"
                        alt={isEn ? "QR code to download CitandoAndo" : "QR para descargar CitandoAndo"}
                        width={160}
                        height={160}
                        className="h-40 w-40"
                        loading="lazy"
                        decoding="async"
                        onError={() => setQrOk(false)}
                      />
                    </div>
                  ) : (
                    <div className="mx-auto mt-4 grid h-40 w-40 place-items-center rounded-2xl border border-ink/10 bg-ink/[0.04]">
                      <QrCode className="h-10 w-10 text-ink/30" />
                    </div>
                  )}
                  <p className="mt-3 text-[13px] font-semibold">{isEn ? "Scan with your iPhone 📱" : "Escanea con tu móvil 📱"}</p>
                  <p className="text-[12px] text-ink/70">{isEn ? "Opens the App Store" : "Te lleva a la App Store"}</p>
                </div>
                <p className="font-jbmono text-[10.5px] uppercase tracking-[0.2em] text-paper/70">
                  {isEn ? "Available on App Store · iPhone only" : "Disponible en App Store · solo iPhone"}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ── Barra fija de descarga (aparece al hacer scroll) ── */
export function StickyDownloadBar({ locale = "es" }: { locale?: "es" | "en" }) {
  const isEn = locale === "en";
  const [show, setShow] = useState(false);

  useEffect(() => {
    let inDownload = false;
    const dl = document.getElementById("descargar");
    const io = new IntersectionObserver(([e]) => { inDownload = e.isIntersecting; }, { threshold: 0.15 });
    if (dl) io.observe(dl);
    const onScroll = () => setShow(window.scrollY > 650 && !inDownload);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);

  return (
    <aside aria-label={isEn ? "Download the app" : "Descargar la app"} className={`fixed inset-x-0 bottom-0 z-50 px-3 pb-3 transition-all duration-500 ${show ? "translate-y-0 opacity-100" : "translate-y-24 opacity-0 pointer-events-none"}`}>
      <div className="mx-auto flex max-w-xl items-center gap-3 rounded-2xl border border-paper/10 bg-ink/95 backdrop-blur-xl px-4 py-3 shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
        <BrandIcon size={38} />
        <div className="min-w-0 flex-1 leading-tight">
          <p className="truncate text-[14px] font-bold text-paper">{isEn ? "CitandoAndo · free" : "CitandoAndo · gratis"}</p>
          <p className="truncate font-jbmono text-[10px] uppercase tracking-widest text-paper/70">{isEn ? "your highlights → Instagram" : "tus subrayados → Instagram"}</p>
        </div>
        <button onClick={smartDownload} className="flex shrink-0 items-center gap-1.5 rounded-full bg-clay-deep px-5 py-2.5 text-[13.5px] font-bold text-white transition hover:bg-clay-text">
          <Download className="h-4 w-4" /> {isEn ? "Download" : "Descargar"}
        </button>
      </div>
    </aside>
  );
}
