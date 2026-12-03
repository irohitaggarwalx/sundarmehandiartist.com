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

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://sundarmehandi.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Sundar Mehandi Artist | Best Bridal Mehndi & Nail Studio",
    template: "%s | Sundar Mehandi Artist & NailSpot",
  },
  description:
    "Exquisite hand-drawn bridal, arabic, and traditional mehndi designs by Sundar Mehandi Artist & luxury nail extensions by NailSpot by Pinku. Book appointments for weddings and special occasions.",
  keywords: [
    "Sundar Mehandi Artist",
    "Bridal Mehndi Artist",
    "Best Mehndi Artist in Sri Ganganagar",
    "Arabic Mehndi Design",
    "Rajasthani Mehndi",
    "NailSpot by Pinku",
    "Nail Extensions",
    "Bridal Nails",
    "Gel Nail Art",
    "Wedding Henna Artist",
    "Indian Mehndi Studio",
  ],
  authors: [
    { name: "Sundar Mehandi Artist" },
    { name: "NailSpot by Pinku" },
  ],
  creator: "Sundar Mehandi Artist",
  publisher: "Sundar Mehandi Artist & NailSpot",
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
    siteName: "Sundar Mehandi Artist & NailSpot",
    title: "Sundar Mehandi Artist | Best Bridal Mehndi & Nail Studio",
    description:
      "Hand-drawn bridal mehndi and luxury nail studio. Explore design gallery, styles, wedding celebrations, and book appointments via WhatsApp.",
    images: [
      {
        url: "/images/mehndi/mehndi-1.webp",
        width: 1200,
        height: 630,
        alt: "Sundar Mehandi Artist Bridal Mehndi Artistry",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sundar Mehandi Artist | Best Bridal Mehndi & Nail Studio",
    description:
      "Hand-drawn bridal mehndi and luxury nail studio. Explore design gallery and book appointments.",
    images: ["/images/mehndi/mehndi-1.webp"],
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
