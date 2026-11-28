import { NextResponse, type NextRequest } from "next/server";

/**
 * A/B split for the Google Ads landing page (Next.js 16 "proxy", formerly middleware).
 *
 *   /lp/ac-repair  →  shows /lp/ac-repair-a  or  /lp/ac-repair-b   (the address bar doesn't change)
 *
 *  - New visitor: 50/50 random variant, remembered for 30 days in a cookie,
 *    so a returning visitor always sees the same headline.
 *  - ?ab=a / ?ab=b forces a variant (for checking both pages); it is remembered too.
 *  - Query strings (utm_*, gclid) are kept, so attribution still works.
 *
 * Kept self-contained on purpose (the Next docs advise against shared modules in proxy).
 * The cookie name must match src/data/ab-tests.ts.
 */
const COOKIE = "ab_lp_ac_repair";
const THIRTY_DAYS = 60 * 60 * 24 * 30;
const isVariant = (v: string | undefined | null): v is "a" | "b" => v === "a" || v === "b";

export function proxy(request: NextRequest) {
  const forced = request.nextUrl.searchParams.get("ab");
  const saved = request.cookies.get(COOKIE)?.value;

  const variant = isVariant(forced)
    ? forced
    : isVariant(saved)
      ? saved
      : crypto.getRandomValues(new Uint8Array(1))[0] < 128
        ? "a"
        : "b";

  const url = request.nextUrl.clone();
  url.pathname = `/lp/ac-repair-${variant}`;
  url.searchParams.delete("ab");

  const response = NextResponse.rewrite(url);
  if (variant !== saved) {
    response.cookies.set(COOKIE, variant, {
      maxAge: THIRTY_DAYS,
      path: "/",
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      // readable by the page's JS on purpose: the lead form sends it with the lead
      httpOnly: false,
    });
  }
  return response;
}

// Only this one URL. Everything else on the site never touches the proxy.
export const config = {
  matcher: "/lp/ac-repair",
};
