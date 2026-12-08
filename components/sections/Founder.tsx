import Image from "next/image";
import Link from "next/link";

// The short founder story for the home page. The whole of it is on /about,
// and the two must agree on every fact.
export function Founder() {
  return (
    <section
      id="founder"
      className="scroll-mt-16 border-b border-[var(--bs-grey-200)] bg-[var(--bs-grey-50)]"
    >
      <div className="mx-auto max-w-[1200px] px-8 py-[86px] max-sm:px-[18px]">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--bs-grey-600)]">
          § 05 · The founder
        </span>

        <h2
          className="mt-[18px] max-w-[19ch] text-[clamp(30px,4vw,54px)] uppercase leading-[0.95] tracking-[-0.01em]"
          style={{
            fontFamily: "var(--font-antonio), Antonio, sans-serif",
            fontWeight: 600,
          }}
        >
          The first client was me.
        </h2>

        <div className="mt-[28px] grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div className="flex max-w-[60ch] flex-col gap-[16px] text-[17px] leading-[1.6] text-[var(--bs-grey-800)]">
            <p>
              At forty my back hurt all the time and a twice-repaired knee kept
              breaking down. The imaging showed nothing concrete. I started
              with a trainer and kept getting hurt. A physical therapist with a
              force plate found a thirty percent strength gap between my legs
              that nobody had measured, and put the work in order.
            </p>

            <p>
              Four years later I was on a surfboard at Santa Teresa with my
              kids watching from the water. Then I tore my ACL skiing in
              January 2026. Same system, rebuilding.
            </p>

            <p>
              Basal Strength exists so that system does not have to be
              assembled one person at a time. I am not a clinician. Someone
              with a physical therapy background takes every measurement. What
              I built is the part that turns it into a decision.
            </p>

            <div className="pt-1">
              <Link
                href="/about"
                className="font-mono text-[12px] uppercase tracking-[0.1em] text-[var(--bs-ink)] underline underline-offset-4 hover:text-[var(--bs-indigo-deep)]"
              >
                The whole story
              </Link>
            </div>
          </div>

          <figure className="min-w-0">
            <figcaption className="mb-3 text-[15.5px] leading-[1.6] text-[var(--bs-ink)]">
              <span className="mb-1 block font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--bs-grey-600)]">
                My own legs · November 2025 to August 2026
              </span>
              Both legs carry less muscle than they did in November. Neither
              produces less force. The rebuilt one lost sixteen percent six
              weeks after surgery and came back.
            </figcaption>

            <Image
              src="/handoff/chart-about-muscle-vs-force.svg"
              alt="Two line charts comparing changes in muscle mass and force in each leg from November 2025 to August 2026"
              width={820}
              height={840}
              className="h-auto w-full rounded-md border border-[var(--bs-grey-200)]"
            />

            <p className="mt-[10px] font-mono text-[11px] leading-[1.5] tracking-[0.06em] text-[var(--bs-grey-600)]">
              Percent change from November 2025. Muscle: leg lean mass, DEXA,
              four dates. Force: peak force, dynamometer, five dates. Right leg
              not measured in August. Left is the leg with the rebuilt ACL.
            </p>
          </figure>
        </div>
      </div>
    </section>
  );
}
