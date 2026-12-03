
import React from "react";

export default function JsonLd() {
  const siteUrl = "https://www.sundarmehandiartist.com";

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BeautySalon",
        "@id": `${siteUrl}/#mehndi`,
        url: siteUrl,
        name: "Sundar Mehandi Artist",
        alternateName: "Sundar Mehndi Studio",
        description:
          "Professional bridal, Arabic, and traditional mehndi artistry for weddings, celebrations, and festive occasions in Sri Ganganagar and nearby areas.",
        image: `${siteUrl}/images/mehndi/mehndi-1.webp`,
        telephone: "+919877331708",
        priceRange: "₹₹",
        currenciesAccepted: "INR",
        paymentAccepted: "Cash, UPI, Online Transfer",
        address: {
          "@type": "PostalAddress",
          streetAddress: "73, Near Adarsh Park, Close to Durga Mandir",
          addressLocality: "Sri Ganganagar",
          addressRegion: "Rajasthan",
          postalCode: "335001",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: "29.9218388",
          longitude: "73.8763",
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
              "Sunday",
            ],
            opens: "10:00",
            closes: "20:00",
          },
        ],
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.9",
          reviewCount: "380",
          bestRating: "5",
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Mehndi Services",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Bridal Mehndi",
                description:
                  "Full hands, arms and feet with personalised details and intricate storytelling motifs.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Arabic Mehndi",
                description:
                  "Bold floral trails, open spaces, and graceful diagonal compositions.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Rajasthani Traditional Mehndi",
                description:
                  "Traditional peacocks, elephants, doli scenes, and heritage jaali patterns.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Minimal Henna Design",
                description:
                  "Fine lines, tiny blooms, rings, and delicate modern accents.",
              },
            },
          ],
        },
      },
      {
        "@type": "NailSalon",
        "@id": `${siteUrl}/#nailspot`,
        url: `${siteUrl}/nailspot`,
        name: "NailSpot by Pinku",
        description:
          "Luxury nail studio specializing in gel nail extensions, acrylic nails, bridal nail art, chrome finishes, and bespoke manicures.",
        image: `${siteUrl}/images/nailspot/nail-1.png`,
        telephone: "+919877331708",
        priceRange: "₹₹",
        currenciesAccepted: "INR",
        address: {
          "@type": "PostalAddress",
          streetAddress: "73, Near Adarsh Park, Close to Durga Mandir",
          addressLocality: "Sri Ganganagar",
          addressRegion: "Rajasthan",
          postalCode: "335001",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: "29.9218388",
          longitude: "73.8763",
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
              "Sunday",
            ],
            opens: "10:00",
            closes: "20:00",
          },
        ],
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.95",
          reviewCount: "520",
          bestRating: "5",
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
