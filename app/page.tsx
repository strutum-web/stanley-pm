import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { Hero } from "@/components/sections/Hero";
import { StatsStrip } from "@/components/sections/StatsStrip";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Process } from "@/components/sections/Process";
import { PriceCalculator } from "@/components/sections/PriceCalculator";
import { WhyUs } from "@/components/sections/WhyUs";
import { Testimonials } from "@/components/sections/Testimonials";
import { BlogPreview } from "@/components/sections/BlogPreview";
import { Resources } from "@/components/sections/Resources";
import { Faq } from "@/components/sections/Faq";
import { Newsletter } from "@/components/sections/Newsletter";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main" className="flex flex-col">
        <Hero />
        <StatsStrip />
        <About />
        <Services />
        <Process />
        <PriceCalculator />
        <WhyUs />
        <Testimonials />
        <BlogPreview />
        <Resources />
        <Faq />
        <Newsletter />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
      <CookieBanner />
    </>
  );
}
