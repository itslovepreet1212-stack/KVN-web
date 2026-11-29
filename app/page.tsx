import { Hero } from "@/components/home/hero";
import { VerifyStrip } from "@/components/home/verify-strip";
import { Corridor3DStage } from "@/components/home/corridor-3d-stage";
import { ServicesSection } from "@/components/home/services-section";
import { StatsSection } from "@/components/home/stats-section";
import { LoadTimeline } from "@/components/home/load-timeline";
import { SafetySection } from "@/components/home/safety-section";
import { CtaBand } from "@/components/home/cta-band";

export default function HomePage() {
  return (
    <>
      <Hero />
      <VerifyStrip />
      <Corridor3DStage />
      <ServicesSection />
      <StatsSection />
      <LoadTimeline />
      <SafetySection />
      <CtaBand />
    </>
  );
}
