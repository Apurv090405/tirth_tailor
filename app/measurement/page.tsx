import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import MeasureGuide from "@/components/MeasureGuide";

export const metadata: Metadata = { title: "માપ માર્ગદર્શિકા · Measurement Guide" };

export default function MeasurementPage() {
  return (
    <>
      <PageHero
        title={{ gu: "માપ માર્ગદર્શિકા", en: "Measurement Guide" }}
        sub={{ gu: "ઘરે બેઠા સાચું માપ લો અને સીધું WhatsApp પર મોકલો.", en: "Take accurate measurements at home and send them straight on WhatsApp." }}
        art="kurti"
        palette={1}
      />
      <MeasureGuide />
    </>
  );
}
