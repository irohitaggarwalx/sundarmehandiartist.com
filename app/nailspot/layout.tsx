import type { Metadata } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://sundarmehandi.com";

export const metadata: Metadata = {
  title: "NailSpot by Pinku | Luxury Nail Art, Extensions & Bridal Nails",
  description:
    "Bespoke nail art, gel nail extensions, acrylic sets, and bridal nails crafted with high-fashion precision and salon-grade care by Pinku in Sri Ganganagar.",
  keywords: [
    "NailSpot by Pinku",
    "Nail Art Studio",
    "Gel Nail Extensions",
    "Acrylic Nails",
    "Bridal Nails",
    "Chrome Nails",
    "French Manicure",
    "Best Nail Artist in Sri Ganganagar",
    "Pinku Nail Artist",
  ],
  alternates: {
    canonical: "/nailspot",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${siteUrl}/nailspot`,
    siteName: "NailSpot by Pinku",
    title: "NailSpot by Pinku | Luxury Nail Art, Extensions & Bridal Nails",
    description:
      "Bespoke nail art, gel extensions, and custom bridal sets crafted with salon-grade care and high-fashion precision.",
    images: [
      {
        url: "/images/nailspot/nail-1.png",
        width: 1000,
        height: 600,
        alt: "NailSpot by Pinku Studio Logo and Nail Art",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NailSpot by Pinku | Luxury Nail Art, Extensions & Bridal Nails",
    description:
      "Bespoke nail art, gel extensions, and custom bridal sets crafted with salon-grade care and high-fashion precision.",
    images: ["/images/nailspot/nail-1.png"],
  },
};

export default function NailspotLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
