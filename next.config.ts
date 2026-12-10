import type { NextConfig } from "next";
import { partnerSources, SOURCE_PARAM } from "./lib/launch";

// A physician's link lands on the cost page, where all three options are.
// Listed under both of its names so it holds whichever one the partner list
// carries.
const ALL_OPTIONS: readonly string[] = ["dr-garrett", "directmdaustin"];

const nextConfig: NextConfig = {
  // One landing link per partner: /koda lands on the Baseline page with the
  // tag ?src=koda, which the booking links carry forward. A link in
  // ALL_OPTIONS lands on the cost page with the same tag.
  async redirects() {
    const partners = partnerSources.map((source) => ({
      source: `/${source}`,
      destination: `${ALL_OPTIONS.includes(source) ? "/offerings" : "/baseline"}?${SOURCE_PARAM}=${source}`,
      permanent: false,
    }));

    // One story so far. /stories goes straight to it until there is a second.
    return [
      ...partners,
      {
        source: "/stories",
        destination: "/stories/why-strength-belongs-in-the-doctors-office",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
