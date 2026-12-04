import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/sections/Hero";
import { Premise } from "@/components/sections/Premise";
import { WhatWeDo } from "@/components/sections/WhatWeDo";
import { PartnerEcosystem } from "@/components/sections/PartnerEcosystem";
import { AssessmentProcess } from "@/components/sections/AssessmentProcess";
import { VisualSummary } from "@/components/sections/VisualSummary";
import { Testimonials } from "@/components/sections/Testimonials";
import { Offerings } from "@/components/sections/Offerings";
import { FAQ } from "@/components/sections/FAQ";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { JsonLd } from "@/components/ui/JsonLd";
import { faqs } from "@/components/sections/FAQ";
import {
  faqSchema,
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
      <JsonLd data={faqSchema(faqs)} />

      <Header />

      <main>
        <Hero />
        <Premise />
        <WhatWeDo />
        <PartnerEcosystem />
        <AssessmentProcess />
        <VisualSummary />
        <Testimonials />
        <Offerings />
        <FAQ />
        <Contact />
      </main>

      <Footer />
    </>
  );
}