"use server";

import { cookies } from "next/headers";
import { ACCESS_COOKIE, PASSWORD, accessToken } from "@/lib/taispeantas";

const ACCESS_MAX_AGE = 60 * 60 * 24 * 30;

export type UnlockState = { error?: "wrongPassword" };

export async function unlock(
  _prev: UnlockState,
  formData: FormData,
): Promise<UnlockState> {
  if (String(formData.get("password") ?? "") !== PASSWORD) {
    return { error: "wrongPassword" };
  }

  (await cookies()).set(ACCESS_COOKIE, await accessToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: ACCESS_MAX_AGE,
  });
  return {};
}
