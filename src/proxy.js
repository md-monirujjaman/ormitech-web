import { NextResponse } from "next/server";
import { apiUrl } from "@/data/site";
import { contentSecurityPolicy } from "@/lib/csp.mjs";

/** Gives every page view its own nonce. Next.js reads it from the request's policy and puts it on the scripts it writes. */
export function proxy(request) {
  const nonce = btoa(crypto.randomUUID());
  const policy = contentSecurityPolicy({ nonce, apiOrigin: new URL(apiUrl).origin, dev: process.env.NODE_ENV === "development" });

  const headers = new Headers(request.headers);
  headers.set("x-nonce", nonce);
  headers.set("Content-Security-Policy", policy);

  const response = NextResponse.next({ request: { headers } });
  response.headers.set("Content-Security-Policy", policy);
  return response;
}

export const config = {
  // Pages only: not the API routes, build files, or the folders and files in public/.
  matcher: ["/((?!api/|_next/|brand/|icons/|images/|videos/|favicon.ico|manifest.json|robots.txt|sitemap.xml|llms.txt|opengraph-image|tumi_banai_dao.mp4).*)"]
};
