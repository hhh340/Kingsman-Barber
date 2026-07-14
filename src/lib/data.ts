import { servicesImages, teamImages, productImages, testimonialAvatars, galleryImages } from "./images";

export type Service = {
  slug: string;
  name: string;
  price: number;
  duration: string;
  description: string;
  longDescription: string;
  image: (typeof servicesImages)[string];
};

export const services: Service[] = [
  {
    slug: "haircuts",
    name: "Signature Haircut",
    price: 45,
    duration: "45 min",
    description: "Precision scissor and clipper work, tailored to your face shape and lifestyle.",
    longDescription:
      "Our signature cut begins with a consultation to understand your hair type, face shape and how you wear your style day to day. Using a blend of scissor and clipper technique, your barber sculpts a cut that grows out as well as it walks out — finished with a wash, style and hot towel refresh.",
    image: servicesImages["haircuts"],
  },
  {
    slug: "skin-fades",
    name: "Skin Fade",
    price: 50,
    duration: "45 min",
    description: "Razor-sharp fades blended seamlessly from skin to crown.",
    longDescription:
      "The skin fade is a discipline of patience and precision. Our barbers build the fade in careful gradients — bald at the skin, blending flawlessly into length on top — using clippers, straight razor detailing and a steady hand honed over thousands of cuts.",
    image: servicesImages["skin-fades"],
  },
  {
    slug: "beard-trims",
    name: "Beard Sculpting",
    price: 35,
    duration: "30 min",
    description: "Detailed shaping and lineup with scissor, clipper and straight razor.",
    longDescription:
      "A well-kept beard is a statement. We shape, define and taper your beard to complement your bone structure, clean up the neckline and cheek line with a straight razor, and finish with beard oil to lock in the line of the cut.",
    image: servicesImages["beard-trims"],
  },
  {
    slug: "hot-towel-shave",
    name: "Hot Towel Shave",
    price: 55,
    duration: "45 min",
    description: "The traditional straight razor ritual — steamed towels, pre-shave oil and balm.",
    longDescription:
      "An old-world ritual, done right. Your face is prepped with a series of heated towels to soften the skin, followed by a warm lather and a two-pass straight razor shave. We finish with cold towel, aftershave balm and a facial massage.",
    image: servicesImages["hot-towel-shave"],
  },
  {
    slug: "kids-cuts",
    name: "Kids Cut",
    price: 30,
    duration: "30 min",
    description: "Patient, precise cuts for the next generation of gentlemen — ages 12 & under.",
    longDescription:
      "We keep it simple, quick and comfortable for our youngest clients. Every kids cut includes a consultation with a parent, a clean fade or trim, and a complimentary comb to take home.",
    image: servicesImages["kids-cuts"],
  },
  {
    slug: "senior-cuts",
    name: "Senior Cut",
    price: 35,
    duration: "30 min",
    description: "Classic, comfortable grooming for distinguished gentlemen 65 and over.",
    longDescription:
      "A relaxed, classic cut for clients who know what they like. We take extra time and care, offering a complimentary hot towel and neck massage with every senior appointment.",
    image: servicesImages["senior-cuts"],
  },
  {
    slug: "hair-styling",
    name: "Hair Styling",
    price: 25,
    duration: "20 min",
    description: "Wash, dry and styled finish — perfect before an event or interview.",
    longDescription:
      "Between cuts, our styling service refreshes your look with a wash, blow-dry and product finish tailored to the occasion — sleek and polished, or textured and undone.",
    image: servicesImages["hair-styling"],
  },
  {
    slug: "hair-wash",
    name: "Hair Wash & Scalp Treatment",
    price: 20,
    duration: "15 min",
    description: "A relaxing shampoo, conditioning treatment and scalp massage.",
    longDescription:
      "Sit back for a restorative scalp massage with warm water, premium shampoo and conditioning treatment — a favorite add-on before any cut or shave.",
    image: servicesImages["hair-wash"],
  },
  {
    slug: "luxury-grooming",
    name: "The Kingsman Luxury Package",
    price: 120,
    duration: "90 min",
    description: "The full experience: haircut, hot towel shave, wash and styling in one sitting.",
    longDescription:
      "Our flagship experience for clients who want it all in one visit — consultation, signature haircut, hot towel straight razor shave, scalp treatment and finishing style, paired with a complimentary espresso or whisky.",
    image: servicesImages["luxury-grooming"],
  },
];

