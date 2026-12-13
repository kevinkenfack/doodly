import Home from "@/components/home";
import { redirect } from "@/i18n/navigation";

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const [{ locale }, query] = await Promise.all([params, searchParams]);
  if (query.style) {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(query))
      if (typeof value === "string") params.set(key, value);
    redirect({ href: "/playground?" + params.toString(), locale });
  }
  if (typeof query.seed === "string")
    redirect({ href: "/gallery?name=" + encodeURIComponent(query.seed), locale });
  return <Home />;
}
