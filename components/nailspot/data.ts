export interface ServiceItem {
  name: string;
  text: string;
  price: string;
  time: string;
  image: string;
  art: string[];
}

export interface GalleryItem {
  title: string;
  cat: string;
  image: string;
  art: string[];
  layout: number;
  tall: number;
}

export interface TestimonialItem {
  text: string;
  name: string;
  stars: number;
}

export const SALON = {
  phone: "+91 98773 31708",
  whatsapp: "919877331708",
  instagram: "https://www.instagram.com/nailspot.by.pinku/",
  address:
    "73, Near Adarsh Park, Close to Durga Mandir, Sri Ganganagar, Rajasthan 335001, India",
  mapsLink: "https://maps.app.goo.gl/BMAxZ2sf6GWD2iNu6",
  hours: [["Monday to Saturday", "10:00 AM – 8:00 PM (Flexible)"]],

  booking: {
    endpoint: "",
    slots: [
      "10:00",
      "11:00",
      "12:00",
      "13:00",
      "15:00",
      "16:00",
      "17:00",
      "18:00",
    ],
    closedDays: [],
    daysAhead: 60,
    bookedSlots: {},
  },

  services: [
    {
      name: "Classic Manicure",
      text: "Shaping, cuticle care and a clean, glossy coat.",
      price: "",
      time: "",
      image: "/images/nailspot/new/Classic Manicure.jpeg",
      art: ["nude", "gloss"],
    },
    {
      name: "Luxury Manicure",
      text: "A slower ritual with soak, exfoliation, massage and polish.",
      price: "",
      time: "",
      image: "/images/nailspot/new/luxury manicure.jpeg",
      art: ["rose", "gold"],
    },
    {
      name: "Gel Nail Extensions",
      text: "Natural-looking length with a lightweight, high-shine finish.",
      price: "",
      time: "",
      image: "/images/nailspot/new/gel extension.jpeg",
      art: ["jelly", "gloss"],
    },
    {
      name: "Acrylic Nail Extensions",
      text: "Sculpted strength and shape for statement length.",
      price: "",
      time: "",
      image: "/images/nailspot/new/Acrylic extension.jpeg",
      art: ["burgundy", "nude"],
    },
    {
      name: "Nail Art & Custom Designs",
      text: "Bring a reference or a mood and we design it with you.",
      price: "",
      time: "",
      image: "/images/nailspot/new/Nail art and custom design.jpeg",
      art: ["swirl", "dots"],
    },
    {
      name: "French Nail Art",
      text: "The classic tip, or a fine line in the colour you love.",
      price: "",
      time: "",
      image: "/images/nailspot/new/French nail art.jpeg",
      art: ["french", "microfrench"],
    },
    {
      name: "Chrome Nails",
      text: "Mirror and pearl powders for a liquid-metal glow.",
      price: "",
      time: "",
      image: "/images/nailspot/new/chrome.jpeg",
      art: ["chrome", "pearl"],
    },
    {
      name: "Bridal Nail Art",
      text: "Pearls, lace and fine detail matched to your wedding look.",
      price: "",
      time: "",
      image: "/images/nailspot/new/bridal nail.jpeg",
      art: ["bridal", "pearl"],
    },
    {
      name: "Nail Refills",
      text: "Fill the regrowth and refresh the shape of your set.",
      price: "",
      time: "",
      image: "/images/nailspot/new/Nail refil.jpeg",
      art: ["rose", "jelly"],
    },
    {
      name: "Nail Removal",
      text: "Gentle removal of gel or acrylic that respects your nails.",
      price: "",
      time: "",
      image: "/images/nailspot/collection/Nail Removal/nail removal.jpeg",
      art: ["bare", "nude"],
    },
    {
      name: "Nail Care & Treatments",
      text: "Conditioning care for dry, brittle or tired nails.",
      price: "",
      time: "",
      image: "/images/nailspot/new/Nail care & treatment.jpeg",
      art: ["bare", "gloss"],
    },
  ],

  gallery: [
    // --- Minimal Nails Collection ---
    {
      title: "Bare Silk",
      cat: "Minimal Nails",
      image: "/images/nailspot/collection/Minimal nails/Bare silk.JPG",
      art: ["bare", "microfrench"],
      layout: 0,
      tall: 1.3,
    },
    {
      title: "Fine Line",
      cat: "Minimal Nails",
      image: "/images/nailspot/collection/Minimal nails/Fine line.JPG",
      art: ["microfrench", "nude"],
      layout: 1,
      tall: 0.9,
    },
    {
      title: "Quiet Nude",
      cat: "Minimal Nails",
      image: "/images/nailspot/collection/Minimal nails/quite nude.JPG",
      art: ["bare", "gloss"],
      layout: 2,
      tall: 1.05,
    },
    {
      title: "Clean French",
      cat: "Minimal Nails",
      image: "/images/nailspot/collection/Minimal nails/Clean french.JPG",
      art: ["french", "nude"],
      layout: 0,
      tall: 1.2,
    },
    {
      title: "Milky Veil",
      cat: "Minimal Nails",
      image: "/images/nailspot/collection/Minimal nails/Milky veil.JPG",
      art: ["pearl", "bare"],
      layout: 1,
      tall: 0.95,
    },
    {
      title: "Petal Tip",
      cat: "Minimal Nails",
      image: "/images/nailspot/collection/Minimal nails/Petal tip.JPG",
      art: ["french", "rose"],
      layout: 2,
      tall: 1.15,
    },
    {
      title: "Satin Nude",
      cat: "Minimal Nails",
      image: "/images/nailspot/collection/Minimal nails/Satin nude.JPG",
      art: ["nude", "pearl"],
      layout: 0,
      tall: 1.0,
    },
    {
      title: "Blush Outline",
      cat: "Minimal Nails",
      image: "/images/nailspot/collection/Minimal nails/Blush outline.JPG",
      art: ["microfrench", "rose"],
      layout: 1,
      tall: 1.1,
    },
    {
      title: "Natural Muse",
      cat: "Minimal Nails",
      image: "/images/nailspot/collection/Minimal nails/Natural muse.JPG",
      art: ["bare", "french"],
      layout: 2,
      tall: 0.95,
    },
    {
      title: "Soft Almond",
      cat: "Minimal Nails",
      image: "/images/nailspot/collection/Minimal nails/Soft almond.JPG",
      art: ["nude", "gloss"],
      layout: 0,
      tall: 1.15,
    },

    // --- Luxury Nails Collection ---
    {
      title: "Burgundy Hour",
      cat: "Luxury Nails",
      image: "/images/nailspot/collection/Luxury nails/Burgundy Hour.jpeg",
      art: ["burgundy", "gold"],
      layout: 1,
      tall: 1.0,
    },
    {
      title: "Gilded Edge",
      cat: "Luxury Nails",
      image: "/images/nailspot/collection/Luxury nails/Gilded Edge.jpeg",
      art: ["gold", "burgundy"],
      layout: 2,
      tall: 1.25,
    },
    {
      title: "Champagne Glow",
      cat: "Luxury Nails",
      image: "/images/nailspot/collection/Luxury nails/Champagne glow.jpeg",
      art: ["gold", "pearl"],
      layout: 0,
      tall: 1.1,
    },
    {
      title: "Golden Muse",
      cat: "Luxury Nails",
      image: "/images/nailspot/collection/Luxury nails/Golden Muse.jpeg",
      art: ["gold", "burgundy"],
      layout: 1,
      tall: 1.2,
    },
    {
      title: "Midnight Pearl",
      cat: "Luxury Nails",
      image: "/images/nailspot/collection/Luxury nails/midnight pearl.jpeg",
      art: ["burgundy", "pearl"],
      layout: 2,
      tall: 1.05,
    },
    {
      title: "Rose Gold Luxe",
      cat: "Luxury Nails",
      image: "/images/nailspot/collection/Luxury nails/Rose gold.jpeg",
      art: ["rose", "gold"],
      layout: 0,
      tall: 1.15,
    },
    {
      title: "Royal Gloss",
      cat: "Luxury Nails",
      image: "/images/nailspot/collection/Luxury nails/Royal gloss.jpeg",
      art: ["gold", "chrome"],
      layout: 1,
      tall: 1.0,
    },
    {
      title: "Ruby Satin",
      cat: "Luxury Nails",
      image: "/images/nailspot/collection/Luxury nails/Ruby.jpeg",
      art: ["burgundy", "pearl"],
      layout: 2,
      tall: 1.2,
    },
    {
      title: "Velvet Touch",
      cat: "Luxury Nails",
      image: "/images/nailspot/collection/Luxury nails/Valvet touch.jpeg",
      art: ["burgundy", "swirl"],
      layout: 0,
      tall: 1.1,
    },
    {
      title: "Velvet Rouge",
      cat: "Luxury Nails",
      image: "/images/nailspot/collection/Luxury nails/velvet.jpeg",
      art: ["burgundy", "gloss"],
      layout: 1,
      tall: 1.25,
    },

    // --- Bridal Collection ---
    {
      title: "Pearl Vows",
      cat: "Bridal Collection",
      image:
        "/images/nailspot/collection/Bridal Collection/Pearl Vows .PNG",
      art: ["bridal", "pearl"],
      layout: 2,
      tall: 1.4,
    },
    {
      title: "Soft French",
      cat: "Bridal Collection",
      image:
        "/images/nailspot/collection/Bridal Collection/Soft french.JPG",
      art: ["french", "bridal"],
      layout: 0,
      tall: 1.0,
    },
    {
      title: "Bridal Bloom",
      cat: "Bridal Collection",
      image:
        "/images/nailspot/collection/Bridal Collection/Bridal Bloom.JPG",
      art: ["bridal", "rose"],
      layout: 1,
      tall: 1.15,
    },
    {
      title: "Ivory Promise",
      cat: "Bridal Collection",
      image:
        "/images/nailspot/collection/Bridal Collection/Ivory Promise.JPG",
      art: ["bridal", "pearl"],
      layout: 2,
      tall: 1.05,
    },
    {
      title: "Pearl Grace",
      cat: "Bridal Collection",
      image:
        "/images/nailspot/collection/Bridal Collection/Pearl Grace.JPG",
      art: ["pearl", "french"],
      layout: 0,
      tall: 1.2,
    },
    {
      title: "Wedding Whisper",
      cat: "Bridal Collection",
      image:
        "/images/nailspot/collection/Bridal Collection/Wedding whisper.JPG",
      art: ["french", "pearl"],
      layout: 1,
      tall: 1.1,
    },
    {
      title: "Lace & Light",
      cat: "Bridal Collection",
      image:
        "/images/nailspot/collection/Bridal Collection/Lace & Light .JPG",
      art: ["bridal", "gold"],
      layout: 2,
      tall: 1.25,
    },
    {
      title: "Blush Bride",
      cat: "Bridal Collection",
      image:
        "/images/nailspot/collection/Bridal Collection/Blush bride.JPG",
      art: ["rose", "bridal"],
      layout: 0,
      tall: 1.05,
    },
    {
      title: "Diamond Veil",
      cat: "Bridal Collection",
      image:
        "/images/nailspot/collection/Bridal Collection/Diamond Veil.JPG",
      art: ["chrome", "pearl"],
      layout: 1,
      tall: 1.2,
    },
    {
      title: "Forever French",
      cat: "Bridal Collection",
      image:
        "/images/nailspot/collection/Bridal Collection/Forever french.JPG",
      art: ["french", "microfrench"],
      layout: 2,
      tall: 1.15,
    },

    // --- Other Collections ---
    {
      title: "Rose Milk",
      cat: "Pink & Nude Collection",
      image: "/images/nailspot/gallery-4.svg",
      art: ["rose", "nude"],
      layout: 0,
      tall: 0.85,
    },
    {
      title: "Liquid Mirror",
      cat: "Chrome & Gloss",
      image: "/images/nailspot/gallery-5.svg",
      art: ["chrome", "chrome"],
      layout: 2,
      tall: 1.15,
    },
    {
      title: "Ribbon Swirl",
      cat: "Creative Nail Art",
      image: "/images/nailspot/gallery-6.svg",
      art: ["swirl", "burgundy"],
      layout: 1,
      tall: 1.35,
    },
    {
      title: "Cherry Gloss",
      cat: "Chrome & Gloss",
      image: "/images/nailspot/gallery-10.svg",
      art: ["jelly", "gloss"],
      layout: 0,
      tall: 1.3,
    },
    {
      title: "Polka Rouge",
      cat: "Creative Nail Art",
      image: "/images/nailspot/gallery-11.svg",
      art: ["dots", "french"],
      layout: 2,
      tall: 0.9,
    },
    {
      title: "Petal Nude",
      cat: "Pink & Nude Collection",
      image: "/images/nailspot/gallery-12.svg",
      art: ["nude", "rose"],
      layout: 1,
      tall: 1.2,
    },
  ],

  testimonials: [],
};

