import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site, testimonials } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: site.bio,
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <div className="grid gap-12 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-line bg-elevated">
            <Image
              src="/images/about-hero.jpg"
              alt={site.name}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
              placeholder="blur"
              blurDataURL="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 800'%3E%3Crect fill='%231a1a1a' width='600' height='800'/%3E%3C/svg%3E"
            />
          </div>
        </div>

        <div className="lg:col-span-3">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">About me</h1>
          <p className="mt-3 text-xs uppercase tracking-[0.3em] text-accent">{site.role}</p>
          <div className="mt-6 space-y-4 text-muted">
            <p>{site.bio}</p>
            <p>
              I believe great photos and films come from being unobtrusive — the best frames are
              the ones people forget are being taken. Whether it&apos;s a wedding, a brand film or
              a family session, the goal is always the same: honest images that still feel right in
              ten years.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 text-sm">
            <div className="rounded-xl border border-line p-5">
              <p className="text-xs uppercase tracking-wider text-muted">Based in</p>
              <p className="mt-1 font-medium">{site.location}</p>
            </div>
            <div className="rounded-xl border border-line p-5">
              <p className="text-xs uppercase tracking-wider text-muted">Email</p>
              <a href={`mailto:${site.email}`} className="mt-1 block font-medium hover:text-accent">
                {site.email}
              </a>
            </div>
            <div className="rounded-xl border border-line p-5">
              <p className="text-xs uppercase tracking-wider text-muted">Phone / WhatsApp</p>
              <p className="mt-1 font-medium">{site.phone}</p>
            </div>
            <div className="rounded-xl border border-line p-5">
              <p className="text-xs uppercase tracking-wider text-muted">Instagram</p>
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 block font-medium hover:text-accent"
              >
                @yourhandle →
              </a>
            </div>
          </div>
        </div>
      </div>

      <section className="mt-20">
        <h2 className="text-2xl font-semibold sm:text-3xl">What clients say</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.name} className="rounded-xl border border-line bg-surface p-6">
              <blockquote className="text-sm leading-relaxed text-muted">“{t.quote}”</blockquote>
              <figcaption className="mt-4 text-sm font-medium">
                {t.name}
                <span className="block text-xs text-muted">{t.occasion}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link
            href="/contact"
            className="inline-block rounded-full bg-accent px-8 py-3 text-sm font-semibold text-black transition-opacity hover:opacity-90"
          >
            Work with me
          </Link>
        </div>
      </section>
    </div>
  );
}