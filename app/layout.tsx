import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Mono, Instrument_Serif } from "next/font/google";
import PageTransition from "@/components/PageTransition";
import { business, home, places } from "@/lib/content";
import { arrivalScript } from "@/lib/transition";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const serif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
});

const title = "Argueta Roofing | Commercial Roofing & Demolition in East Hartford, CT";
const description =
  "Flat and low-slope roofing, tear-offs, demolition, and asbestos removal from East Hartford, CT. Serving Connecticut and New England. Free estimates. Hablamos Español.";

export const metadata: Metadata = {
  metadataBase: new URL(business.url),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: business.name, title, description, url: "/", images: ["/images/og-image.png"] },
  twitter: { card: "summary_large_image", title, description, images: ["/images/og-image.png"] },
  // Google Search Console ownership
  verification: { google: "N9F44mG4bhsx0RmjJjO59c9OUOTAWswtdK0GXUiB_ho" },
};

export const viewport: Viewport = {
  themeColor: "#0a1424",
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "RoofingContractor",
    name: business.name,
    telephone: "+1-470-624-1232",
    email: business.email,
    url: business.url,
    image: `${business.url}/images/logo.png`,
    address: { "@type": "PostalAddress", addressLocality: home.name, addressRegion: "CT", addressCountry: "US" },
    areaServed: [home.name, ...places.map((p) => p.name)],
    openingHours: "Mo-Sa 07:00-19:00",
    knowsLanguage: ["en", "es"],
    priceRange: "$$",
  },
];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      // the arrival script may add pt-in before hydration
      suppressHydrationWarning
      className={`${archivo.variable} ${plexMono.variable} ${serif.variable}`}>
      <head>
        {/* a reload starts the day over: the browser must not put the page
            back where it was, so this runs before anything is painted */}
        <script
          dangerouslySetInnerHTML={{
            __html: `history.scrollRestoration="manual";addEventListener("pagehide",function(){scrollTo(0,0)});`,
          }}
        />
        {/* arriving from another page of the site: open under the cover */}
        <script dangerouslySetInnerHTML={{ __html: arrivalScript }} />
      </head>
      <body>
        <noscript>
          <style>{`.preloader{display:none}`}</style>
        </noscript>
        {children}
        <PageTransition />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
