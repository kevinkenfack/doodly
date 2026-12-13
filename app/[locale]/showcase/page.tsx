import Showcase from "@/components/showcase";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return { title: `${locale === "fr" ? "Vitrine" : "Showcase"} · Doodly` };
}
export default function Page() {
  return <Showcase />;
}
