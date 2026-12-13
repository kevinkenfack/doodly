import type { Metadata } from "next";
import Script from "next/script";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import "@fontsource/cascadia-code/400.css";
import "../globals.css";
import "../site.css";
import { routing, type Locale } from "@/i18n/routing";

const deploymentHost =
  process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const french = locale === "fr";
  const title = french
    ? "Doodly — Générateur d’avatars et API open source"
    : "Doodly — Open Source Avatar Generator & API";
  const description = french
    ? "Générez des avatars cohérents à partir d’un nom ou d’un identifiant. Explorez les styles, utilisez l’API HTTP ou connectez votre client MCP."
    : "Generate consistent avatars from a name or ID. Explore styles, use the HTTP API, install the JavaScript library or connect your MCP client.";

  return {
    title,
    description,
    metadataBase: new URL(
      deploymentHost ? `https://${deploymentHost}` : "http://localhost:3000",
    ),
    openGraph: {
      title,
      description,
      siteName: "Doodly",
      locale: french ? "fr_FR" : "en_US",
      images: [{
        url: "/og-image.png",
        width: 1230,
        height: 630,
        alt: french ? "Doodly — Des avatars gratuits pour vos applications" : "Doodly — Free avatars for your apps",
      }],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og-image.png"],
    },
  };
}

export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const messages = await getMessages();

  return (
    <html lang={locale as Locale} className="bg-background">
      <body>
        <NextIntlClientProvider messages={messages}>{children}</NextIntlClientProvider>
        <Script
          src="https://coolanalytics.dev/hb.js"
          data-site="fe35166cb85a6de409c1bd46"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
