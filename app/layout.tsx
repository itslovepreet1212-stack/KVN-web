import type { Metadata } from "next";
import { Archivo, Inter, JetBrains_Mono } from "next/font/google";
import { site } from "@/content/site";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { MotionRuntime } from "@/components/motion/motion-runtime";
import "./globals.css";

/* Fonts are self-hosted by next/font — no requests to Google at runtime. */
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

/** One env var controls canonical URLs, sitemap and Open Graph. */
const siteUrl = process.env.SITE_URL ?? "http://localhost:3000";

const description =
  "KVN Transport Inc is a US for-hire motor carrier running interstate general freight — USDOT 3530636, MC-1175265, Lodi, California. Dispatch, track & trace, safety & compliance and road service.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "KVN Transport Inc — US for-hire motor carrier · USDOT 3530636",
    template: "%s | KVN Transport Inc",
  },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    url: siteUrl,
    locale: "en_US",
    title: "KVN Transport Inc — US for-hire motor carrier · USDOT 3530636",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "KVN Transport Inc — US for-hire motor carrier · USDOT 3530636",
    description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${inter.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="flex min-h-full flex-col">
        <MotionRuntime />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}
