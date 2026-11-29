import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource/noto-serif-gujarati/gujarati-500.css";
import "@fontsource/noto-serif-gujarati/gujarati-700.css";
import "@fontsource/hind-vadodara/gujarati-400.css";
import "@fontsource/hind-vadodara/gujarati-600.css";
import "@fontsource/cormorant-garamond/latin-500.css";
import "@fontsource/cormorant-garamond/latin-600.css";
import "@fontsource/cormorant-garamond/latin-700.css";
import "@fontsource/cormorant-garamond/latin-500-italic.css";
import "@fontsource/dm-sans/latin-400.css";
import "@fontsource/dm-sans/latin-500.css";
import "@fontsource/dm-sans/latin-700.css";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { NeedleCursor, Providers, TapeProgress } from "@/components/Effects";

export const metadata: Metadata = {
  title: {
    default: "તીર્થ ટેલર | Teerth Tailor – Ladies Dress Specialist, Jamnagar",
    template: "%s | તીર્થ ટેલર – Teerth Tailor",
  },
  description:
    "તીર્થ ટેલર – જામનગરમાં 26 વર્ષથી લેડીઝ ડ્રેસ સ્પેશિયાલિસ્ટ. બ્લાઉઝ, ચણિયા ચોળી, કુર્તી, પંજાબી ડ્રેસ, લહેંગા. Teerth Tailor – ladies' tailoring in Jamnagar for 26 years by Paresh Chudasama.",
  keywords: ["Teerth Tailor", "તીર્થ ટેલર", "ladies tailor Jamnagar", "blouse stitching Jamnagar", "chaniya choli", "Paresh Chudasama"],
};

export const viewport: Viewport = {
  themeColor: "#7A1C2E",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="gu">
      <body className="antialiased">
        <Providers>
          <TapeProgress />
          <NeedleCursor />
          <Header />
          <main className="relative">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
