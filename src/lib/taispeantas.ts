import { cookies } from "next/headers";

export const ACCESS_COOKIE = "taispeantas";
export const PASSWORD = "R@1d1oN@L1f3_tograBLP";

export async function accessToken() {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(`taispeantas:${PASSWORD}`),
  );
  return Buffer.from(digest).toString("hex");
}

export async function hasAccess() {
  const cookie = (await cookies()).get(ACCESS_COOKIE)?.value;
  return cookie === (await accessToken());
}
