import type { Metadata } from "next";
import { Noto_Sans_JP, Noto_Serif_JP } from "next/font/google";
import "./globals.css";
import SiteChrome from "@/components/SiteChrome";
import { site } from "@/lib/site";

const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  variable: "--font-noto-sans-jp",
  display: "swap",
});

const notoSerifJP = Noto_Serif_JP({
  subsets: ["latin"],
  weight: ["400", "600", "800"],
  variable: "--font-noto-serif-jp",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}｜馬の学校【高校】千葉県山武市・バジガク`,
    template: `%s｜${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  icons: { icon: "/images/favicon.png", shortcut: "/images/favicon.png" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "ja_JP",
    siteName: site.name,
    images: [{ url: "/images/DSC_0028.jpg" }],
  },
  twitter: { card: "summary_large_image" },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "HighSchool",
  name: site.name,
  alternateName: site.shortName,
  url: site.url,
  logo: `${site.url}/images/logo.png`,
  description: site.description,
  telephone: site.tel,
  faxNumber: site.fax,
  address: {
    "@type": "PostalAddress",
    postalCode: "289-1213",
    addressRegion: "千葉県",
    addressLocality: "山武市",
    streetAddress: "雨坪10番地",
    addressCountry: "JP",
  },
  sameAs: Object.values(site.sns),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <body className={`${notoSansJP.variable} ${notoSerifJP.variable}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
