import type { Metadata, Viewport } from "next";
import { fontVariables } from "@/styles/fonts";
import { site } from "@/lib/constants/site";
import "@/styles/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  // "./" se resuelve a la ruta de cada página
  alternates: { canonical: "./" },
  // Sin title/description: cada página hereda los suyos en Open Graph y Twitter
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: site.locale,
    url: "./",
    images: [site.ogImage],
  },
  twitter: {
    card: "summary_large_image",
    images: [site.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#3d3935",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-MX" className={`${fontVariables} antialiased`}>
      <body className="min-h-svh">{children}</body>
    </html>
  );
}
