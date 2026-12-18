import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/sections/Hero";
import { Premise } from "@/components/sections/Premise";
import { FourThings } from "@/components/sections/FourThings";
import { VisualSummary } from "@/components/sections/VisualSummary";
import { Testimonials } from "@/components/sections/Testimonials";
import { Offerings } from "@/components/sections/Offerings";
import { HowItFits } from "@/components/sections/HowItFits";
import { PhysicianView } from "@/components/sections/PhysicianView";
import { Founder } from "@/components/sections/Founder";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { WhoFor } from "@/components/sections/WhoFor";
import { PageFaqs } from "@/components/sections/PageFaqs";
import { JsonLd } from "@/components/ui/JsonLd";
import { homeFaqs } from "@/lib/faqs";
import {
  HOME_DESCRIPTION,
  HOME_TITLE,
  offeringsSchema,
  pageMeta,
  PAGES,
} from "@/lib/seo";

export const metadata = pageMeta({
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  path: PAGES.home,
});

export default function Home() {
  return (
    <>
      <JsonLd data={offeringsSchema()} />

      <Header />

      <main>
        <Hero />
        <WhoFor />
        <Premise />
        <FourThings />
        <VisualSummary />
        <Testimonials />
        <HowItFits />
        <PhysicianView />
        <Founder />
        <Offerings />
        <PageFaqs title="Common questions" faqs={homeFaqs} />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
