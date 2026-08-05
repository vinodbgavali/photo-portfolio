/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { site, services, testimonials } from "@/lib/site";
import { portfolio } from "@/lib/portfolio";

export default function Home() {
  const featured = portfolio.slice(0, 6);

  return (
    <div>
      {/* Hero */}
      <section className="relative mx-auto flex max-w-6xl flex-col items-center px-5 py-24 text-center sm:py-32">
        <p className="text-xs uppercase tracking-[0.35em] text-accent">Photographer · Videographer</p>
        <h1 className="mt-6 max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
          {site.tagline}
        </h1>
        <p className="mt-6 max-w-xl text-base text-muted sm:text-lg">{site.bio}</p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/gallery"
            className="rounded-full bg-foreground px-7 py-3 text-sm font-semibold text-background transition-opacity hover:opacity-90"
          >
            View the Gallery
          </Link>
          <Link
            href="/contact"
            className="rounded-full border border-line px-7 py-3 text-sm font-semibold text-foreground transition-colors hover:border-foreground/50"
          >
            Get in Touch
          </Link>
        </div>
      </section>

      {/* Featured work */}
      <section className="mx-auto max-w-6xl px-5 pb-20">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="text-2xl font-semibold sm:text-3xl">Featured work</h2>
          <Link href="/gallery" className="text-sm text-muted transition-colors hover:text-accent">
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
          {featured.map((item) => (
            <Link
              key={item.id}
              href="/gallery"
              className="group relative block aspect-square overflow-hidden rounded-xl border border-line"
            >
              {item.image ? (
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-surface text-4xl">
                  {item.type === "video" ? "🎬" : "🖼️"}
                </div>
              )}
              {item.type === "video" && (
                <span className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-xs text-white">
                  ▶
                </span>
              )}
              <span className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-black/80 to-transparent px-3 pb-2 pt-10 transition-transform duration-300 group-hover:translate-y-0">
                <span className="block text-sm font-medium">{item.title}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Services preview */}
      <section className="border-y border-line bg-surface/40 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <div className="mb-10 flex items-end justify-between">
            <h2 className="text-2xl font-semibold sm:text-3xl">What I offer</h2>
            <Link href="/services" className="text-sm text-muted transition-colors hover:text-accent">
              All services →
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <div key={s.title} className="rounded-xl border border-line bg-background p-6">
                <span className="text-2xl">{s.icon}</span>
                <h3 className="mt-3 font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted">{s.description}</p>
                <p className="mt-3 text-sm text-accent">from {s.fromPrice}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial preview + CTA */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="text-2xl font-semibold sm:text-3xl">Kind words</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.name} className="rounded-xl border border-line p-6">
              <blockquote className="text-sm leading-relaxed text-muted">“{t.quote}”</blockquote>
              <figcaption className="mt-4 text-sm font-medium">
                {t.name}
                <span className="block text-xs text-muted">{t.occasion}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-16 rounded-2xl border border-line bg-gradient-to-br from-surface to-background p-10 text-center">
          <h2 className="text-2xl font-semibold sm:text-3xl">Let&apos;s create something together</h2>
          <p className="mx-auto mt-3 max-w-md text-muted">
            Tell me about your project — I reply within 48 hours.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-block rounded-full bg-accent px-8 py-3 text-sm font-semibold text-black transition-opacity hover:opacity-90"
          >
            Start the Conversation
          </Link>
        </div>
      </section>
    </div>
  );
}