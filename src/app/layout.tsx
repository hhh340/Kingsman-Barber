import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingContact from "@/components/layout/FloatingContact";
import MotionProvider from "@/components/MotionProvider";
import { SITE_NAME, SITE_URL, SITE_TAGLINE, CONTACT, HOURS } from "@/lib/constants";
import { heroImage } from "@/lib/images";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz", "SOFT", "WONK"],
  weight: "variable",
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0c0b0a",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — ${SITE_TAGLINE}`,
    template: `%s — ${SITE_NAME}`,
  },
  description:
    "Kingsman Barber Co. is a premium modern barbershop in New York offering precision haircuts, skin fades, beard sculpting and hot towel shaves. Book your consultation today.",
  keywords: [
    "barbershop",
    "mens haircut",
    "skin fade",
    "beard trim",
    "hot towel shave",
    "premium grooming",
    "New York barbershop",
    "Kingsman Barber Co.",
  ],
  authors: [{ name: SITE_NAME }],
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} — ${SITE_TAGLINE}`,
    description:
      "A premium modern barbershop offering precision haircuts, skin fades, beard sculpting and hot towel shaves.",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — ${SITE_TAGLINE}`,
    description:
      "A premium modern barbershop offering precision haircuts, skin fades, beard sculpting and hot towel shaves.",
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const dayMap: Record<string, string> = {
  Monday: "Monday",
  Tuesday: "Tuesday",
  Wednesday: "Wednesday",
  Thursday: "Thursday",
  Friday: "Friday",
  Saturday: "Saturday",
  Sunday: "Sunday",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BarberShop",
  name: SITE_NAME,
  image: heroImage.src,
  url: SITE_URL,
  telephone: CONTACT.phone,
  email: CONTACT.email,
  priceRange: "$$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: CONTACT.address.line1,
    addressLocality: "New York",
    addressRegion: "NY",
    postalCode: "10014",
    addressCountry: "US",
  },
  openingHoursSpecification: HOURS.map((h) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: dayMap[h.day],
    opens: to24h(h.hours.split(" – ")[0]),
    closes: to24h(h.hours.split(" – ")[1]),
  })),
  sameAs: [CONTACT.instagram, CONTACT.facebook],
};

function to24h(time: string) {
  const [t, period] = time.split(" ");
  const [hours, m] = t.split(":").map(Number);
  let h = hours;
  if (period === "PM" && h !== 12) h += 12;
  if (period === "AM" && h === 12) h = 0;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable} h-full`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col antialiased bg-charcoal-950 text-cream-100">
        <MotionProvider>
          <a href="#main-content" className="skip-link">
            Skip to content
          </a>
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <FloatingContact />
        </MotionProvider>
      </body>
    </html>
  );
}
