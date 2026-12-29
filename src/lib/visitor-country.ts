import { getCloudflareContext } from "@opennextjs/cloudflare";
import { headers } from "next/headers";
import { connection } from "next/server";

export async function getVisitorCountry() {
  await connection();

  const headerCountry = (await headers()).get("cf-ipcountry");

  try {
    const { cf } = await getCloudflareContext({ async: true });
    return (cf?.country ?? headerCountry ?? "").toUpperCase();
  } catch {
    return (headerCountry ?? "").toUpperCase();
  }
}
