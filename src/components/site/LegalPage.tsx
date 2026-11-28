import type { ReactNode } from "react";
import Footer from "./Footer";
import Navbar from "./Navbar";
import SiteHead from "./SiteHead";

export default function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SiteHead title={`${title} · Codetastic`} />
      <Navbar />
      <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-12 md:py-20">
        <h1 className="mb-10 text-[30px] font-bold leading-[1.15] md:text-[38px]">{title}</h1>
        <div className="flex flex-col gap-6 text-[15px] leading-relaxed text-brand-text [&_h2]:mt-4 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-brand-ink [&_h3]:text-base [&_h3]:font-semibold [&_h3]:text-brand-ink [&_a]:text-brand-deep [&_a:hover]:text-brand-ink">
          {children}
        </div>
      </main>
      <Footer />
    </div>
  );
}
