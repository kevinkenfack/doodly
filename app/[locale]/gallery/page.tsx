import Welcome from "@/components/welcome";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return { title: `${locale === "fr" ? "Galerie" : "Gallery"} · Doodly` };
}
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { name } = await searchParams;
  return <Welcome initialName={typeof name === "string" ? name : ""} />;
}
