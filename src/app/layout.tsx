import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import StructuredData from "./StructuredData";
import { profile } from "@/lib/portfolio";

const jakarta = localFont({
  src: [
    {
      path: "./fonts/PlusJakartaSans-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/PlusJakartaSans-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-sans",
  display: "swap",
});
export const viewport: Viewport = {
  themeColor: "#141716",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};
export const metadata: Metadata = {
  metadataBase: new URL(profile.website),
  title: {
    default: "Suraj Guvaju — Software Engineer · Web, Mobile & Backend",
    template: "%s | Suraj Guvaju",
  },
  description:
    "Software engineer in Kathmandu building mobile apps, backend systems, and web products. Explore work across Team Bhariya, GadiBazar, GhostTag, and more. Download role-specific CVs.",
  authors: [{ name: profile.name, url: profile.website }],
  creator: profile.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: profile.website,
    siteName: "Suraj Guvaju · Software Engineer",
    title: "Suraj Guvaju — Software for the real world",
    description:
      "Mobile apps, backend systems, and the work it takes to ship. Selected projects and role-specific CVs.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Suraj Guvaju · Software Engineer in Kathmandu",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Suraj Guvaju — Software Engineer",
    description:
      "Web, mobile, backend, and application delivery. Based in Kathmandu, Nepal.",
    images: ["/opengraph-image"],
  },
  robots: { index: true, follow: true },
  verification: { google: "aca9ecc45bcfbbd3" },
  icons: { icon: "/icon.svg", apple: "/apple-touch-icon.png" },
  manifest: "/site.webmanifest",
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body id="top" className={jakarta.variable}>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <StructuredData />
        <Navigation />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
