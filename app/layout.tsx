import type { Metadata } from "next";
import Script from "next/script";
import "@fontsource/cascadia-code/400.css";
import "./globals.css";
import "./site.css";

const title = "Doodly — Open Source Avatar Generator & API";
const description =
  "Generate consistent avatars from a name or ID. Explore styles, use the HTTP API, install the JavaScript library or connect your MCP client.";

const deploymentHost =
  process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL(
    deploymentHost ? `https://${deploymentHost}` : "http://localhost:3000",
  ),
  openGraph: {
    title,
    description,
    siteName: "Doodly",
    images: [
      {
        url: "/og-image.png",
        width: 1230,
        height: 630,
        alt: "Doodly — Free avatars for your apps",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.png"],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Script
          src="https://coolanalytics.dev/hb.js"
          data-site="fe35166cb85a6de409c1bd46"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
