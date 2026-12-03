
import type { Metadata } from "next";

const siteUrl = "https://www.sundarmehandiartist.com";
const pageUrl = `${siteUrl}/nailspot`;
const ogImage = `${siteUrl}/images/og/nailspot-og.png`;

export const metadata: Metadata = {
  title:
    "NailSpot by Pinku | Nail Art & Nail Extensions in Sri Ganganagar",

  description:
    "Discover premium nail extensions, gel polish, creative nail art, manicures and nail care at NailSpot by Pinku in Sri Ganganagar, Rajasthan. Book your appointment.",

  keywords: [
    "NailSpot by Pinku",
    "Nail Art Studio Sri Ganganagar",
    "Nail Extensions Sri Ganganagar",
    "Gel Nail Extensions",
    "Acrylic Nails",
    "Bridal Nails",
    "Chrome Nails",
    "French Manicure",
    "Nail Artist Sri Ganganagar",
    "Pinku Nail Artist",
    "Nail Care and Treatment",
  ],

  alternates: {
    canonical: "/nailspot",
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: pageUrl,
    siteName: "NailSpot by Pinku",

    title:
      "NailSpot by Pinku | Nail Art & Nail Extensions in Sri Ganganagar",

    description:
      "Nail extensions, creative nail art, gel polish and premium nail care in Sri Ganganagar. Book your appointment at NailSpot by Pinku.",

    images: [
      {
        url: ogImage,
        width: 1659,
        height: 905,
        alt: "NailSpot by Pinku - Premium Nail Art and Nail Extensions",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "NailSpot by Pinku | Nail Art & Nail Extensions",

    description:
      "Premium nail art, extensions and nail care in Sri Ganganagar.",

    images: [
      {
        url: ogImage,
        alt: "NailSpot by Pinku promotional banner",
      },
    ],
  },
};

export default function NailspotLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
