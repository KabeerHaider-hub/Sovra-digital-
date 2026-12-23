import type { Metadata, Viewport } from "next";
import "./globals.css";
import Nav from "@/components/ui/Nav";
import Footer from "@/components/ui/Footer";
import Backdrop from "@/components/three/Backdrop";
import ChatWidget from "@/components/chat/ChatWidget";
import { SITE_URL } from "@/lib/site";
import { brand } from "@/lib/content";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "ThronZ Digital · Web, Apps, E-Commerce, SEO & Marketing Agency", template: "%s · ThronZ Digital" },
  description:
    "ThronZ Digital is a full-service digital agency. One team for websites, mobile apps, software, AI automation, online stores, Amazon and marketplace management, SEO, ads, social media, branding and ebooks, at prices built for growing businesses.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "ThronZ Digital",
    title: "ThronZ Digital · Everything digital. One team.",
    description: "Websites, apps, stores, marketing and AI, built and run by one team.",
    url: SITE_URL,
  },
  twitter: { card: "summary_large_image", title: "ThronZ Digital", description: brand.tagline },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#05070b", width: "device-width", initialScale: 1 };

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "ThronZ Digital",
  url: SITE_URL,
  logo: `${SITE_URL}/icon.svg`,
  slogan: brand.tagline,
  description: "Full-service digital agency: websites, mobile apps, software, AI automation, e-commerce, marketplace management, SEO, PPC, social media, branding and ebook publishing.",
  areaServed: ["US", "GB", "AE"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=clash-display@500,600&f[]=general-sans@400,500,600&display=swap" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600&family=Playfair+Display:ital,wght@1,500&display=swap" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
      </head>
      <body className="grain min-h-screen">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-cyan focus:px-4 focus:py-2 focus:text-void">
          Skip to content
        </a>
        <Backdrop />
        <Nav />
        <main id="main" className="relative z-10">{children}</main>
        <Footer />
        <ChatWidget />
      </body>
    </html>
  );
}
