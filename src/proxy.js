import { NextResponse } from "next/server";
import { apiUrl } from "@/data/site";
import { contentSecurityPolicy } from "@/lib/csp.mjs";

/** Gives every page view its own nonce. Next.js reads it from the request's policy and puts it on the scripts it writes. */
export function proxy(request) {
  // A chat's product link arrives as ?c=<signed token>: kept in a cookie for this shop, so the address stays clean and an
  // order still goes back into that chat.
  const chat = request.nextUrl.searchParams.get("c");
  if (chat && request.nextUrl.pathname.startsWith("/shop/")) {
    const clean = request.nextUrl.clone();
    clean.searchParams.delete("c");
    const redirect = NextResponse.redirect(clean);
    if (/^[\w-]{20,400}\.[\w-]{20,60}$/.test(chat)) {
      redirect.cookies.set("shop_chat", chat, { path: request.nextUrl.pathname.split("/").slice(0, 3).join("/"), httpOnly: true, secure: clean.protocol === "https:", sameSite: "lax", maxAge: 90 * 86_400 });
    }
    return redirect;
  }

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
