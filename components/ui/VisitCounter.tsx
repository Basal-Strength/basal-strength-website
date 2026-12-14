"use client";

import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";
import { CHANNEL_PARAM, SOURCE_PARAM, TAG_PATTERN } from "@/lib/launch";

// Counts visits with Vercel Web Analytics: page views only, no cookies, and
// nothing a visitor types. The script and its endpoint are served from this
// site's own address.
//
// The dashboard lists pages by path and drops the query string, so a visit
// that lands with tags is recorded under a path that names them:
//   /baseline?src=koda&via=ig  ->  /baseline/src-koda/via-ig
// The Pages panel then shows visits per partner and channel on any plan.
// The same tags are also added as utm_source and utm_medium, which the
// UTM Parameters panel reads where Web Analytics Plus is on.
// Visits without tags are recorded as they are.
export function tagVisit(event: BeforeSendEvent): BeforeSendEvent {
  try {
    const url = new URL(event.url);
    const src = url.searchParams.get(SOURCE_PARAM);
    const via = url.searchParams.get(CHANNEL_PARAM);
    const parts: string[] = [];

    if (src && TAG_PATTERN.test(src)) {
      parts.push(`${SOURCE_PARAM}-${src}`);
      url.searchParams.set("utm_source", src);
    }
    if (via && TAG_PATTERN.test(via)) {
      parts.push(`${CHANNEL_PARAM}-${via}`);
      url.searchParams.set("utm_medium", via);
    }
    if (parts.length === 0) return event;

    url.pathname = `${url.pathname.replace(/\/$/, "")}/${parts.join("/")}`;
    return { ...event, url: url.toString() };
  } catch {
    return event;
  }
}

export function VisitCounter() {
  return <Analytics beforeSend={tagVisit} />;
}
