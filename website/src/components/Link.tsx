import NextLink from "next/link";
import type { ComponentProps } from "react";

/**
 * Site-wide <Link> with prefetching OFF by default (Dec 2026).
 *
 * next/link prefetches every link that scrolls into view. With ~25 footer
 * links and ~20 menu links on every page, each page view made 30-50 extra
 * requests to Vercel, which pushed the site past 1M CDN requests a month
 * with only a few thousand visitors. Pages still open normally on click.
 * Pass prefetch={true} on a link only where instant navigation matters.
 */
export default function Link({ prefetch = false, ...props }: ComponentProps<typeof NextLink>) {
  return <NextLink prefetch={prefetch} {...props} />;
}
