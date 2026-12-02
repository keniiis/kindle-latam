"use client";

import { useCallback, useState } from "react";
import Navbar from "./Navbar";
import Hero from "./Hero";
import { TransformSection } from "./Transform";
import Audience from "./Audience";
import { DownloadSection, StickyDownloadBar } from "./Download";
import ReadingSection from "./Reading";
import { HowItWorks, TemplatesGallery, Privacy, Faq, FinalCta, Footer } from "./Landing";
import { scrollToDownload, smartDownload } from "@/lib/landing/download";
import { fraunces, instrumentSerif, jetbrainsMono, spaceGrotesk } from "./fonts";

export default function LandingSite({ locale = "es" }: { locale?: "es" | "en" }) {
  const isEn = locale === "en";
  const [globalToast, setGlobalToast] = useState<string | null>(null);

  const toast = useCallback((m: string) => {
    setGlobalToast(m);
    setTimeout(() => setGlobalToast(null), 3400);
  }, []);

  const handleDownload = useCallback(() => {
    smartDownload();
  }, []);

  const handleUseTemplate = useCallback(() => {
    scrollToDownload();
    toast(
      isEn
        ? "All styles live inside the app — download it free. 👇"
        : "Los estilos viven dentro de la app — descárgala gratis. 👇"
    );
  }, [toast, isEn]);

  return (
    <div className={`landing ${fraunces.variable} ${instrumentSerif.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} min-h-screen bg-paper text-ink font-grotesk`}>
      <Navbar onDownload={handleDownload} locale={locale} />
      <main>
        <Hero onPrimary={handleDownload} locale={locale} />
        <TransformSection locale={locale} />
        <Audience onStart={handleDownload} locale={locale} />
        <HowItWorks locale={locale} />
        <ReadingSection locale={locale} />
        <DownloadSection locale={locale} />
        <TemplatesGallery onUse={handleUseTemplate} locale={locale} />
        <Privacy locale={locale} />
        <Faq locale={locale} />
        <FinalCta locale={locale} />
      </main>
      <Footer locale={locale} />
      <StickyDownloadBar locale={locale} />
      {globalToast && (
        <div className="fixed bottom-20 sm:bottom-6 left-1/2 z-[70] -translate-x-1/2 rounded-full bg-ink px-5 py-3 text-[13.5px] font-medium text-paper shadow-2xl max-w-[90vw] text-center">
          {globalToast}
        </div>
      )}
    </div>
  );
}
