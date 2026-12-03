
export interface DesignItem {
  id: number;
  kind: string;
  alt: string;
  src: string;
  category: string;
  title: string;
}

export interface StyleItem {
  tag: string;
  title: string;
  description: string;
}

export interface ExperienceItem {
  num: string;
  title: string;
  description: string;
}

export interface WhyChooseItem {
  title: string;
  description: string;
}

export interface StorySceneItem {
  id: number;
  sceneClass: string;
  kicker: string;
  titleBefore?: string;
  titleEm: string;
  titleAfter?: string;
  description: string;
  photo1: {
    src: string;
    alt: string;
  };
  photo2: {
    src: string;
    alt: string;
  };
  countText: string;
}

export interface MomentItem {
  src: string;
  alt: string;
}

export const SITE_CONFIG = {
  whatsapp: "919877331708",
  phone: "+91 98773 31708",
  instagram: "https://www.instagram.com/mehndi_booking_studio?cnvx=MWcwbWdlMHJ1d3I5Zw%3D%3D&utm_source=qr",
};

export const GALLERY_DESIGNS: DesignItem[] = [
  {
    id: 1,
    kind: "bridal",
    alt: "Detailed full-hand bridal mehndi design with intricate traditional henna patterns",
    src: "/images/mehndi/mehndi-1.webp",
    category: "01 · Bridal",
    title: "The Royal Bride"
  },
  {
    id: 2,
    kind: "arabic",
    alt: "Arabic mehndi design featuring flowing floral vines and elegant patterns",
    src: "/images/mehndi/mehndi-2.webp",
    category: "02 · Arabic",
    title: "Floral Flow"
  },
  {
    id: 3,
    kind: "minimal",
    alt: "Minimal mehndi design with delicate floral details on the hand",
    src: "/images/mehndi/mehndi-3.webp",
    category: "03 · Minimal",
    title: "Quiet Grace"
  },
  {
    id: 4,
    kind: "rajasthani",
    alt: "Traditional Rajasthani mehndi design with intricate heritage-inspired motifs",
    src: "/images/mehndi/mehndi-4.webp",
    category: "04 · Rajasthani",
    title: "Royal Heritage"
  },
  {
    id: 5,
    kind: "floral",
    alt: "Floral henna design with detailed flower and leafy patterns",
    src: "/images/mehndi/mehndi-5.webp",
    category: "05 · Floral",
    title: "Garden Whispers"
  },
  {
    id: 6,
    kind: "mandala",
    alt: "Intricate circular mandala mehndi pattern on the hand",
    src: "/images/mehndi/mehndi-6.webp",
    category: "06 · Mandala",
    title: "Circle of Beauty"
  },
  {
    id: 7,
    kind: "backhand",
    alt: "Decorative backhand mehndi design with detailed henna patterns",
    src: "/images/mehndi/mehndi-7.webp",
    category: "07 · Back hand",
    title: "Backhand Bloom"
  },
  {
    id: 8,
    kind: "bridal",
    alt: "Intricate bridal henna artwork with detailed traditional patterns",
    src: "/images/mehndi/mehndi-8.webp",
    category: "08 · Bridal",
    title: "The Heirloom"
  }
];

export const STYLE_CATEGORIES: StyleItem[] = [
  {
    tag: "01 / Tradition",
    title: "Bridal Mehndi",
    description: "Full hands, arms and feet with personalised details, stories and intricate motifs."
  },
  {
    tag: "02 / Flow",
    title: "Arabic Mehndi",
    description: "Bold floral trails, open spaces and graceful diagonal compositions."
  },
  {
    tag: "03 / Subtle",
    title: "Minimal Mehndi",
    description: "Fine lines, tiny blooms, rings, bracelets and elegant single motifs."
  },
  {
    tag: "04 / Heritage",
    title: "Rajasthani",
    description: "Traditional peacocks, elephants, doli scenes, jaali and heritage patterns."
  },
  {
    tag: "05 / Romance",
    title: "Floral & Vines",
    description: "Petals, leafy trails, roses and delicate botanical compositions."
  },
  {
    tag: "06 / Symmetry",
    title: "Mandala",
    description: "Detailed circular motifs and balanced geometric compositions."
  },
  {
    tag: "07 / Detail",
    title: "Back Hand",
    description: "Statement designs from fingertips to wrist with bracelets and central motifs."
  },
  {
    tag: "08 / Celebration",
    title: "Feet & Festive",
    description: "Payal-inspired anklets, feet patterns, festival and family-event designs."
  }
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    num: "01",
    title: "Bridal & Wedding",
    description: "Custom bridal concepts, engagement looks, wedding functions and family packages."
  },
  {
    num: "02",
    title: "Party & Events",
    description: "Guest mehndi, festive celebrations, birthdays, baby showers and group bookings."
  },
  {
    num: "03",
    title: "Custom Design",
    description: "Bring your inspiration and create a personal composition with the artist."
  }
];

