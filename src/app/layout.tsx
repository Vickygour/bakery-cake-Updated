import "@fontsource-variable/dm-sans";
import "@fontsource-variable/fraunces/full.css";
import "@fontsource-variable/fraunces/full-italic.css";
import "./globals.css";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Providers } from "@/components/layout/Providers";
import { Search } from "@/components/layout/Search";
import { Toast } from "@/components/layout/Toast";
import { SITE } from "@/lib/config";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} — ${SITE.tagline}`, template: `%s · ${SITE.name}` },
  description: SITE.description,
  keywords: ["birthday cake", "bakery", "party supplies", "chocolates", "namkeen", "Jindel Bakers"],
  openGraph: { type: "website", siteName: SITE.name, locale: "en_IN", title: SITE.name, description: SITE.description, images: ["/products/grand-utsav-combo.webp"] },
};
export const viewport: Viewport = { themeColor: "#fbdde4" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN">
      <body>
        <a href="#main" className="sr-only z-[100] rounded-full bg-cocoa px-4 py-2 text-cream focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to content</a>
        <Providers>
          <Header />
          <main id="main" tabIndex={-1} className="min-h-dvh outline-none">{children}</main>
          <Footer />
          <CartDrawer />
          <Search />
          <Toast />
        </Providers>
      </body>
    </html>
  );
}
