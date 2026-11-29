import Hero from "@/components/home/Hero";
import { FestiveBanner, GalleryPreview, Intro, Marquee, Process, ServicesGrid, Testimonials, VisitUs, WhyUs } from "@/components/home/Sections";
import { ScissorDivider } from "@/components/ui";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <div className="relative">
        <Intro />
        <ServicesGrid />
        <Process />
        <ScissorDivider />
        <GalleryPreview />
        <WhyUs />
        <Marquee reverse />
        <Testimonials />
        <FestiveBanner />
        <VisitUs />
      </div>
    </>
  );
}
