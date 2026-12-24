import type { Metadata } from "next";
import { headers } from "next/headers";

import "./globals.css";
import AttributionTracker from "@/components/AttributionTracker";
import Footer from "@/components/Footer";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import Header from "@/components/Header";
import SchemaOrg from "@/components/SchemaOrg";
import StickyMobileCTA from "@/components/StickyMobileCTA";
import { LocaleProvider } from "@/components/LocaleProvider";
import { LOCALE_CONFIG, localeFromHeader } from "@/lib/i18n";
import { organizationSchema, websiteSchema } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Off-Market Yachts for Sale | Private Yacht Opportunities",
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.legalName }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE.url,
    siteName: SITE.name,
    title: "Off-Market Yachts for Sale | Private Yacht Opportunities",
    description: SITE.description,
    images: [
      {
        url: "/og-default.jpg",
        width: 1200,
        height: 630,
        alt: `${SITE.name} — ${SITE.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Off-Market Yachts for Sale | Private Yacht Opportunities",
    description: SITE.description,
    images: ["/og-default.jpg"],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  alternates: { canonical: SITE.url },
  formatDetection: { telephone: false },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = localeFromHeader((await headers()).get("x-om-locale"));
  return (
    <html lang={LOCALE_CONFIG[locale].htmlLang} dir={LOCALE_CONFIG[locale].dir} className="h-full antialiased" suppressHydrationWarning>
      <body className="flex min-h-full flex-col bg-paper text-ink">
        <LocaleProvider locale={locale}>
        {/* Light is the default; a stored "dark" or "system" choice is applied before paint so there is no flash. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('theme');if(t==='dark'||(t==='system'&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark')}}catch(e){}`,
          }}
        />
        <SchemaOrg schema={[organizationSchema(locale), websiteSchema(locale)]} />
        <GoogleAnalytics />
        <AttributionTracker />
        <Header />
        <main id="main" className="flex-1 pb-[68px] md:pb-0">
          {children}
        </main>
        <Footer />
        <StickyMobileCTA />
        </LocaleProvider>
      </body>
    </html>
  );
}
