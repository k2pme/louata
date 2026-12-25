import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope, Playfair_Display } from "next/font/google";
import CartDrawer from "@/components/CartDrawer";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ProgressiveImages from "@/components/ProgressiveImages";
import ScrollFx from "@/components/ScrollFx";
import SmoothScroll from "@/components/SmoothScroll";
import { StoreProvider } from "@/components/Store";
import { BRAND } from "@/lib/data";
import "lenis/dist/lenis.css";
import "./globals.css";

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--f-serif", display: "swap" });
const display = Playfair_Display({ subsets: ["latin"], weight: ["800", "900"], variable: "--f-display", display: "swap" });
const sans = Manrope({ subsets: ["latin"], variable: "--f-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? "http://localhost:3000"),
  title: { default: `${BRAND.name} — ${BRAND.tagline}`, template: `%s — ${BRAND.name}` },
  description: `${BRAND.name}, marque de mode congolaise à ${BRAND.city}. ${BRAND.slogan} Prêt-à-porter et sur-mesure par ${BRAND.founder}.`,
  authors: [{ name: "Clodlin MANTSILA" }],
  creator: "Clodlin MANTSILA",
  robots: { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: "#945534" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${serif.variable} ${display.variable} ${sans.variable}`}>
      <body>
        <StoreProvider>
          <ProgressiveImages />
          <ScrollFx />
          <SmoothScroll />
          <div className="demo-bar"><b>MAQUETTE</b> — Proposition de site développée par Clodlin MANTSILA pour {BRAND.name}. Photos officielles issues des réseaux sociaux LOUATA. Prix, tailles et textes sont indicatifs.</div>
          <div className="flag"><i /><i /><i /></div>
          <Header />
          <main>{children}</main>
          <Footer />
          <CartDrawer />
        </StoreProvider>
      </body>
    </html>
  );
}
