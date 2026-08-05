"use client";

/* eslint-disable @next/next/no-img-element */

import { useState } from "react";
import { portfolio, type GalleryItem } from "@/lib/portfolio";

type Filter = "all" | "photo" | "video";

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

export default function GalleryGrid() {
  const [filter, setFilter] = useState<Filter>("all");
  const [active, setActive] = useState<GalleryItem | null>(null);

  const items = portfolio.filter((i) => filter === "all" || i.type === filter);

  return (
    <div>
      {/* Filters */}
      <div className="mb-8 flex flex-wrap gap-2">
        {(
          [
            ["all", "All"],
            ["photo", "Photos"],
            ["video", "Videos"],
          ] as [Filter, string][]
        ).map(([key, label]) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
              filter === key
                ? "border-accent bg-accent text-black"
                : "border-line text-muted hover:border-foreground/40 hover:text-foreground"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => setActive(item)}
            className="group relative block aspect-square overflow-hidden rounded-xl border border-line bg-surface text-left"
          >
            {item.image ? (
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-elevated to-background">
                <span className="text-4xl">{item.type === "video" ? "🎬" : "🖼️"}</span>
              </div>
            )}

            {/* Video play badge */}
            {item.type === "video" && (
              <span className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-sm text-white backdrop-blur-sm">
                ▶
              </span>
            )}

            {/* Hover caption */}
            <span className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-black/80 to-transparent px-3 pb-2 pt-10 transition-transform duration-300 group-hover:translate-y-0">
              <span className="block text-sm font-medium">{item.title}</span>
              <span className="block text-xs text-white/70">{item.tag}</span>
            </span>
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {active && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setActive(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white hover:bg-white/10"
            aria-label="Close"
            onClick={() => setActive(null)}
          >
            ✕
          </button>

          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {active.type === "photo" && active.image ? (
              <img src={active.image} alt={active.title} className="w-full rounded-lg" />
            ) : (
              <VideoView item={active} />
            )}
            <p className="mt-3 text-center text-sm text-white/80">
              {active.title} <span className="text-white/50">— {active.tag}</span>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

function VideoView({ item }: { item: GalleryItem }) {
  if (!item.instagramUrl) {
    return (
      <div className="flex aspect-video flex-col items-center justify-center gap-3 rounded-lg border border-white/15 text-center text-white/70">
        <span className="text-5xl">🎬</span>
        <p>Video coming soon.</p>
        <p className="text-sm">
          Add an Instagram link for this item in <code className="text-white">lib/portfolio.ts</code>.
        </p>
      </div>
    );
  }

  const src = instagramEmbedSrc(item.instagramUrl);

  return (
    <div>
      {src ? (
        <div className="relative aspect-video overflow-hidden rounded-lg">
          <iframe
            src={src}
            className="absolute inset-0 h-full w-full"
            frameBorder="0"
            scrolling="no"
            allowTransparency
            allowFullScreen
          />
        </div>
      ) : (
        <p className="rounded-lg border border-white/15 p-4 text-sm text-white/70">
          Couldn&apos;t read that Instagram link.
        </p>
      )}
      <p className="mt-3 text-center text-sm">
        <a
          href={item.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent hover:underline"
        >
          Open in Instagram ↗
        </a>
      </p>
    </div>
  );
}