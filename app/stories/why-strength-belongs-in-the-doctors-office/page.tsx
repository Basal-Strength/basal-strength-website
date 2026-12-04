import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/sections/Footer";
import { Placeholder } from "@/components/ui/Placeholder";
import { JsonLd } from "@/components/ui/JsonLd";
import { CONTACT_EMAIL } from "@/lib/launch";
import { BUSINESS_ID, pageMeta, PAGES, SITE_NAME, SITE_URL } from "@/lib/seo";

const TITLE = "Why strength belongs in the doctor's office";
const DESCRIPTION =
  "A physician's view on strength, longevity and what medicine should measure. A conversation with Dr. Zain Hakeem of RiverRock Medical.";

// The day this page goes live. Set to the launch date; change it if the page
// is published earlier. The date shown on the page is written from it.
const PUBLISHED = "2026-12-28";
const PUBLISHED_SHOWN = new Date(`${PUBLISHED}T12:00:00Z`).toLocaleDateString(
  "en-US",
  { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" },
);

export const metadata = pageMeta({
  title: `${TITLE} · ${SITE_NAME}`,
  description: DESCRIPTION,
  path: PAGES.physicianView,
  type: "article",
  publishedTime: PUBLISHED,
});

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  description: DESCRIPTION,
  datePublished: PUBLISHED,
  dateModified: PUBLISHED,
  url: `${SITE_URL}${PAGES.physicianView}`,
  mainEntityOfPage: `${SITE_URL}${PAGES.physicianView}`,
  author: { "@id": BUSINESS_ID },
  publisher: { "@id": BUSINESS_ID },
  about: {
    "@type": "Person",
    name: "Zain Hakeem",
    honorificPrefix: "Dr.",
    worksFor: {
      "@type": "Organization",
      name: "RiverRock Medical",
      url: "https://riverrockmedical.com/",
    },
  },
};

// The interview as edited by Shomial Ahmad and reviewed by Dr. Hakeem. The
// wording is theirs. Change it only from the source document.
type Exchange = { question: string; answer: React.ReactNode[] };

