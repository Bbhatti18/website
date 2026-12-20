import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import "./site.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MobileActionBar } from "@/components/MobileActionBar";
import { SITE_URL, BRAND, ADDRESS_LINE } from "@/lib/hostel";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BRAND} Near UMT Lahore | Safe AC Rooms from PKR 13,000`,
    template: `%s | ${BRAND}`,
  },
  description:
    "Secure, quiet girls hostel at 6-C Faisal Garden opposite UMT Lahore: AC and attached-bath rooms from PKR 13,000/month, controlled entry, 10 PM quiet hours and transparent digital billing.",
  applicationName: BRAND,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: BRAND,
    title: `${BRAND} Near UMT Lahore | Safe AC Rooms from PKR 13,000`,
    description:
      "Safe, study-friendly girls hostel opposite UMT Lahore with AC rooms from PKR 13,000, 10 PM quiet hours and transparent digital billing.",
    url: SITE_URL,
    images: [{ url: "/og-default.svg", width: 1200, height: 630, alt: BRAND }],
    locale: "en_PK",
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND} Near UMT Lahore | Safe AC Rooms from PKR 13,000`,
    description:
      "Safe, study-friendly girls hostel opposite UMT Lahore with AC rooms from PKR 13,000, 10 PM quiet hours and transparent digital billing.",
    images: ["/og-default.svg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-PK" className={`${jakarta.variable} ${inter.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          Skip to main content
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
        <MobileActionBar />
        <span className="sr-only">{ADDRESS_LINE}</span>
      </body>
    </html>
  );
}
