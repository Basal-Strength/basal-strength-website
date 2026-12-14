"use client";

import { useEffect } from "react";
import { TAG_PARAMS, TAG_PATTERN } from "@/lib/launch";

type TagParam = (typeof TAG_PARAMS)[number];

const storageKey = (param: TagParam) => `bs-tag-${param}`;

// Reads the partner and channel tags from the address (?src=koda&via=ig),
// keeps them for the visit, and removes nothing. Rendered once, in the root
// layout.
export function SourceCapture() {
  useEffect(() => {
    try {
      const query = new URLSearchParams(window.location.search);
      for (const param of TAG_PARAMS) {
        const tag = query.get(param);
        if (tag && TAG_PATTERN.test(tag)) {
          window.sessionStorage.setItem(storageKey(param), tag);
        }
      }
    } catch {
      // Storage can be unavailable. The link still works without the tags.
    }
  }, []);

  return null;
}

function currentTag(param: TagParam): string | null {
  try {
    const fromAddress = new URLSearchParams(window.location.search).get(param);
    if (fromAddress && TAG_PATTERN.test(fromAddress)) return fromAddress;
    return window.sessionStorage.getItem(storageKey(param));
  } catch {
    return null;
  }
}

// Calendly records only its own tag names on a booking, so a Calendly link
// carries the partner as utm_source and the channel as utm_medium as well.
const CALENDLY_NAME: Record<TagParam, string> = {
  src: "utm_source",
  via: "utm_medium",
};

function withTags(url: string) {
  try {
    const next = new URL(url);
    const calendly = /(^|\.)calendly\.com$/.test(next.hostname);
    for (const param of TAG_PARAMS) {
      const tag = currentTag(param);
      if (!tag) continue;
      next.searchParams.set(param, tag);
      if (calendly) next.searchParams.set(CALENDLY_NAME[param], tag);
    }
    return next.toString();
  } catch {
    return url;
  }
}

// An outbound booking link that carries the partner and channel tags with
// it. The tags are added when the link is used, so the page renders the same
// for everyone.
export function BookLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  const addTags = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.currentTarget.href = withTags(href);
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={addTags}
      onAuxClick={addTags}
    >
      {children}
    </a>
  );
}
