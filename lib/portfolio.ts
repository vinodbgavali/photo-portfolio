// Your portfolio — this drives the Gallery page.
//
// Each item is either a photo or a video.
//  - Photos: set `type: "photo"` and `image` to a path in /public (e.g. "/images/wedding-1.jpg").
//  - Videos: set `type: "video"` and `instagramUrl` to an Instagram Reel/Post link.
//    The `image` field becomes the thumbnail shown on the tile. If you leave it out,
//    a video placeholder is shown. Instagram links are embedded with a "View on Instagram" fallback.
//
// To add your real work: drop files into /public/images and edit this array — the
// Gallery page needs no other changes.

export type GalleryItem = {
  id: string;
  title: string;
  tag: string; // shown as a small label, e.g. "Wedding"
  type: "photo" | "video";
  image?: string; // /public path (photo, or video thumbnail)
  instagramUrl?: string; // for type === "video"
};

export const portfolio: GalleryItem[] = [
  {
    id: "p1",
    title: "Golden hour portrait",
    tag: "Portrait",
    type: "photo",
    image: "/images/p1.svg",
  },
  {
    id: "p2",
    title: "City wedding, dusk",
    tag: "Wedding",
    type: "photo",
    image: "/images/p2.svg",
  },
  {
    id: "p3",
    title: "Product in motion",
    tag: "Brand",
    type: "photo",
    image: "/images/p3.svg",
  },
  {
    id: "p4",
    title: "Family by the sea",
    tag: "Family",
    type: "photo",
    image: "/images/p4.svg",
  },
  {
    id: "p5",
    title: "Live set, night",
    tag: "Events",
    type: "photo",
    image: "/images/p5.svg",
  },
  {
    id: "p6",
    title: "Aerial coastline",
    tag: "Drone",
    type: "photo",
    image: "/images/p6.svg",
  },
  {
    id: "v1",
    title: "Wedding highlight film",
    tag: "Wedding",
    type: "video",
    image: "/images/v1.svg",
    // instagramUrl: "https://www.instagram.com/reel/XXXXXXXXXXX/", // add your Reel link here
  },
  {
    id: "v2",
    title: "Brand film — behind the scenes",
    tag: "Brand",
    type: "video",
    image: "/images/v2.svg",
    // instagramUrl: "https://www.instagram.com/reel/XXXXXXXXXXX/",
  },
  {
    id: "v3",
    title: "Concert recap",
    tag: "Events",
    type: "video",
    image: "/images/v3.svg",
    // instagramUrl: "https://www.instagram.com/reel/XXXXXXXXXXX/",
  },
];