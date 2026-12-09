import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Manrope } from "next/font/google";
import { gymConfig } from "@/config/gym";
import "./globals.css";

const display = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const body = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

function siteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL.replace(/\/$/, "")}`;
  }
  return "http://localhost:3000";
}

const description = `Push your limits. Build strength. Become unstoppable. ${gymConfig.name} in Samdari — premium athletic training, elite coaches, and a community built different.`;

export const viewport: Viewport = {
  themeColor: "#171210",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: `${gymConfig.name} | Premium Gym & Fitness`,
    template: `%s | ${gymConfig.name}`,
  },
  description,
  keywords: [
    "gym",
    "fitness",
    "personal training",
    "strength training",
    gymConfig.name,
    "Samdari gym",
    "Rajasthan fitness",
    "HIIT",
    "membership",
  ],
  authors: [{ name: gymConfig.name }],
  creator: gymConfig.name,
  openGraph: {
    title: `${gymConfig.name} | Built Different.`,
    description: gymConfig.subtitle,
    type: "website",
    locale: "en_IN",
    siteName: gymConfig.name,
    images: [
      {
        url: gymConfig.heroImage,
        width: 1200,
        height: 630,
        alt: `${gymConfig.name} training`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: gymConfig.name,
    description: gymConfig.subtitle,
    images: [gymConfig.heroImage],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HealthClub",
  name: gymConfig.name,
  description,
  url: siteUrl(),
  telephone: gymConfig.contact.phone,
  email: gymConfig.contact.email,
  image: gymConfig.heroImage,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Sanjivani Plaza, Second Floor",
    addressLocality: "Samdari",
    addressRegion: "Rajasthan",
    postalCode: "344021",
    addressCountry: "IN",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "05:00",
      closes: "23:00",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="bg-ink text-fog antialiased">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