export const SHADES: [string, string][] = [
  ["Pinku Rose", "#d4526e"],
  ["Burgundy Kiss", "#6e0f2b"],
  ["Blush Milk", "#eba9b4"],
  ["Nude Silk", "#c98d77"],
  ["Cherry Gloss", "#b30f2c"],
  ["Mauve Dusk", "#8e5468"],
];

export const LOOK: Record<string, [string, string]> = {
  nude: ["#e9c3b0", "#c8917c"],
  rose: ["#e597a7", "#bd5f73"],
  burgundy: ["#8d1f3c", "#3c0716"],
  bare: ["#f6dcd2", "#e3b4a6"],
  jelly: ["#e8647d", "#9c1b38"],
  gloss: ["#cf3555", "#760f28"],
  gold: ["#f6e2b3", "#a9772f"],
  chrome: ["#f7eef6", "#8d7b96"],
  pearl: ["#fffaf6", "#e5cfd6"],
  french: ["#f3cfc4", "#dca899"],
  microfrench: ["#f2d3c6", "#d9aa98"],
  bridal: ["#fbe9e4", "#e6bcb7"],
  swirl: ["#f4cdd2", "#dd929f"],
  dots: ["#f9e7dd", "#e7bfae"],
};

export const NAIL_PATH =
  "M50 3C74 14 92 52 92 108C92 156 87 188 79 197C62 207 38 207 21 197C13 188 8 156 8 108C8 52 26 14 50 3Z";
