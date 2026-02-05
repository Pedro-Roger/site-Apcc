import { Hero } from "@/components/sections/hero";
import { FeatureGrid } from "@/components/sections/feature-grid";
import { Metrics } from "@/components/sections/metrics";
import { VotingSecurity } from "@/components/sections/voting-security";
import { Benefits } from "@/components/sections/benefits";
import { Timeline } from "@/components/sections/timeline";

export default function Home() {
  return (
    <div className="space-y-16">
      <Hero />
      <Metrics />
      <FeatureGrid />
      <VotingSecurity />
      <Benefits />
      <Timeline />
    </div>
  );
}
