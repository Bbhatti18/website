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
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BRAND} | Opposite UMT Lahore`,
    template: `%s | ${BRAND}`,
  },
  description:
    "Quiet, supervised female-only residence at 6-C Faisal Garden opposite UMT Lahore. Controlled entry, 10 PM quiet hours, backup power, Wi-Fi, and resident portal.",
  applicationName: BRAND,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: BRAND,
    title: `${BRAND} | Opposite UMT Lahore`,
    description:
      "Quiet, supervised female-only residence opposite UMT Lahore with controlled entry, 10 PM quiet hours, and resident portal.",
    url: SITE_URL,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: BRAND }],
    locale: "en_PK",
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND} | Opposite UMT Lahore`,
    description:
      "Quiet, supervised female-only residence opposite UMT Lahore with controlled entry, 10 PM quiet hours, and resident portal.",
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#0D1517" },
  ],
  width: "device-width",
  initialScale: 1,
};

const THEME_INIT = `(function(){try{var t=localStorage.getItem("theme");if(t!=="dark"&&t!=="light"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}document.documentElement.dataset.theme=t;}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-PK"
      className={`${jakarta.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
      </head>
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
