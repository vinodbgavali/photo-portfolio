// Your portfolio — this drives the Gallery page.
//
// Collections represent events/shoots (e.g., "Rahul & Rita Marriage").
// Each collection has a cover image and multiple items (photos/videos).
//
// Items:
//  - Photos: set `type: "photo"` and `image` to a path in /public (e.g. "/images/wedding-1.jpg")
//    or an external URL (e.g., Unsplash).
//  - Videos: set `type: "video"` and `instagramUrl` to an Instagram Reel/Post link.
//    The `image` field becomes the thumbnail shown in the viewer. If you leave it out,
//    a video placeholder is shown. Instagram links are embedded with a "View on Instagram" fallback.
//
// To add your real work: drop files into /public/images and edit this array — the
// Gallery page needs no other changes.

export type GalleryItem = {
  id: string;
  title: string; // e.g. "Bride prep", "First look", "Ceremony"
  type: "photo" | "video";
  image?: string; // /public path or external URL (photo, or video thumbnail)
  instagramUrl?: string; // for type === "video"
};

export type Collection = {
  id: string;
  name: string; // e.g. "Rahul & Rita Marriage"
  tag: string; // e.g. "Wedding", "Portrait", "Event"
  coverImage: string; // /public path or external URL for the collection card
  items: GalleryItem[];
};

export const collections: Collection[] = [
  {
    id: "rahul-rita",
    name: "Rahul & Rita Marriage",
    tag: "Wedding",
    coverImage: "/images/rahul-rita-cover.jpg",
    items: [
      { id: "rr-1", title: "Bride getting ready", type: "photo", image: "/images/rr-1.svg" },
      { id: "rr-2", title: "Groom preparation", type: "photo", image: "/images/rr-2.jpg" },
      { id: "rr-3", title: "First look", type: "photo", image: "/images/rr-3.jpg" },
      { id: "rr-4", title: "Ceremony", type: "photo", image: "/images/rr-4.jpg" },
      { id: "rr-5", title: "Couple portraits", type: "photo", image: "/images/rr-5.jpg" },
      {
        id: "rr-6",
        title: "Reception highlights",
        type: "video",
        image: "/images/rr-6.svg",
        instagramUrl: "https://www.instagram.com/reel/XXXXXXXXXXX/",
      },
    ],
  },
  {
    id: "priya-birthday",
    name: "Priya's 30th Birthday",
    tag: "Event",
    coverImage: "/images/priya-cover.jpg",
    items: [
      { id: "pb-1", title: "Venue decor", type: "photo", image: "/images/pb-1.jpg" },
      { id: "pb-2", title: "Cake cutting", type: "photo", image: "/images/pb-2.jpg" },
      { id: "pb-3", title: "Group photo", type: "photo", image: "/images/pb-3.svg" },
      {
        id: "pb-4",
        title: "Dance floor",
        type: "video",
        image: "/images/pb-4.jpg",
        instagramUrl: "https://www.instagram.com/reel/XXXXXXXXXXX/",
      },
    ],
  },
  {
    id: "arjun-neha-prewedding",
    name: "Arjun & Neha Pre-Wedding",
    tag: "Pre-Wedding",
    coverImage: "/images/arjun-neha-cover.jpg",
    items: [
      { id: "an-1", title: "Golden hour by the lake", type: "photo", image: "/images/an-1.svg" },
      { id: "an-2", title: "Candid moments", type: "photo", image: "/images/an-2.svg" },
      { id: "an-3", title: "Sunset silhouettes", type: "photo", image: "/images/an-3.svg" },
      {
        id: "an-4",
        title: "Fun video clip",
        type: "video",
        image: "/images/an-4.svg",
        instagramUrl: "https://www.instagram.com/reel/XXXXXXXXXXX/",
      },
    ],
  },
  {
    id: "corporate-brand-shoot",
    name: "TechCorp Brand Shoot",
    tag: "Corporate",
    coverImage: "/images/corporate-cover.jpg",
    items: [
      { id: "cs-1", title: "Office exterior", type: "photo", image: "/images/cs-1.jpg" },
      { id: "cs-2", title: "Team at work", type: "photo", image: "/images/cs-2.jpg" },
      { id: "cs-3", title: "Product close-ups", type: "photo", image: "/images/cs-3.jpg" },
      {
        id: "cs-4",
        title: "Brand film",
        type: "video",
        image: "/images/cs-4.svg",
        instagramUrl: "https://www.instagram.com/reel/XXXXXXXXXXX/",
      },
    ],
  },
  {
    id: "family-beach-session",
    name: "Sharma Family Beach Session",
    tag: "Family",
    coverImage: "/images/family-cover.jpg",
    items: [
      { id: "fs-1", title: "Running on the beach", type: "photo", image: "/images/fs-1.jpg" },
      { id: "fs-2", title: "Family portrait", type: "photo", image: "/images/fs-2.jpg" },
      { id: "fs-3", title: "Kids playing", type: "photo", image: "/images/fs-3.jpg" },
      { id: "fs-4", title: "Sunset walk", type: "photo", image: "/images/fs-4.jpg" },
    ],
  },
  {
    id: "drone-aerial",
    name: "Drone Aerial Showcase",
    tag: "Drone",
    coverImage: "/images/drone-cover.jpg",
    items: [
      { id: "dr-1", title: "Coastline at dawn", type: "photo", image: "/images/dr-1.jpg" },
      { id: "dr-2", title: "City skyline", type: "photo", image: "/images/dr-2.jpg" },
      {
        id: "dr-3",
        title: "Mountain valley",
        type: "video",
        image: "/images/dr-3.jpg",
        instagramUrl: "https://www.instagram.com/reel/XXXXXXXXXXX/",
      },
      { id: "dr-4", title: "River bend", type: "photo", image: "/images/dr-4.svg" },
    ],
  },
];

// Export flat portfolio for backward compatibility if needed
export const portfolio: GalleryItem[] = collections.flatMap((c) => c.items);