import { BookLink } from "@/components/ui/BookLink";
import { Placeholder } from "@/components/ui/Placeholder";
import { bookingLinks, INQUIRY_FORM } from "@/lib/launch";
import type { Offering } from "@/lib/offerings";

// The top of an offering: name, the person's question, price, how it is
// different and what it entails. Shared by the home cards and the grid.
export function OfferingHead({
  offering,
  className = "",
  children,
}: {
  offering: Offering;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className={`of-head ${className}`}>
      <h3 className="of-nm">{offering.name}</h3>
      <p className="of-quote">&ldquo;{offering.quote}&rdquo;</p>
      <div className="of-pr">{offering.price}</div>
      <div className="of-cred">{offering.credit}</div>

      <div className="of-sub">
        <span className="of-k">How it is different</span>
        {offering.different}
      </div>

      <div className="of-ent">
        <span className="of-k">What it entails</span>
        {offering.entails.map((item) => (
          <div className="of-li" key={item.what}>
            <b>{item.time ?? ""}</b>
            <span>{item.what}</span>
          </div>
        ))}
      </div>

      {children}
    </div>
  );
}

export function OfferingGet({ offering }: { offering: Offering }) {
  return (
    <>
      <div className="of-get">
        <span className="of-k">What you get</span>
        {offering.get}
      </div>
      {offering.aside && <div className="of-aside">{offering.aside}</div>}
    </>
  );
}

// The buttons for one offering. A link that is not ready yet falls back to
// the inquiry form and is marked in review mode.
export function OfferingButtons({ offering }: { offering: Offering }) {
  return (
    <div className="of-acts">
      {offering.buttons.map((button) => {
        const link = bookingLinks[button.link];

        return (
          <div className="of-act" key={button.label}>
            <BookLink
              href={link.url ?? INQUIRY_FORM}
              className={`of-btn ${button.primary ? "of-primary" : ""}`}
            >
              {button.label}
            </BookLink>

            {button.note && <span className="of-btn-note">{button.note}</span>}

            {!link.url && <Placeholder owed={link.owed} />}
          </div>
        );
      })}
    </div>
  );
}
