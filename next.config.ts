import type { NextConfig } from "next";
import { partnerSources, SOURCE_PARAM } from "./lib/launch";

const nextConfig: NextConfig = {
  // One landing link per partner: /koda lands on the Baseline page with the
  // tag ?src=koda, which the booking links carry forward.
  async redirects() {
    const partners = partnerSources.map((source) => ({
      source: `/${source}`,
      destination: `/baseline?${SOURCE_PARAM}=${source}`,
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
