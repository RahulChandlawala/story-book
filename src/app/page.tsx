import { Hero } from "@/components/home/Hero";
import { Characters } from "@/components/story/Characters";
import { JourneyMap } from "@/components/story/JourneyMap";
import { KandasSection } from "@/components/home/KandasSection";
import { AnimationDirector } from "@/lib/animation/AnimationDirector";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Characters />
      <JourneyMap />
      <KandasSection />
      {/* Last, so it hydrates with the content it animates. */}
      <AnimationDirector />
    </>
  );
}
