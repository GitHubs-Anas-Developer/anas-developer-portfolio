import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { BRAND_INFO, SITE_URL } from "@/data/portfolio";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#080D1A" },
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  title:
    "ANAS DEVELOPER | Anas — Freelance Full Stack Web Developer (Next.js, React, E-commerce)",
  description:
    "Anas (ANAS DEVELOPER) is a Freelance Full Stack Web Developer from India building modern e-commerce platforms, custom admin dashboards, and business websites for clients in Kerala, India, UAE, and internationally.",
  keywords: [
    "Freelance Web Developer",
    "E-commerce Website Developer",
    "React Developer",
    "Next.js Developer",
    "Admin Dashboard Developer",
    "Full-Stack Web Developer India",
    "Freelance Web Developer Kerala",
    "Web Developer UAE",
    "ANAS DEVELOPER",
    "Anas",
    "ELEZIO",
    "CASHFLOW",
  ],
  authors: [{ name: "Anas", url: SITE_URL }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    title: "ANAS DEVELOPER | Freelance Full Stack Web Developer",
    description:
      "Building Modern Websites That Help Businesses Grow. E-commerce platforms, custom admin dashboards, and modern business websites.",
    siteName: "ANAS DEVELOPER",
  },
  twitter: {
    card: "summary_large_image",
    title: "ANAS DEVELOPER | Freelance Full Stack Web Developer",
    description:
      "Building Modern Websites That Help Businesses Grow. Available for freelance projects.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: BRAND_INFO.displayName,
  alternateName: BRAND_INFO.brandName,
  jobTitle: BRAND_INFO.role,
  url: SITE_URL,
  sameAs: [BRAND_INFO.githubProfileUrl],
  address: {
    "@type": "PostalAddress",
    addressCountry: BRAND_INFO.country,
  },
  knowsAbout: [
    "Next.js",
    "React.js",
    "JavaScript",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Tailwind CSS",
    "E-commerce Development",
    "Admin Dashboard Development",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col selection:bg-[#2563EB]/30 selection:text-[#60A5FA]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-[#2563EB] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