export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  experience: string;
  image: (typeof teamImages)[number];
};

export const team: TeamMember[] = [
  {
    name: "Marcus Cole",
    role: "Founder & Master Barber",
    bio: "Trained in the Savile Row tradition, Marcus founded Kingsman to bring old-world craftsmanship to the modern gentleman.",
    experience: "18 years",
    image: teamImages[0],
  },
  {
    name: "Dario Reyes",
    role: "Fade Specialist",
    bio: "Dario's skin fades are the shop's most requested cut — razor-sharp gradients with zero shortcuts.",
    experience: "9 years",
    image: teamImages[1],
  },
  {
    name: "Theo Whitmore",
    role: "Beard Artisan",
    bio: "From full beards to precision lineups, Theo treats every jawline like a sculpture in progress.",
    experience: "11 years",
    image: teamImages[2],
  },
  {
    name: "Victor Hale",
    role: "Senior Master Barber",
    bio: "A traditionalist at heart, Victor's straight razor shave is a rite of passage for regulars and first-timers alike.",
    experience: "25 years",
    image: teamImages[3],
  },
];

export type Product = {
  slug: string;
  name: string;
  category: string;
  price: number;
  description: string;
  image: (typeof productImages)[string];
};

export const products: Product[] = [
  {
    slug: "pomade",
    name: "Kingsman Grease Pomade",
    category: "Styling",
    price: 24,
    description: "High-shine, strong-hold pomade for the classic slick-back and side part.",
    image: productImages["pomade"],
  },
  {
    slug: "wax",
    name: "Matte Styling Wax",
    category: "Styling",
    price: 22,
    description: "Low-shine, flexible hold for textured, natural-looking finishes.",
    image: productImages["wax"],
  },
  {
    slug: "clay",
    name: "Clay Pomade",
    category: "Styling",
    price: 24,
    description: "A dry, high-hold clay for maximum texture and a matte fibrous finish.",
    image: productImages["clay"],
  },
  {
    slug: "sea-salt-spray",
    name: "Sea Salt Texture Spray",
    category: "Styling",
    price: 20,
    description: "Beach-textured volume and grit without weighing hair down.",
    image: productImages["sea-salt-spray"],
  },
  {
    slug: "beard-oil",
    name: "Kingsman Beard Oil",
    category: "Beard Care",
    price: 26,
    description: "Sandalwood and cedar beard oil that softens, conditions and tames flyaways.",
    image: productImages["beard-oil"],
  },
  {
    slug: "shampoo",
    name: "Botanical Shampoo",
    category: "Hair Care",
    price: 22,
    description: "Sulfate-free daily shampoo formulated for scalp health and shine.",
    image: productImages["shampoo"],
  },
  {
    slug: "conditioner",
    name: "Daily Conditioner",
    category: "Hair Care",
    price: 22,
    description: "Lightweight conditioning treatment that softens without buildup.",
    image: productImages["conditioner"],
  },
  {
    slug: "gift-card",
    name: "Kingsman Gift Card",
    category: "Gifts",
    price: 50,
    description: "Give the gift of a great cut — redeemable for any service or product.",
    image: productImages["gift-card"],
  },
];

export type PricingTier = {
  name: string;
  price: number;
  description: string;
  features: string[];
  featured?: boolean;
};

export const pricingTiers: PricingTier[] = [
  {
    name: "The Essential",
    price: 45,
    description: "A precision haircut for the client who knows exactly what they want.",
    features: ["Signature haircut", "Hot towel refresh", "Styling finish"],
  },
  {
    name: "The Signature",
    price: 85,
    description: "Our most popular visit — cut, beard and shave in one sitting.",
    features: [
      "Signature haircut",
      "Beard sculpting",
      "Hot towel shave",
      "Scalp treatment",
      "Styling finish",
    ],
    featured: true,
  },
  {
    name: "The Kingsman",
    price: 120,
    description: "The full luxury grooming experience, without compromise.",
    features: [
      "Signature haircut",
      "Hot towel straight razor shave",
      "Beard sculpting",
      "Scalp treatment & massage",
      "Styling finish",
      "Complimentary espresso or whisky",
    ],
  },
];

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  rating: number;
  avatar: (typeof testimonialAvatars)[number];
};

