"use client";

import { useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Download,
  FileText,
  Flame,
  Lock,
  Menu,
  QrCode,
  ShieldCheck,
  Sparkles,
  Upload,
  X,
  Zap,
} from "lucide-react";
import BrandIcon from "./BrandIcon";
import { fraunces, instrumentSerif, jetbrainsMono, spaceGrotesk } from "./fonts";
import { APP_CONFIG, iosUrl, scrollToDownload, smartDownload } from "@/lib/landing/download";
import { HAS_IAP } from "@/lib/landing/copy";

function AppleLogo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
    </svg>
  );
}

const FEATURES = [
  {
    icon: Upload,
    title: "Save Quotes in Seconds",
    body: "Import your My Clippings.txt file, share directly from your favorite reading app, or type passages from physical books.",
  },
  {
    icon: Sparkles,
    title: "Turn Quotes into Minimalist Art",
    body: "Customize backgrounds, typography, author, character, and book details in one tap. Export in HD for Stories, Photos, or PDF.",
  },
  {
    icon: BookOpen,
    title: "Organized by Book",
    body: "Group every highlight automatically by book cover, author, and genre with instant search across your entire library.",
  },
  {
    icon: FileText,
    title: "Export to PDF",
    body: "Turn a single book or your complete quote collection into a clean, readable PDF ready to archive or print.",
  },
  {
    icon: Flame,
    title: "Track Your Reading Streak",
    body: "See your active reading days, quote milestones, and revisit any saved highlight in one tap.",
  },
  {
    icon: Lock,
    title: "100% Private & Zero Ads",
    body: "No account, no cloud tracking, no social feed noise. Your quotes live exclusively on your iPhone.",
  },
];

const STEPS = [
  {
    n: "01",
    title: "Import or capture",
    body: "Bring in your e-reader highlights file, share from any reading app, or type a favorite line in seconds.",
  },
  {
    n: "02",
    title: "Organize automatically",
    body: "CitandoAndo groups quotes by book with automatic covers, author, genre, and instant search.",
  },
  {
    n: "03",
    title: "Design & share",
    body: "Pick a minimalist style and export HD quote cards for Stories, Photos, or clean PDFs.",
  },
];

const FAQ_EN = [
  {
    q: "Where can I download CitandoAndo?",
    a: "CitandoAndo is available on the Apple App Store for iPhone. Tap Download Free or scan the QR code below.",
  },
  {
    q: "Is it free? Do I need an account?",
    a: HAS_IAP
      ? "Downloading and using CitandoAndo is free, with no account and no subscription. An optional one-time Pro purchase unlocks custom colors, photo/book-cover backgrounds, and stickers."
      : "Yes, it is free with no account and no subscription.",
  },
  {
    q: "How do I import highlights from my e-reader?",
    a: 'Connect your Kindle or e-reader to your computer, copy "My Clippings.txt" from the documents folder, send it to your iPhone (AirDrop, iCloud, email), and import it inside Settings. Duplicates are automatically skipped.',
  },
  {
    q: "Does it work with physical books, Apple Books, or Kobo?",
    a: "Yes! Share passages directly from reading apps or type quotes manually from physical books, PDFs, or any source.",
  },
  {
    q: "Are my quotes uploaded to a server?",
    a: "Never. Everything is stored locally on your iPhone. The app only queries book title and author when fetching covers — never the text of your quotes.",
  },
];