const exchanges: Exchange[] = [
  {
    question:
      "You studied philosophy before becoming a physician, and that background still shapes how you think about medicine. How did you come to define what it means to be actually healthy?",
    answer: [
      "It took me awhile to come up with a good working definition of health. But essentially my definition is the capacity to pursue a life that you find worth living over a lifetime.",
      <>
        I went to an osteopathic medical school, and one foundational quote in
        our training went something like this: “The role of a physician is to
        find health. Any darn fool can find disease.” That quote got me
        thinking: “What exactly <em>is</em> health anyway?” Research of other
        people’s answers to that question was a good starting point for me, but
        even as a freshman in medical school, those answers weren’t enough. I
        started thinking about how I would answer the same question.
      </>,
      "In my third year, I was flying around from one rotation to the next. I had a lot of time in airports to wait and think. I started writing, like I would a philosophy paper that I would have to defend. I asked myself what is the definition of health, and that’s how I came up with my definition. That’s one reason I often say medicine is applied philosophy.",
    ],
  },
  {
    question:
      "It’s one thing to come up with a definition of health. It’s another to put that definition into practice and figure out what the data actually supports. How did your thinking about health and longevity change once you started practicing medicine?",
    answer: [
      "The definition was a starting place, but of course the devil is in the details. Just having a concept doesn’t tell you how to get there, so I started testing and exploring different ways of pursuing my concept of health. Some of that testing came through my own efforts to get “healthier.” I did huge blood work panels, testing and measuring my blood for everything. I tracked my sleep. I wore a WHOOP fitness tracker. I did keto. And then I looked at the data behind all these things. I saw where things broke down. I wasn’t convinced that any of them meaningfully increased longevity.",
      "But one thing I found is how huge strength is for healthy aging and longevity. I mean, it appears to be the second most strongly correlated variable with longevity in terms of how long you live, based on my reading of different studies. It’s second to cardiovascular fitness. But I’m gonna make a leap and say I think strength is even more important for the quality of your life.",
      "Let’s say your heart’s fine but you’re completely debilitated in advanced age: you can’t get out of a chair, you’re not able to care for yourself, you’re not strong enough to live your life. Having enough strength is a huge part in making those things possible.",
      "I think the concept of the basal level of strength, the minimum you need to live a life worth living, is absolutely essential to health over time.",
    ],
  },
  {
    question:
      "If strength matters this much to healthy aging, why has strength assessment historically lived outside the doctor’s office?",
    answer: [
      "I mean, it’s starting to move into the physician’s office, but it’s taken a while. As it became increasingly clear that fitness and strength were important parts of long-term health, medicine should have been at the forefront. Doctors should have been at the forefront of making those things part of the clinic visit.",
      "I have a lot of frustration with modern medicine. We allowed the definition of medicine and healthcare to be governed by insurance billing codes. We allowed those codes to define the scope of medicine.",
      "There are billing codes for sarcopenia and dynapenia, conditions involving too little muscle mass and the loss of strength and power, but that’s once you’ve reached the point of disability. That’s not preventive care. There’s no code for strength training or for measuring strength in someone who isn’t impaired.",
    ],
  },
  {
    question:
      "What makes a strength assessment clinically useful, and useful enough for a patient to act on?",
    answer: [
      "The data has to be reliable, interpretable and actionable. I’ve got a whole framework around that. For whole-body strength, you want to understand some level of push and pull in the upper body, and in the lower body, some measure of force production and absorption. For frail patients, medicine measures disability through things like the ability to sit and stand, and how fast or far you can walk. But there’s not much we routinely measure for people in their 40s, 50s and 60s who aren’t disabled but want to understand their physical capacity.",
      "And the measurement has to help you figure out what deserves your attention. If your absolute strength is good but your power is lagging, for example, that tells you something very different than simply being told you need to get stronger.",
      "For the majority of my patients, the core of longevity is not that complicated. It’s the 80-20 rule: 20% of the effort will get you 80% of the results. That’s the key to building strength for a life worth living. There’s a lot of relief for patients in being able to cut through the noise and focus on the things that actually matter.",
    ],
  },
  {
    question:
      "You went through the Basal Strength assessment yourself. What did it tell you about your strength and physical capacity that you didn’t already know?",
    answer: [
      "I learned that my left hip doesn’t rotate inward as well as it should, and that may be limiting my ability to express strength. The assessment also showed that while my strength was good in an absolute sense, my explosiveness, or my ability to apply that strength quickly, was starting to decline. And that’s one of the first signs of decline with aging: a loss of not just outright strength, but the ability to apply that strength quickly. That’s what we call power.",
      "Keep in mind, I love to experiment on myself. But I didn’t see this, and I didn’t feel this deficiency. Once I knew to look for it, I could see it. I started doing box jumps and one-legged box jumps, and the difference between my left and right sides became noticeable.",
      "I mean, I had my own shabby version of a strength assessment that I used in my practice: pulling on a chain to measure force, using medicine balls to estimate power and looking into force plates. But I didn’t have anything refined.",
      "Basal Strength looks at how much force you can produce and how fast you can produce it, along with how much muscle you’re carrying. Those don’t all decline at the same rate. The assessment can help show where you may need to focus and where to go next: Do I need to talk to my doctor? Should I work with a personal trainer? Is there a mobility or alignment issue where I should see a physical therapist? The assessment points you in a direction. The specific recommendations belong in the domain of the right experts.",
    ],
  },
  {
    question: "How are you incorporating strength into your own practice?",
    answer: [
      "A big part of what I’m curious about in medicine is: Are we measuring and trying to adjust things that actually matter?",
      "I think that’s where a lot of the wellness influencer stuff has gone astray. Like, can I raise my NAD level somehow? Well, you can. But what’s the proof that changing it is actually going to do anything valuable for your health?",
      "By contrast, if we look at your strength, we have good evidence that it’s an important factor in both the quality and quantity of life over the long term. And we can track it over time. We can act on it in meaningful ways that matter for longevity.",
      "That’s why strength is now a core part of the annual physicals in my practice. It gives us something meaningful to measure, track over time and actually act on.",
    ],
  },
];

