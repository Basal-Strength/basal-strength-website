import Image from "next/image";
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
          <div className="mt-8 grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((item) => (
              <figure
                key={item.name}
                className="flex flex-col border-t-2 border-[var(--bs-indigo)] pt-5"
              >
                <figcaption className="flex items-center gap-4">
                  {item.photo && (
                    <Image
                      src={item.photo}
                      alt={item.photoAlt ?? ""}
                      width={160}
                      height={160}
                      className="h-[76px] w-[76px] shrink-0 rounded-full border border-[var(--bs-grey-200)] object-cover"
                    />
                  )}

                  <span className="font-mono text-[11px] uppercase leading-[1.5] tracking-[0.1em] text-[var(--bs-grey-600)]">
                    <b className="block text-[12.5px] font-medium text-[var(--bs-ink)]">
                      {item.name}
                    </b>
                    {item.descriptor}
                  </span>
                </figcaption>

                <blockquote className="mt-5 flex flex-col gap-3 text-[16px] leading-[1.6] text-[var(--bs-grey-800)]">
                  {item.quote.split("\n\n").map((paragraph, index, all) => (
                    <p key={index}>
                      {index === 0 && "\u201C"}
                      {paragraph}
                      {index === all.length - 1 && "\u201D"}
                    </p>
                  ))}
                </blockquote>
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
