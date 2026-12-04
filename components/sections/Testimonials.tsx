import { Placeholder } from "@/components/ui/Placeholder";
import { REVIEW, testimonials } from "@/lib/launch";

// Shows nothing until there is a real testimonial on file. Testimonials come
// only from real clients who have agreed, in their own words.
export function Testimonials() {
  if (testimonials.length === 0 && !REVIEW) return null;

  return (
    <section
      id="clients"
      className="border-b border-[var(--bs-grey-200)] bg-white"
    >
      <div className="mx-auto max-w-[1200px] px-8 py-[64px] max-sm:px-[18px]">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--bs-grey-600)]">
          In their words
        </span>

        {testimonials.length === 0 ? (
          <div className="mt-5 max-w-[66ch]">
            <Placeholder owed="Testimonials. Only from real clients who have agreed, in their own words. None on file yet, so this section does not appear on the live site." />
          </div>
        ) : (
          <div className="mt-8 grid gap-10 md:grid-cols-2">
            {testimonials.map((item) => (
              <figure
                key={item.quote}
                className="border-l-2 border-[var(--bs-indigo)] pl-[18px]"
              >
                <blockquote
                  className="text-[20px] italic leading-[1.4] text-[var(--bs-ink)]"
                  style={{
                    fontFamily: "var(--font-gelasio), Gelasio, Georgia, serif",
                  }}
                >
                  &ldquo;{item.quote}&rdquo;
                </blockquote>

                <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--bs-grey-600)]">
                  {item.attribution}
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
