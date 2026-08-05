// Single place to customise your site's branding, contact info and business data.
// Edit the values below — everything else updates automatically.

export const site = {
  name: "Your Name",
  role: "Photographer & Videographer",
  tagline: "Timeless frames for life's most important moments.",
  bio: "Based in Your City, I'm a photographer and videographer with a passion for story-driven imagery. From weddings and portraits to corporate and event coverage, I blend candid emotion with cinematic craft.",
  email: "hello@example.com",
  phone: "+1 555 000 0000",
  location: "Your City, Country",
  instagram: "https://instagram.com/yourhandle",
  youtube: "", // optional
  // WhatsApp link (optional) — e.g. "https://wa.me/15550000000"
  whatsapp: "",
  nav: [
    { href: "/", label: "Home" },
    { href: "/gallery", label: "Gallery" },
    { href: "/services", label: "Services" },
    { href: "/pricing", label: "Pricing" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ],
} as const;

export type Service = {
  title: string;
  description: string;
  fromPrice: string;
  icon: string; // small emoji / glyph — swap for SVG icons later if you want
};

export const services: Service[] = [
  {
    title: "Wedding Photography",
    description: "Full-day candid and fine-art coverage for your big day.",
    fromPrice: "$1,500",
    icon: "💍",
  },
  {
    title: "Wedding Videography",
    description: "Cinematic highlight films and full ceremony coverage.",
    fromPrice: "$1,800",
    icon: "🎬",
  },
  {
    title: "Portrait & Family",
    description: "Studio or on-location portraits, maternity and family sessions.",
    fromPrice: "$350",
    icon: "📸",
  },
  {
    title: "Corporate & Brand",
    description: "Headshots, product shoots and brand films for your business.",
    fromPrice: "$500",
    icon: "🏢",
  },
  {
    title: "Events & Concerts",
    description: "Live event photography and multi-camera event films.",
    fromPrice: "$600",
    icon: "🎤",
  },
  {
    title: "Drone / Aerial",
    description: "Stunning aerial photography and 4K drone videography.",
    fromPrice: "$250",
    icon: "🪁",
  },
];

export type Package = {
  id: string;
  name: string;
  price: number;
  blurb: string;
  features: string[];
};

export const packages: Package[] = [
  {
    id: "essential",
    name: "Essential",
    price: 450,
    blurb: "A focused session for smaller moments.",
    features: [
      "2 hours coverage",
      "50 edited photos",
      "Online private gallery",
      "5-week delivery",
    ],
  },
  {
    id: "standard",
    name: "Standard",
    price: 850,
    blurb: "Our most-loved package for full sessions.",
    features: [
      "4 hours coverage",
      "150 edited photos",
      "1-minute highlight film",
      "Online private gallery",
      "4-week delivery",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    price: 1600,
    blurb: "All-day coverage and a cinematic film.",
    features: [
      "Full-day (8+ hours) coverage",
      "Complete edited gallery",
      "Cinematic highlight film",
      "Second shooter",
      "Same-month delivery",
    ],
  },
];

export type AddOn = {
  id: string;
  name: string;
  price: number;
};

export const addOns: AddOn[] = [
  { id: "drone", name: "Drone coverage", price: 200 },
  { id: "second", name: "Second photographer", price: 250 },
  { id: "sneak", name: "Same-day sneak peek", price: 75 },
  { id: "hour", name: "Extra hour", price: 120 },
];

export type Testimonial = {
  quote: string;
  name: string;
  occasion: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Absolutely stunning. They captured every emotion of our wedding — we cry every time we watch the film.",
    name: "Aisha & Rohan",
    occasion: "Wedding — Mumbai",
  },
  {
    quote:
      "Our product photos looked like magazine covers. Fast, professional and a pleasure to work with.",
    name: "Priya Shah",
    occasion: "Brand shoot",
  },
  {
    quote:
      "Honest, creative and so easy to be around. The portraits of our family are now our favourite things.",
    name: "Daniel & Marta",
    occasion: "Family session",
  },
];