export default function DoctorsOfficeStory() {
  return (
    <>
      <JsonLd data={articleSchema} />

      <Header />

      <main>
        <article className="border-b border-[var(--bs-grey-200)] bg-white">
          <div className="mx-auto max-w-[1200px] px-8 py-[86px] max-sm:px-[18px]">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--bs-grey-600)]">
              A conversation with Dr. Zain Hakeem
            </span>

            <h1
              className="mt-[18px] max-w-[19ch] text-[clamp(30px,4vw,54px)] font-semibold uppercase leading-[0.95] tracking-[-0.01em] text-[var(--bs-ink)]"
              style={{
                fontFamily: "var(--font-antonio), Antonio, sans-serif",
              }}
            >
              Why strength belongs in the doctor’s office
            </h1>

            <p className="mt-5 max-w-[60ch] text-[19px] leading-[1.5] text-[var(--bs-grey-800)]">
              A physician’s view on strength, longevity and what medicine
              should measure.
            </p>

            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--bs-grey-600)]">
              <time dateTime={PUBLISHED}>{PUBLISHED_SHOWN}</time>
            </p>

            <div className="mt-6 max-w-[68ch]">
              <Placeholder owed="Text as of December 3, from the shared document, with the three wording changes Dr. Hakeem agreed to in its comments. Final once the document is closed out. The date above is the launch date; it changes if this page goes live earlier." />
            </div>

            <div className="mt-10 flex max-w-[68ch] flex-col gap-4 text-[17px] leading-[1.65] text-[var(--bs-grey-800)]">
              <p>
                Basal Strength was built around a basic question: If strength
                matters so much to how we age, why isn’t it something we
                routinely measure as part of our health?
              </p>
              <p>
                Dr. Zain Hakeem had been asking a similar question from inside
                medicine. In his own practice, he had already begun
                experimenting with ways to measure strength and physical
                capacity as part of his approach to longevity medicine.
              </p>
              <p>
                We talked with{" "}
                <a
                  href="https://riverrockmedical.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--bs-ink)] underline underline-offset-4"
                >
                  Dr. Hakeem, founder of RiverRock Medical
                </a>
                , about how he defines health, what makes a strength assessment
                clinically useful, and what he learned when he went through the
                Basal Strength assessment himself.
              </p>
            </div>

            <div className="mt-12 grid max-w-[68ch] gap-12">
              {exchanges.map((exchange) => (
                <section key={exchange.question}>
                  <h2 className="border-l-2 border-[var(--bs-indigo)] pl-4 text-[20px] font-semibold leading-[1.35] tracking-[-0.01em] text-[var(--bs-ink)]">
                    {exchange.question}
                  </h2>

                  <div className="mt-5 flex flex-col gap-4 text-[17px] leading-[1.65] text-[var(--bs-grey-800)]">
                    {exchange.answer.map((paragraph, index) => (
                      <p key={index}>
                        {index === 0 && (
                          <b className="font-semibold text-[var(--bs-ink)]">
                            Dr. Hakeem:{" "}
                          </b>
                        )}
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            <p className="mt-12 max-w-[68ch] border-t border-[var(--bs-grey-200)] pt-5 text-[14px] leading-[1.55] text-[var(--bs-grey-600)]">
              Interview conducted and edited by{" "}
              <a
                href="https://www.shomial.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4"
              >
                Shomial Ahmad
              </a>
              , writer and content strategist.
            </p>
          </div>
        </article>

        <section className="bg-[var(--bs-grey-50)]">
          <div className="mx-auto max-w-[1200px] px-8 py-[64px] max-sm:px-[18px]">
            <h2 className="max-w-[30ch] text-[26px] font-semibold leading-[1.25] tracking-[-0.02em] text-[var(--bs-ink)]">
              Interested in how a strength assessment could fit into your
              practice?
            </h2>

            <a
              href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
                "A strength assessment in my practice",
              )}`}
              className="mt-6 inline-flex min-h-[48px] items-center justify-center bg-[var(--bs-ink)] px-6 font-mono text-[11.5px] uppercase tracking-[0.1em] text-white transition-colors hover:bg-[var(--bs-grey-800)]"
            >
              Talk with Basal Strength
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
