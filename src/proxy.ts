import { NextRequest, NextResponse } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

const intl = createMiddleware(routing);

// App Router segments can't contain non-ASCII characters, so public paths with
// a fada are served from an ASCII folder of the same name.
const ACCENTED_SEGMENTS: Record<string, string> = {
  taispeántas: "taispeantas",
};
const ASCII_SEGMENTS = Object.fromEntries(
  Object.entries(ACCENTED_SEGMENTS).map(([accented, ascii]) => [
    ascii,
    accented,
  ]),
);

function mapSegments(pathname: string, map: Record<string, string>) {
  let changed = false;
  const mapped = pathname
    .split("/")
    .map((segment) => {
      let decoded: string;
      try {
        decoded = decodeURIComponent(segment).normalize("NFC");
      } catch {
        return segment;
      }
      if (!(decoded in map)) return segment;
      changed = true;
      return encodeURIComponent(map[decoded]);
    })
    .join("/");
  return changed ? mapped : null;
}

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const accented = mapSegments(pathname, ASCII_SEGMENTS);
  if (accented) {
    const url = request.nextUrl.clone();
    url.pathname = accented;
    return NextResponse.redirect(url, 308);
  }

  const ascii = mapSegments(pathname, ACCENTED_SEGMENTS);
  if (!ascii) return intl(request);

  const url = request.nextUrl.clone();
  url.pathname = ascii;
  const response = intl(new NextRequest(url, request));

  const location = response.headers.get("location");
  if (location) {
    const target = new URL(location, request.url);
    target.pathname =
      mapSegments(target.pathname, ASCII_SEGMENTS) ?? target.pathname;
    response.headers.set("location", target.toString());
    return response;
  }

  // Already-prefixed paths pass straight through next-intl, so point them at the
  // ASCII folder ourselves.
  if (response.headers.get("x-middleware-next")) {
    const headers = new Headers(response.headers);
    headers.delete("x-middleware-next");
    return NextResponse.rewrite(url, { headers });
  }
  return response;
}

export const config = {
  matcher:
    "/((?!api|_next|_vercel|icon|apple-icon|.*opengraph-image|.*\\..*).*)",
};