export const testimonials: Testimonial[] = [
  {
    name: "James Whitfield",
    role: "Regular client, 3 years",
    quote:
      "Best fade I've had in this city, full stop. Marcus remembers exactly how I like it every single time.",
    rating: 5,
    avatar: testimonialAvatars[0],
  },
  {
    name: "Alicia Moreno",
    role: "Gift card purchaser",
    quote:
      "Bought my husband the Kingsman package for his birthday. He hasn't stopped talking about the hot towel shave.",
    rating: 5,
    avatar: testimonialAvatars[1],
  },
  {
    name: "Daniel Ruiz",
    role: "Regular client, 5 years",
    quote: "The only barbershop where I actually look forward to sitting in the chair for an hour.",
    rating: 5,
    avatar: testimonialAvatars[2],
  },
  {
    name: "Owen Bennett",
    role: "New client",
    quote:
      "Walked in as a walk-in, walked out a regular. The attention to detail on the beard lineup was next level.",
    rating: 5,
    avatar: testimonialAvatars[3],
  },
  {
    name: "Marcus Lee",
    role: "Regular client, 2 years",
    quote: "Consistently sharp, on time, and the shop itself is worth the visit alone.",
    rating: 5,
    avatar: testimonialAvatars[4],
  },
];

export type FaqItem = { question: string; answer: string };

export const faqs: FaqItem[] = [
  {
    question: "Do I need an appointment, or do you accept walk-ins?",
    answer:
      "We recommend booking ahead to guarantee your preferred barber and time, especially on weekends — but walk-ins are always welcome and accommodated as our schedule allows.",
  },
  {
    question: "What is your cancellation policy?",
    answer:
      "We ask for at least 24 hours' notice to cancel or reschedule. Late cancellations or no-shows may be subject to a fee applied to your next visit.",
  },
  {
    question: "Can I request a specific barber?",
    answer:
      "Absolutely. You can select your preferred barber when booking online, by phone, or in person. If you don't have a preference, we'll pair you with the best fit for your style.",
  },
  {
    question: "What grooming products do you use?",
    answer:
      "We exclusively use our in-house Kingsman product line alongside select premium partner brands — all available for purchase in-shop or on our Products page.",
  },
  {
    question: "Do you offer haircuts for kids and seniors?",
    answer:
      "Yes. Our Kids Cut is available for ages 12 and under, and our Senior Cut is offered for clients 65 and over, both at a reduced rate and relaxed pace.",
  },
  {
    question: "Do gift cards expire?",
    answer:
      "No. Kingsman gift cards never expire and can be redeemed for any service or retail product in-shop.",
  },
  {
    question: "Is there parking available near the shop?",
    answer:
      "Metered street parking is available on Hudson Street, and there is a public parking garage one block north on Bethune Street.",
  },
  {
    question: "How far in advance should I book for a special event?",
    answer:
      "For weddings, photoshoots or other events, we recommend booking your Kingsman Luxury Package at least one week in advance to ensure availability.",
  },
];

export const galleryCategories = ["All", "Fades", "Beards", "Classic Cuts", "Shaves"] as const;
export type GalleryCategory = (typeof galleryCategories)[number];

const galleryCategoryMap: Exclude<GalleryCategory, "All">[] = [
  "Fades",
  "Classic Cuts",
  "Classic Cuts",
  "Classic Cuts",
  "Classic Cuts",
  "Classic Cuts",
  "Shaves",
  "Classic Cuts",
  "Classic Cuts",
  "Beards",
  "Shaves",
  "Fades",
  "Classic Cuts",
  "Classic Cuts",
  "Beards",
  "Classic Cuts",
];

export const galleryItems = galleryImages.map((image, i) => ({
  image,
  category: galleryCategoryMap[i],
}));
