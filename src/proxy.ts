import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { routing } from "./i18n/routing";
import { detectLocale } from "./i18n/detect";
import { ignitionPath, ignitionPathForLocale } from "./i18n/ignition-path";
const handleLocale = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname === ignitionPath) {
    const url = request.nextUrl.clone();
    url.pathname = `/es${ignitionPath}`;
    return NextResponse.rewrite(url);
  }
  if (pathname === ignitionPathForLocale("en") || pathname === `/es${ignitionPath}`) {
    const response = handleLocale(request);
    response.headers.delete("link");
    return response;
  }
  if (!/^\/(en|es)(\/|$)/.test(pathname)) {
    const locale = detectLocale(
      request.cookies.get("superspace-locale")?.value,
      request.headers.get("accept-language"),
      request.headers.get("x-vercel-ip-country"),
    );
    const url = request.nextUrl.clone();
    url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
    const response = NextResponse.redirect(url, 307);
    response.headers.set("Cache-Control", "private, no-store");
    response.headers.set("Vary", "Accept-Language, Cookie, X-Vercel-IP-Country");
    return response;
  }
  return handleLocale(request);
}
export const config = { matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"] };