export default function LandingSiteEn() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [qrOk, setQrOk] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const navLinks = [
    { label: "Features", href: "#features" },
    { label: "How it works", href: "#how-it-works" },
    { label: "Download", href: "#descargar" },
    { label: "FAQ", href: "#faq" },
    { label: "Support", href: "/en/support" },
  ];

  return (
    <div
      className={`landing ${fraunces.variable} ${instrumentSerif.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} min-h-screen bg-paper text-ink font-grotesk`}
    >
      {/* Header */}
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="bg-ink text-paper">
          <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-4 py-2 text-[11px] sm:text-xs font-jbmono tracking-[0.14em] uppercase">
            <Sparkles className="h-3.5 w-3.5 text-gold shrink-0" />
            <span className="truncate">Available on the App Store · Save Book Quotes &amp; Highlights</span>
            <Sparkles className="h-3.5 w-3.5 text-gold shrink-0" />
          </div>
        </div>
        <div className="bg-paper/90 backdrop-blur-xl border-b border-ink/10">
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
                  book quotes · iPhone
                </span>
              </span>
            </a>

            <div className="hidden lg:flex items-center gap-7">
              {navLinks.map((l) =>
                l.href.startsWith("/") ? (
                  <Link key={l.href} href={l.href} className="text-[13.5px] font-medium tracking-wide text-ink/70 hover:text-ink transition">
                    {l.label}
                  </Link>
                ) : (
                  <a key={l.href} href={l.href} className="text-[13.5px] font-medium tracking-wide text-ink/70 hover:text-ink transition">
                    {l.label}
                  </a>
                )
              )}
              <Link href="/" className="font-jbmono text-[11px] uppercase tracking-[0.16em] text-ink/60 hover:text-ink border border-ink/15 rounded-full px-2.5 py-1 transition">
                ES
              </Link>
            </div>

            <div className="hidden lg:flex items-center gap-3">
              <button
                onClick={() => smartDownload()}
                className="rounded-full bg-clay-deep px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#a8381a]"
              >
                Download Free
              </button>
            </div>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="lg:hidden grid h-10 w-10 place-items-center rounded-full border border-ink/15 bg-paper/70"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </nav>

          {menuOpen && (
            <div className="lg:hidden border-t border-ink/10 bg-paper/95 backdrop-blur-xl px-4 py-4 space-y-1">
              {navLinks.map((l) =>
                l.href.startsWith("/") ? (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-xl px-4 py-3 font-fraunces text-xl hover:bg-ink hover:text-paper transition"
                  >
                    {l.label}
                  </Link>
                ) : (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-xl px-4 py-3 font-fraunces text-xl hover:bg-ink hover:text-paper transition"
                  >
                    {l.label}
                  </a>
                )
              )}
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="block rounded-xl px-4 py-3 font-jbmono text-sm uppercase tracking-widest text-ink/70"
              >
                Ver en Español (ES)
              </Link>
              <button
                onClick={() => {
                  setMenuOpen(false);
                  smartDownload();
                }}
                className="mt-2 w-full rounded-xl bg-clay-deep py-3.5 text-white font-semibold"
              >
                Download Free
              </button>
            </div>
          )}
        </div>
      </header>

      <main>
        {/* Hero */}
        <section id="top" className="relative overflow-hidden bg-paper grain pt-[124px] sm:pt-[142px] pb-16 sm:pb-24">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -top-24 right-[-10%] h-[520px] w-[520px] rounded-full bg-clay/15 blur-[110px]" />
            <div className="absolute top-1/3 left-[-12%] h-[420px] w-[420px] rounded-full bg-gold/25 blur-[100px]" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white/70 px-3.5 py-1.5 shadow-sm">
                  <span className="h-2 w-2 rounded-full bg-[#425F3B]" />
                  <span className="font-jbmono text-[11px] uppercase tracking-[0.16em]">
                    Reading highlights &amp; notes for iPhone
                  </span>
                </div>

                <h1 className="font-fraunces mt-6 text-5xl sm:text-6xl xl:text-[74px] leading-[0.96] tracking-[-0.03em] font-black">
                  Save book quotes that{" "}
                  <span className="italic font-light text-clay">move you.</span>
                </h1>

                <p className="mt-6 max-w-xl text-[16.5px] sm:text-lg leading-relaxed text-ink/70">
                  Your personal library for book quotes, reading highlights, and notes. Import from your reading app or{" "}
                  <span className="font-jbmono text-[13px] bg-ink text-paper px-2 py-0.5 rounded-md">My Clippings.txt</span>, organize by book cover, export to PDF, and turn quotes into minimalist cards in one tap.
                </p>

                <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
                  <a
                    href={iosUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-3 rounded-full bg-clay-deep px-8 py-4 text-[16px] sm:text-lg font-bold text-white shadow-[0_18px_40px_-12px_rgba(199,67,31,0.6)] transition hover:-translate-y-0.5 hover:bg-[#a8381a]"
                  >
                    <AppleLogo className="h-5 w-5" />
                    Download Free
                    <span className="rounded-full bg-black/15 px-2.5 py-0.5 text-[11px] font-jbmono uppercase tracking-widest">
                      App Store
                    </span>
                  </a>
                  <button
                    onClick={() => scrollToDownload()}
                    className="font-jbmono text-[11.5px] uppercase tracking-[0.18em] text-ink/70 hover:text-clay transition text-left sm:text-center"
                  >
                    or scan QR below ↓
                  </button>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink/65">
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-[#425F3B]" /> 100% private · stored on your iPhone
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Zap className="h-4 w-4 text-clay" /> No account · Zero ads
                  </span>
                </div>
              </div>

              {/* Quote Card Preview */}
              <div className="flex justify-center">
                <div className="relative w-full max-w-[360px] rounded-[28px] bg-[#3E563B] p-8 sm:p-10 text-paper shadow-[0_30px_80px_-20px_rgba(22,17,11,0.45)] rotate-[1.2deg]">
                  <span className="font-fraunces text-6xl leading-none text-paper/30 select-none">“</span>
                  <p className="font-fraunces mt-2 text-2xl sm:text-[26px] leading-snug font-medium">
                    It is only with the heart that one can see rightly; what is essential is invisible to the eye.
                  </p>
                  <div className="mt-10 pt-6 border-t border-paper/20 text-center">
                    <p className="font-jbmono text-[11px] uppercase tracking-[0.24em] text-paper/75">The Fox</p>
                    <p className="mt-1 font-jbmono text-[12px] uppercase tracking-[0.18em] text-paper">
                      Antoine de Saint-Exupéry
                    </p>
                    <p className="mt-1 text-sm italic text-paper/75">The Little Prince</p>
                    <p className="mt-5 font-jbmono text-[10px] uppercase tracking-[0.22em] text-paper/55">
                      ● CitandoAndo
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="py-16 sm:py-24 border-t border-ink/10 scroll-mt-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <p className="font-jbmono text-[11px] uppercase tracking-[0.24em] text-clay">Features</p>
            <h2 className="font-fraunces mt-3 text-4xl sm:text-5xl font-black tracking-tight max-w-2xl">
              Everything you read, kept in one calm place.
            </h2>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {FEATURES.map((f) => {
                const Icon = f.icon;
                return (
                  <div key={f.title} className="rounded-3xl border border-ink/10 bg-white/70 p-7 shadow-sm">
                    <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#425F3B]/10 text-[#425F3B]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-fraunces mt-5 text-2xl font-bold tracking-tight">{f.title}</h3>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-ink/70">{f.body}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="py-16 sm:py-24 border-t border-ink/10 scroll-mt-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <p className="font-jbmono text-[11px] uppercase tracking-[0.24em] text-clay">How it works</p>
            <h2 className="font-fraunces mt-3 text-4xl sm:text-5xl font-black tracking-tight">
              From page to quote card in 3 steps.
            </h2>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
              {STEPS.map((s) => (
                <div key={s.n} className="rounded-3xl border border-ink/10 bg-white/60 p-7">
                  <span className="font-jbmono text-xs font-bold tracking-[0.2em] text-clay">{s.n}</span>
                  <h3 className="font-fraunces mt-3 text-2xl font-bold">{s.title}</h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-ink/70">{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Download + QR */}
        <section id="descargar" className="py-16 sm:py-24 scroll-mt-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="relative overflow-hidden rounded-[32px] bg-ink text-paper p-7 sm:p-12">
              <div className="relative grid lg:grid-cols-[1.1fr_0.9fr] gap-10 items-center">
                <div>
                  <p className="font-jbmono text-[11px] uppercase tracking-[0.24em] text-gold">
                    ● Available on the App Store · Free to start
                  </p>
                  <h2 className="font-fraunces mt-3 text-4xl sm:text-6xl font-black leading-[0.95] tracking-tight">
                    Your quotes,<br />
                    <span className="italic font-light text-clay-soft">always with you.</span>
                  </h2>
                  <p className="mt-4 max-w-md text-[15.5px] leading-relaxed text-paper/70">
                    Your library, minimalist card styles, PDF exports, and reading streaks live right on your iPhone — no sign-up required.
                  </p>
                  {HAS_IAP && (
                    <p className="mt-3 max-w-md text-[13.5px] leading-relaxed text-paper/60">
                      Optional one-time Pro upgrade: custom colors, photo &amp; book-cover backgrounds, and stickers. No subscription.
                    </p>
                  )}
                  <div className="mt-7">
                    <a
                      href={iosUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-3 rounded-full bg-clay-deep px-8 py-4 text-[16px] font-bold text-white shadow-xl transition hover:-translate-y-0.5 hover:bg-[#a8381a]"
                    >
                      <Download className="h-5 w-5" />
                      Download on the App Store
                    </a>
                  </div>
                </div>

                <div className="flex flex-col items-center justify-center gap-4">
                  <div id="qr-descarga" className="w-full max-w-[300px] rounded-[26px] bg-paper text-ink p-6 text-center shadow-2xl rotate-[1.2deg]">
                    <BrandIcon size={56} />
                    <p className="font-fraunces mt-3 text-2xl font-black">
                      Citando<em className="font-light text-clay">Ando</em>
                    </p>
                    <p className="font-jbmono text-[10.5px] uppercase tracking-[0.2em] text-ink/70">Save Book Quotes</p>
                    {qrOk ? (
                      <div className="mx-auto mt-4 w-fit rounded-2xl border border-ink/10 bg-white p-3">
                        <img
                          src="/qr-app.svg"
                          alt="QR code to download CitandoAndo on the App Store"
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
                    <p className="mt-3 text-[13px] font-semibold">Scan with your iPhone</p>
                    <p className="text-[12px] text-ink/70">Opens the App Store</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-16 sm:py-24 border-t border-ink/10 scroll-mt-24">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <p className="font-jbmono text-[11px] uppercase tracking-[0.24em] text-clay">FAQ</p>
            <h2 className="font-fraunces mt-3 text-4xl font-black tracking-tight">Common questions</h2>
            <div className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
              {FAQ_EN.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="py-5">
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 text-left font-fraunces text-xl font-bold"
                    >
                      <span>{item.q}</span>
                      <span className="text-clay text-2xl leading-none">{isOpen ? "−" : "+"}</span>
                    </button>
                    {isOpen && <p className="mt-3 text-[15.5px] leading-relaxed text-ink/70">{item.a}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-ink/10 bg-paper py-10">
        <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-4 px-4 sm:px-6 text-sm text-ink/65">
          <p>© {new Date().getFullYear()} {APP_CONFIG.name}. All rights reserved.</p>
          <div className="flex items-center gap-6 font-medium">
            <Link href="/en/support" className="hover:text-ink transition">Support</Link>
            <Link href="/en/privacy" className="hover:text-ink transition">Privacy Policy</Link>
            <Link href="/" className="hover:text-ink transition">Español</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