export const STORY_SCENES: StorySceneItem[] = [
  {
    id: 0,
    sceneClass: "scene-wedding",
    kicker: "✳ A celebration of love",
    titleBefore: "Wedding ",
    titleEm: "memories.",
    description: "From the first line to the last blessing, your bridal story is drawn in fine detail — with traditional motifs, meaningful moments and the names of two hearts.",
    photo1: {
      src: "/images/mehndi/mehndi-1.webp",
      alt: "Detailed bridal mehndi covering both hands with traditional henna patterns",
    },
    photo2: {
      src: "/images/mehndi/mehndi-4.webp",
      alt: "Rajasthani-inspired mehndi artwork with intricate traditional motifs",
    },
    countText: "01 — 05",
  },
  {
    id: 1,
    sceneClass: "scene-haldi",
    kicker: "✳ The joy before forever",
    titleBefore: "Haldi & ",
    titleEm: "sangeet.",
    description: "Bright mornings, loud music and laughter. Playful designs that keep up with the dancing.",
    photo1: {
      src: "/images/mehndi/mehndi-1.webp",
      alt: "Traditional full-hand bridal mehndi with detailed henna patterns",
    },
    photo2: {
      src: "/images/mehndi/mehndi-2.webp",
      alt: "Arabic floral mehndi with flowing vines and decorative details",
    },
    countText: "02 — 05",
  },
  {
    id: 2,
    sceneClass: "scene-festivals",
    kicker: "✳ Colour, culture & celebration",
    titleEm: "Festivals.",
    description: "From family gatherings to festive evenings, little details of henna make every celebration feel special.",
    photo1: {
      src: "/images/mehndi/mehndi-3.webp",
      alt: "Delicate minimal floral mehndi design on the hand",
    },
    photo2: {
      src: "/images/mehndi/mehndi-4.webp",
      alt: "Traditional Rajasthani mehndi featuring heritage-inspired motifs",
    },
    countText: "03 — 05",
  },
  {
    id: 3,
    sceneClass: "scene-parties",
    kicker: "✳ A reason to gather",
    titleEm: "Parties.",
    description: "Beautiful patterns, happy hands and moments shared with friends — made for every kind of get-together.",
    photo1: {
      src: "/images/mehndi/mehndi-5.webp",
      alt: "Floral henna artwork with detailed flowers and leafy patterns",
    },
    photo2: {
      src: "/images/mehndi/mehndi-6.webp",
      alt: "Detailed circular mandala henna pattern on the hand",
    },
    countText: "04 — 05",
  },
  {
    id: 4,
    sceneClass: "scene-rituals",
    kicker: "✳ Rooted in tradition",
    titleBefore: "Ritual ",
    titleEm: "ceremonies.",
    description: "Honouring the rituals that bring families together, with thoughtful designs made for meaningful moments.",
    photo1: {
      src: "/images/mehndi/mehndi-7.webp",
      alt: "Decorative backhand mehndi design with intricate henna detailing",
    },
    photo2: {
      src: "/images/mehndi/mehndi-8.webp",
      alt: "Intricate bridal henna artwork with traditional decorative patterns",
    },
    countText: "05 — 05",
  },
];

export const MOMENTS_LANE_1: MomentItem[] = [
  { src: "/images/mehndi/mehndi-1.webp", alt: "Full-hand bridal mehndi with intricate traditional henna patterns" },
  { src: "/images/mehndi/mehndi-2.webp", alt: "Arabic floral mehndi design with flowing vine patterns" },
  { src: "/images/mehndi/mehndi-3.webp", alt: "Minimal hand mehndi design with delicate floral details" },
  { src: "/images/mehndi/mehndi-4.webp", alt: "Traditional Rajasthani mehndi with heritage-inspired motifs" },
  { src: "/images/mehndi/mehndi-5.webp", alt: "Floral henna artwork with flowers and leafy details" },
  { src: "/images/mehndi/mehndi-6.webp", alt: "Intricate circular mandala mehndi pattern on the hand" },
];

export const MOMENTS_LANE_2: MomentItem[] = [
  { src: "/images/mehndi/mehndi-7.webp", alt: "Decorative backhand mehndi pattern with detailed henna artwork" },
  { src: "/images/mehndi/mehndi-8.webp", alt: "Detailed bridal henna design with traditional patterns" },
  { src: "/images/mehndi/mehndi-2.webp", alt: "Close-up of a flowing floral Arabic mehndi design" },
  { src: "/images/mehndi/mehndi-5.webp", alt: "Detailed floral henna design with flower and leaf patterns" },
  { src: "/images/mehndi/mehndi-3.webp", alt: "Simple minimal floral mehndi design on the hand" },
  { src: "/images/mehndi/mehndi-4.webp", alt: "Rajasthani-style mehndi artwork with traditional motifs" },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    title: "Our services",
    description: "Bridal, guest, party, festival and ritual mehndi — at our shop, your wedding venue or your home, with fresh natural henna."
  },
  {
    title: "Our relations",
    description: "Our customers become family. We stay warm, honest and unhurried, long after the henna has faded."
  },
  {
    title: "Our dedication and love",
    description: "The same full attention for a small puja and a grand wedding. We love this art, and it shows in every line."
  },
  {
    title: "Your trust",
    description: "Every celebration is personal. We work to honour your trust with care, patience and beautiful detail."
  }
];
