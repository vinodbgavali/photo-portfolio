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

// Using Unsplash source URLs for realistic demo images
// Replace these with your actual photos (drop into /public/images and use paths like "/images/my-photo.jpg")
const unsplash = (id: string, w = 1200, h = 800) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&auto=format&q=80`;

export const collections: Collection[] = [
  {
    id: "rahul-rita",
    name: "Rahul & Rita Marriage",
    tag: "Wedding",
    coverImage: unsplash("1519741497674-611481863552", 800, 450),
    items: [
      { id: "rr-1", title: "Bride getting ready", type: "photo", image: unsplash("1537635413306-6d0a6d3e83a1", 1200, 800) },
      { id: "rr-2", title: "Groom preparation", type: "photo", image: unsplash("1606800052052-a08af7148866", 1200, 800) },
      { id: "rr-3", title: "First look", type: "photo", image: unsplash("1511285560929-80b456fea0bc", 1200, 800) },
      { id: "rr-4", title: "Ceremony", type: "photo", image: unsplash("1519225421980-715cb0215aed", 1200, 800) },
      { id: "rr-5", title: "Couple portraits", type: "photo", image: unsplash("1529626455594-4ff0802cfb7e", 1200, 800) },
      {
        id: "rr-6",
        title: "Reception highlights",
        type: "video",
        image: unsplash("1490002344393-296665015584", 1200, 800),
        instagramUrl: "https://www.instagram.com/reel/XXXXXXXXXXX/",
      },
    ],
  },
  {
    id: "priya-birthday",
    name: "Priya's 30th Birthday",
    tag: "Event",
    coverImage: unsplash("1530103862676-de8c9debad1d", 800, 450),
    items: [
      { id: "pb-1", title: "Venue decor", type: "photo", image: unsplash("1513151233558-d860c5398176", 1200, 800) },
      { id: "pb-2", title: "Cake cutting", type: "photo", image: unsplash("1578985545062-69928b1d9587", 1200, 800) },
      { id: "pb-3", title: "Group photo", type: "photo", image: unsplash("1529156069898-ff595974494e", 1200, 800) },
      {
        id: "pb-4",
        title: "Dance floor",
        type: "video",
        image: unsplash("1540575467063-178a50c2df87", 1200, 800),
        instagramUrl: "https://www.instagram.com/reel/XXXXXXXXXXX/",
      },
    ],
  },
  {
    id: "arjun-neha-prewedding",
    name: "Arjun & Neha Pre-Wedding",
    tag: "Pre-Wedding",
    coverImage: unsplash("1519741497674-611481863552", 800, 450),
    items: [
      { id: "an-1", title: "Golden hour by the lake", type: "photo", image: unsplash("1469371670807-01784612c7b1", 1200, 800) },
      { id: "an-2", title: "Candid moments", type: "photo", image: unsplash("1491431194427-3464d4426576", 1200, 800) },
      { id: "an-3", title: "Sunset silhouettes", type: "photo", image: unsplash("1506905925346-21b24d7995b5", 1200, 800) },
      {
        id: "an-4",
        title: "Fun video clip",
        type: "video",
        image: unsplash("1511795409834-efee07746e7f", 1200, 800),
        instagramUrl: "https://www.instagram.com/reel/XXXXXXXXXXX/",
      },
    ],
  },
  {
    id: "corporate-brand-shoot",
    name: "TechCorp Brand Shoot",
    tag: "Corporate",
    coverImage: unsplash("1522071820081-009f0129c71c", 800, 450),
    items: [
      { id: "cs-1", title: "Office exterior", type: "photo", image: unsplash("1497366216548-37526070297c", 1200, 800) },
      { id: "cs-2", title: "Team at work", type: "photo", image: unsplash("1521791136064-7986c2920216", 1200, 800) },
      { id: "cs-3", title: "Product close-ups", type: "photo", image: unsplash("1581091226825-a6a2a5aee158", 1200, 800) },
      {
        id: "cs-4",
        title: "Brand film",
        type: "video",
        image: unsplash("1551434678e07-8a0f13d67c06", 1200, 800),
        instagramUrl: "https://www.instagram.com/reel/XXXXXXXXXXX/",
      },
    ],
  },
  {
    id: "family-beach-session",
    name: "Sharma Family Beach Session",
    tag: "Family",
    coverImage: unsplash("1502082553048-f009c37129b9", 800, 450),
    items: [
      { id: "fs-1", title: "Running on the beach", type: "photo", image: unsplash("1488190211105-8b0e65b80b4e", 1200, 800) },
      { id: "fs-2", title: "Family portrait", type: "photo", image: unsplash("1502877338535-766e1452684a", 1200, 800) },
      { id: "fs-3", title: "Kids playing", type: "photo", image: unsplash("1503454537195-1dcabb73ffb9", 1200, 800) },
      { id: "fs-4", title: "Sunset walk", type: "photo", image: unsplash("1507525428034-b723cf961d3e", 1200, 800) },
    ],
  },
  {
    id: "drone-aerial",
    name: "Drone Aerial Showcase",
    tag: "Drone",
    coverImage: unsplash("1472214103451-9374bd1c798e", 800, 450),
    items: [
      { id: "dr-1", title: "Coastline at dawn", type: "photo", image: unsplash("1470071459604-3b5ec3a7fe05", 1200, 800) },
      { id: "dr-2", title: "City skyline", type: "photo", image: unsplash("1449824913935-59a10b8d2000", 1200, 800) },
      {
        id: "dr-3",
        title: "Mountain valley",
        type: "video",
        image: unsplash("1433086966358-54859d0ed716", 1200, 800),
        instagramUrl: "https://www.instagram.com/reel/XXXXXXXXXXX/",
      },
      { id: "dr-4", title: "River bend", type: "photo", image: unsplash("1464822759844-d150ba31a4a9", 1200, 800) },
    ],
  },
];

// Export flat portfolio for backward compatibility if needed
export const portfolio: GalleryItem[] = collections.flatMap((c) => c.items);