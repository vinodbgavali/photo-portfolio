"use client";

/* eslint-disable @next/next/no-img-element */

import { useState } from "react";
import Image from "next/image";
import { collections, type Collection, type GalleryItem } from "@/lib/portfolio";

// Turns an instagram.com/reel/xxx/ or instagram.com/p/xxx/ link into an embeddable URL
function instagramEmbedSrc(url: string): string | null {
  try {
    const u = new URL(url);
    if (!u.hostname.includes("instagram")) return null;
    const segs = u.pathname.split("/").filter(Boolean);
    if (segs.length < 2) return null;
    const [kind, shortcode] = segs;
    const type = kind === "reel" ? "reel" : kind === "p" || kind === "tv" ? "p" : null;
    if (!type) return null;
    return `https://www.instagram.com/${type}/${shortcode}/embed`;
  } catch {
    return null;
  }
}

interface GalleryGridProps {
  initialCollection?: Collection | null;
}

export default function GalleryGrid({ initialCollection = null }: GalleryGridProps) {
  const [activeCollection, setActiveCollection] = useState<Collection | null>(initialCollection);
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const activeItem = activeCollection?.items[activeIndex] ?? null;

  // Derive unique tags from the collections
  const tags = Array.from(new Set(collections.map((c) => c.tag))).sort();

  // Filter collections by the active tag (show all when no tag selected)
  const filteredCollections = activeTag
    ? collections.filter((c) => c.tag === activeTag)
    : collections;

  function openCollection(collection: Collection, index = 0) {
    setActiveCollection(collection);
    setActiveIndex(index);
  }

  function closeViewer() {
    setActiveCollection(null);
    setActiveIndex(0);
  }

  function nextItem() {
    if (!activeCollection) return;
    setActiveIndex((i) => (i + 1) % activeCollection.items.length);
  }

  function prevItem() {
    if (!activeCollection) return;
    setActiveIndex((i) => (i - 1 + activeCollection.items.length) % activeCollection.items.length);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (!activeCollection) return;
    if (e.key === "Escape") closeViewer();
    if (e.key === "ArrowRight") nextItem();
    if (e.key === "ArrowLeft") prevItem();
  }

  return (
    <div onKeyDown={handleKeyDown}>
      {/* Filter chips */}
      <div className="mb-8 flex flex-wrap gap-2">
        <button
          onClick={() => setActiveTag(null)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
            activeTag === null
              ? "bg-foreground text-background"
              : "bg-surface border border-line text-muted hover:border-foreground/50"
          }`}
        >
          All
        </button>
        {tags.map((tag) => (
          <button
            key={tag}
            onClick={() => setActiveTag(tag)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              activeTag === tag
                ? "bg-foreground text-background"
                : "bg-surface border border-line text-muted hover:border-foreground/50"
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Collections Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredCollections.map((collection) => (
          <button
            key={collection.id}
            onClick={() => openCollection(collection)}
            className="group relative block overflow-hidden rounded-xl border border-line bg-surface"
          >
            {/* Cover Image */}
            <div className="aspect-video relative overflow-hidden">
              <Image
                src={collection.coverImage}
                alt={collection.name}
                fill
                loading="lazy"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                placeholder="blur"
                blurDataURL="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 450'%3E%3Crect fill='%231a1a1a' width='800' height='450'/%3E%3C/svg%3E"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              {/* Tag */}
              <span className="absolute left-3 top-3 px-2.5 py-1 rounded-full bg-black/60 text-xs font-medium text-white backdrop-blur-sm">
                {collection.tag}
              </span>
              {/* Item count badge */}
              <span className="absolute right-3 top-3 px-2.5 py-1 rounded-full bg-black/60 text-xs font-medium text-white backdrop-blur-sm">
                {collection.items.length} items
              </span>
            </div>

            {/* Info */}
            <div className="p-4">
              <h3 className="font-semibold text-lg group-hover:text-accent transition-colors">{collection.name}</h3>
              <p className="mt-1 text-sm text-muted">
                {collection.items.filter((i) => i.type === "photo").length} photos
                {collection.items.some((i) => i.type === "video") && (
                  <>
                    {" • "}
                    {collection.items.filter((i) => i.type === "video").length} videos
                  </>
                )}
              </p>
              <p className="mt-2 text-xs text-muted">Click to view gallery →</p>
            </div>
          </button>
        ))}
      </div>

      {/* Full-screen Viewer */}
      {activeCollection && activeItem && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/95 p-4"
          onClick={closeViewer}
          role="dialog"
          aria-modal="true"
          onKeyDown={handleKeyDown}
        >
          {/* Close button - top center */}
          <button
            className="absolute top-5 left-1/2 -translate-x-1/2 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white hover:bg-white/10 transition-colors z-10"
            aria-label="Close gallery"
            onClick={closeViewer}
          >
            ✕
          </button>

          {/* Collection title & progress */}
          <div className="absolute top-5 left-5 right-5 flex items-center justify-between text-white z-10">
            <div>
              <p className="text-xs text-white/60 uppercase tracking-wider">{activeCollection.tag}</p>
              <p className="font-semibold text-lg">{activeCollection.name}</p>
            </div>
            <span className="text-sm text-white/50">{activeIndex + 1} / {activeCollection.items.length}</span>
          </div>

          {/* Navigation arrows */}
          {activeCollection.items.length > 1 && (
            <>
              <button
                className="absolute left-5 top-1/2 -translate-y-1/2 flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white hover:bg-white/10 transition-colors z-10"
                aria-label="Previous"
                onClick={(e) => { e.stopPropagation(); prevItem(); }}
              >
                ‹
              </button>
              <button
                className="absolute right-5 top-1/2 -translate-y-1/2 flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white hover:bg-white/10 transition-colors z-10"
                aria-label="Next"
                onClick={(e) => { e.stopPropagation(); nextItem(); }}
              >
                ›
              </button>
            </>
          )}

          {/* Main content area */}
          <div
            className="relative flex-1 w-full max-w-5xl max-h-[85vh] flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {activeItem.type === "photo" && activeItem.image ? (
              <Image
                src={activeItem.image}
                alt={activeItem.title}
                width={1200}
                height={800}
                className="max-h-[85vh] max-w-full object-contain rounded-lg"
                placeholder="blur"
                blurDataURL="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 800'%3E%3Crect fill='%231a1a1a' width='1200' height='800'/%3E%3C/svg%3E"
              />
            ) : (
              <VideoView item={activeItem} />
            )}
          </div>

          {/* Item title & description */}
          <div className="absolute bottom-5 left-5 right-5 text-center text-white z-10">
            <p className="font-medium text-lg">{activeItem.title}</p>
            <p className="text-sm text-white/60">
              {activeItem.type === "video" ? "Video" : "Photo"} {activeIndex + 1} of {activeCollection.items.length}
            </p>
          </div>

          {/* Thumbnail strip for quick navigation */}
          {activeCollection.items.length > 1 && (
            <div
              className="absolute bottom-20 left-1/2 -translate-x-1/2 flex gap-2 p-2 rounded-lg bg-black/50 backdrop-blur-sm"
              onClick={(e) => e.stopPropagation()}
            >
              {activeCollection.items.map((item, idx) => (
                <button
                  key={item.id}
                  onClick={(e) => { e.stopPropagation(); setActiveIndex(idx); }}
                  className={`relative h-16 w-16 sm:h-20 sm:w-20 flex-shrink-0 rounded-lg overflow-hidden border-2 transition-all ${
                    idx === activeIndex
                      ? "border-accent scale-105"
                      : "border-white/20 hover:border-white/40"
                  }`}
                  aria-label={`Go to ${item.title}`}
                  aria-current={idx === activeIndex ? "true" : "false"}
                >
                  <Image
                    src={item.image || "/images/placeholder.svg"}
                    alt={item.title}
                    fill
                    className="h-full w-full object-cover"
                    placeholder="blur"
                    blurDataURL="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 80 80'%3E%3Crect fill='%231a1a1a' width='80' height='80'/%3E%3C/svg%3E"
                    sizes="80px"
                  />
                  {item.type === "video" && (
                    <span className="absolute inset-0 flex items-center justify-center bg-black/50 text-2xl">▶</span>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function VideoView({ item }: { item: GalleryItem }) {
  if (!item.instagramUrl) {
    return (
      <div className="flex aspect-video flex-col items-center justify-center gap-3 rounded-lg border border-white/15 text-center text-white/70 max-w-2xl">
        <span className="text-5xl">🎬</span>
        <p>Video coming soon.</p>
        <p className="text-sm">
          Add an Instagram link for this item in <code className="text-white">lib/portfolio.ts</code>.
        </p>
      </div>
    );
  }

  const src = instagramEmbedSrc(item.instagramUrl);
  const isReel = item.instagramUrl.includes("/reel/");
  // Reels are vertical (9:16), posts can vary. Default to 9:16 for reels, 16:9 for others.
  const aspectClass = isReel ? "aspect-[9/16]" : "aspect-video";
  const maxWidthClass = isReel ? "max-w-[90vw] max-h-[85vh]" : "max-w-3xl";

  // Use a ref to lazily load the iframe only when the video becomes active
  // We'll use a simple state to track if this video is currently visible
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className="w-full" style={{ maxWidth: isReel ? "90vw" : "600px" }}>
      {src ? (
        <div className={`relative ${aspectClass} overflow-hidden rounded-lg bg-black`}>
          {!isLoaded && (
            <div className="absolute inset-0 flex items-center justify-center bg-black">
              <div className="flex flex-col items-center gap-3 text-white/70">
                <div className="h-10 w-10 animate-spin rounded-full border-3 border-white/20 border-t-white" />
                <p className="text-sm">Loading Reel…</p>
              </div>
            </div>
          )}
          <iframe
            src={isLoaded ? src : ""}
            className={`absolute inset-0 h-full w-full transition-opacity duration-300 ${
              isLoaded ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
            frameBorder="0"
            scrolling="no"
            allowTransparency
            allow="encrypted-media; autoplay; clipboard-write"
            allowFullScreen
            onLoad={() => setIsLoaded(true)}
            title={item.title}
            loading="lazy"
          />
        </div>
      ) : (
        <p className="rounded-lg border border-white/15 p-4 text-sm text-white/70 text-center">
          Couldn&apos;t read that Instagram link.
        </p>
      )}
      <p className="mt-3 text-center text-sm">
        <a
          href={item.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent hover:underline flex items-center justify-center gap-1"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
          </svg>
          Open in Instagram
        </a>
      </p>
    </div>
  );
}