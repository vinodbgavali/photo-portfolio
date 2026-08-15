import type { Metadata } from "next";
import GalleryGrid from "@/components/GalleryGrid";
import { collections } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "Gallery",
  description: "A selection of photography and videography work.",
};

export default async function GalleryPage({
  searchParams,
}: {
  searchParams: Promise<{ collection?: string }>;
}) {
  const { collection: collectionId } = await searchParams;
  const initialCollection = collectionId ? collections.find((c) => c.id === collectionId) : null;

  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <header className="mb-10">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Gallery</h1>
        <p className="mt-3 max-w-xl text-muted">
          A selection of recent work. Click any piece to view it — videos open right here.
        </p>
      </header>
      <GalleryGrid initialCollection={initialCollection} />
    </div>
  );
}