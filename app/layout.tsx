
import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans, Manrope } from "next/font/google";
import { SecurityGuard, JsonLd, SmoothScroll } from "@/components";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#1d100d",
  width: "device-width",
  initialScale: 1,
};

const siteUrl = "https://www.sundarmehandiartist.com";
const ogImage = `${siteUrl}/images/og/sundar-mehandi-og.jpg`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default:
      "Bridal Mehndi Artist in Sri Ganganagar | Sundar Mehandi Artist",
    template: "%s | Sundar Mehandi Artist",
  },

  description:
    "Discover beautiful bridal, engagement, Arabic and traditional Rajasthani mehndi by Sundar Mehandi Artist in Sri Ganganagar. Serving nearby cities with studio and home-visit bookings. Enquire for wedding and festival events.",

  keywords: [
    "Sundar Mehandi Artist",
    "Bridal Mehndi Artist Sri Ganganagar",
    "Mehndi Artist Sri Ganganagar",
    "Mehndi Artist Hanumangarh",
    "Mehndi Artist Anupgarh",
    "Mehndi Artist Suratgarh",
    "Bridal Mehndi Rajasthan",
    "Arabic Mehndi Designs",
    "Rajasthani Mehndi Designs",
    "Engagement Mehndi",
    "Wedding Guest Mehndi",
    "Karwa Chauth Mehndi",
    "Festival Mehndi",
    "NailSpot by Pinku",
    "Nail Extensions Sri Ganganagar",
  ],

  authors: [
    { name: "Sundar Mehandi Artist" },
    { name: "NailSpot by Pinku" },
  ],

  creator: "Sundar Mehandi Artist",
  publisher: "Sundar Mehandi Artist",

  formatDetection: {
    email: false,
    address: true,
    telephone: true,
  },

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Sundar Mehandi Artist",
    title:
      "Bridal Mehndi Artist in Sri Ganganagar | Sundar Mehandi Artist",
    description:
      "Bridal, wedding, party and custom mehndi designs in Sri Ganganagar, Rajasthan. Studio appointments and home service by Sundar Mehandi Artist.",
    images: [
      {
        url: ogImage,
        width: 1677,
        height: 938,
        alt: "Sundar Mehandi Artist - Bridal and Wedding Mehndi in Sri Ganganagar",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Bridal Mehndi Artist in Sri Ganganagar | Sundar Mehandi Artist",
    description:
      "Bridal, wedding, party and custom mehndi designs in Sri Ganganagar. Studio appointments and home service.",
    images: [
      {
        url: ogImage,
        alt: "Sundar Mehandi Artist promotional banner",
      },
    ],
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
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cormorantGaramond.variable} ${dmSans.variable} ${manrope.variable} h-full antialiased`}
    >
      <head>
        <JsonLd />
      </head>
      <body>
        <SecurityGuard />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
