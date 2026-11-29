import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import GalleryGrid from "@/components/GalleryGrid";
import { FestiveBanner } from "@/components/home/Sections";

export const metadata: Metadata = { title: "ડિઝાઇન ગેલેરી · Gallery" };

export default function GalleryPage() {
  return (
    <>
      <PageHero
        title={{ gu: "ડિઝાઇન ગેલેરી", en: "Design Gallery" }}
        sub={{ gu: "તમારી પસંદની ડિઝાઇન જુઓ અને WhatsApp પર અમને મોકલો.", en: "Find a design you love and send it to us on WhatsApp." }}
        art="choli"
        palette={1}
      />
      <GalleryGrid />
      <FestiveBanner />
    </>
  );
}
