import type { Metadata } from "next";
import "./globals.css";
import { siteDescription, siteName, siteUrl } from "@/lib/site";

const organizationId = `${siteUrl}/#organization`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "لؤلؤة الأعمال | حلول النقل والخدمات اللوجستية في السعودية",
    template: "%s | لؤلؤة الأعمال",
  },
  description: siteDescription,
  applicationName: siteName,
  authors: [{ name: siteName, url: siteUrl }],
  creator: siteName,
  publisher: siteName,
  keywords: [
    "شركة نقل في السعودية",
    "خدمات لوجستية في السعودية",
    "النقل البري للبضائع",
    "حلول النقل للشركات",
    "توصيل وشحن داخل السعودية",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "ar_SA",
    url: siteUrl,
    siteName,
    title: "لؤلؤة الأعمال | حلول النقل والخدمات اللوجستية في السعودية",
    description: siteDescription,
    images: [
      {
        url: "/hero-reference-crop.png",
        width: 1920,
        height: 1320,
        alt: "شاحنة لؤلؤة الأعمال على طريق في المملكة العربية السعودية",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "لؤلؤة الأعمال | حلول النقل والخدمات اللوجستية في السعودية",
    description: siteDescription,
    images: ["/hero-reference-crop.png"],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: siteName,
      url: siteUrl,
      logo: `${siteUrl}/brand-logo-full.png`,
      image: `${siteUrl}/hero-reference-crop.png`,
      description: siteDescription,
      areaServed: { "@type": "Country", name: "المملكة العربية السعودية" },
      knowsAbout: [
        "النقل البري للبضائع",
        "الخدمات اللوجستية",
        "التوزيع داخل المدن",
        "إدارة سلاسل الإمداد",
      ],
      inLanguage: "ar-SA",
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: siteName,
      description: siteDescription,
      publisher: { "@id": organizationId },
      inLanguage: "ar-SA",
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar-SA" dir="rtl">
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
