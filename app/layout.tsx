import type { Metadata } from "next";
import MagneticCursor from "@/components/MagneticCursor";
import ScrollProgress from "@/components/ScrollProgress";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://rayanzaib.vercel.app"),
  title: {
    default: "Rayan Zaib — Founder · Developer · AI Builder",
    template: "%s | Rayan Zaib",
  },
  description:
    "Official portfolio and personal brand of Rayan Zaib: Founder, Web Developer, and AI Builder from Karachi, Pakistan. Building AI products, modern web platforms, and eCommerce experiences under ARVÉN.",
  keywords: [
    "Rayan Zaib",
    "Founder",
    "Developer",
    "AI Builder",
    "ARVÉN",
    "MedMaster AI",
    "Social Umbralea",
    "Excel Learning Hub",
    "Web Developer Karachi",
    "Shopify Expert Pakistan",
    "Next.js Developer",
    "Frontend Engineer",
    "eCommerce Specialist",
  ],
  authors: [{ name: "Rayan Zaib", url: "https://rayanzaib.vercel.app" }],
  creator: "Rayan Zaib",
  publisher: "ARVÉN",
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png" },
      { url: "/favicon.ico" },
    ],
    apple: [
      { url: "/favicon.png", type: "image/png" },
    ],
  },
  alternates: {
    canonical: "https://rayanzaib.vercel.app",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://rayanzaib.vercel.app",
    title: "Rayan Zaib — Founder · Developer · AI Builder",
    description:
      "I turn ideas into digital products. Building AI platforms, high-converting eCommerce experiences, and modern web applications from Karachi, Pakistan.",
    siteName: "Rayan Zaib Portfolio",
    images: [
      {
        url: "/images/profile.jpg",
        width: 800,
        height: 800,
        alt: "Rayan Zaib — Founder, Developer & AI Builder",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rayan Zaib — Founder · Developer · AI Builder",
    description:
      "Founder, Developer, and AI Builder turning ideas into digital products and eCommerce experiences under ARVÉN.",
    images: ["/images/profile.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const jsonLdPerson = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Rayan Zaib",
    url: "https://rayanzaib.vercel.app",
    image: "https://rayanzaib.vercel.app/images/profile.jpg",
    jobTitle: "Founder, Web Developer & AI Builder",
    worksFor: {
      "@type": "Organization",
      name: "ARVÉN",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Karachi",
      addressCountry: "PK",
    },
    sameAs: [
      "https://www.linkedin.com/in/rayan-zaib-225b5a328/",
      "https://medmaster-demoversion.vercel.app/",
      "https://ao-spicy-grill.vercel.app/",
      "https://excel-learning-hub-omega.vercel.app/",
    ],
    knowsAbout: [
      "Artificial Intelligence",
      "Web Development",
      "Next.js",
      "Shopify E-Commerce",
      "Frontend Engineering",
      "UI/UX Design",
    ],
  };

  const jsonLdWebSite = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Rayan Zaib — Official Portfolio",
    url: "https://rayanzaib.vercel.app",
    author: {
      "@type": "Person",
      name: "Rayan Zaib",
    },
  };

  return (
    <html lang="en" className="dark">
      <head>
        <link rel="icon" href="/favicon.png" type="image/png" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/favicon.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdPerson) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebSite) }}
        />
      </head>
      <body className="bg-[#080D19] text-[#F8FAFC] antialiased selection:bg-primary-accent/30 selection:text-secondary-accent">
        <MagneticCursor />
        <ScrollProgress />
        {children}
      </body>
    </html>
  );
}
