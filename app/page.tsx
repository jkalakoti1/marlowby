import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Stats } from "@/components/Stats";
import { HowItWorks } from "@/components/HowItWorks";
import { Destinations } from "@/components/Destinations";
import { Unboxing } from "@/components/Unboxing";
import { About } from "@/components/About";
import { Plans } from "@/components/Plans";
import { Testimonials } from "@/components/Testimonials";
import { FAQ } from "@/components/FAQ";
import { Join } from "@/components/Join";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <HowItWorks />
      <Destinations />
      <Unboxing />
      <About />
      <Stats />
      <Plans />
      <Testimonials />
      <FAQ />
      <Join />
    </>
  );
}
