import Playground from "@/components/playground";
import { parseSettings, type Settings } from "@/lib/generate";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return { title: `${locale === "fr" ? "Studio" : "Playground"} · Doodly` };
}
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(await searchParams))
    if (typeof value === "string") query.set(key, value);
  if (!query.has("seed")) query.set("seed", "Kevin Kenfack");
  let initial: Settings;
  let error = "";
  try {
    initial = parseSettings(query.get("style") ?? "folk", query);
  } catch (e) {
    initial = { style: "folk", seed: "Kevin Kenfack" };
    error = e instanceof Error ? e.message : "Invalid settings";
  }
  return (
    <Playground
      key={query.toString()}
      initial={initial}
      initialFormat={query.get("format") === "png" ? "png" : "svg"}
      error={error}
    />
  );
}
