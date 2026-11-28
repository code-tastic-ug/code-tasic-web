import type { AppProps } from "next/app";
import { Inter, Space_Grotesk } from "next/font/google";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import "../src/index.css";
import i18n from "../src/i18n";
import { detectLanguage } from "../src/i18n/detect";

const bodyFont = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
});

const headingFont = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-heading",
});

export default function App({ Component, pageProps }: AppProps) {
  const [queryClient] = useState(() => new QueryClient());

  useEffect(() => {
    const detected = detectLanguage();
    if (detected !== i18n.language) {
      i18n.changeLanguage(detected);
    }
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className={`${bodyFont.variable} ${headingFont.variable}`}>
          <Toaster />
          <Sonner />
          <Component {...pageProps} />
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
}
