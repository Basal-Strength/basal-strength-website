"use client";

import { useEffect } from "react";
import { SOURCE_PARAM } from "@/lib/launch";

const STORAGE_KEY = "bs-source";

// Reads the partner tag from the address (?src=koda), keeps it for the
// visit, and removes nothing. Rendered once, in the root layout.
export function SourceCapture() {
  useEffect(() => {
    try {
      const tag = new URLSearchParams(window.location.search).get(SOURCE_PARAM);
      if (tag && /^[a-z0-9-]{1,40}$/.test(tag)) {
        window.sessionStorage.setItem(STORAGE_KEY, tag);
      }
    } catch {
      // Storage can be unavailable. The link still works without the tag.
    }
  }, []);

  return null;
}

function withSource(url: string, tag: string | null) {
  if (!tag) return url;
  try {
    const next = new URL(url);
    next.searchParams.set(SOURCE_PARAM, tag);
    return next.toString();
  } catch {
    return url;
  }
}

// An outbound booking link that carries the partner tag with it. The tag is
// added when the link is used, so the page renders the same for everyone.
export function BookLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  const addSource = (event: React.MouseEvent<HTMLAnchorElement>) => {
    let tag: string | null = null;

    try {
      tag =
        new URLSearchParams(window.location.search).get(SOURCE_PARAM) ||
        window.sessionStorage.getItem(STORAGE_KEY);
    } catch {
      tag = null;
    }

    event.currentTarget.href = withSource(href, tag);
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={addSource}
      onAuxClick={addSource}
    >
      {children}
    </a>
  );
}
