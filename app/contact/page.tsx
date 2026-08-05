import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { site, packages } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch to book your shoot.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ package?: string }>;
}) {
  const { package: pkgId } = await searchParams;
  const chosen = packages.find((p) => p.id === pkgId);

  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <header className="mb-12 max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Let&apos;s talk</h1>
        <p className="mt-3 text-muted">
          Fill in the form and I&apos;ll get back to you within 48 hours. Prefer to reach out
          directly? Use the details on the right.
        </p>
      </header>

      {chosen && (
        <div className="mb-8 rounded-xl border border-accent/40 bg-accent/10 px-5 py-4 text-sm">
          You&apos;re enquiring about the{" "}
          <strong className="text-accent">{chosen.name} package</strong> — base{" "}
          <strong className="text-accent">${chosen.price}</strong>. (Adjust or ignore below.)
        </div>
      )}

      <div className="grid gap-12 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <div className="rounded-2xl border border-line bg-surface/50 p-6 sm:p-8">
            <ContactForm />
          </div>
        </div>

        <aside className="space-y-5 lg:col-span-2">
          <div className="rounded-2xl border border-line bg-surface p-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">Email</h2>
            <a
              href={`mailto:${site.email}`}
              className="mt-2 block break-all text-lg font-medium hover:text-accent"
            >
              {site.email}
            </a>
          </div>
          <div className="rounded-2xl border border-line bg-surface p-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">Phone</h2>
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="mt-2 block text-lg font-medium hover:text-accent">
              {site.phone}
            </a>
          </div>
          <div className="rounded-2xl border border-line bg-surface p-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">Location</h2>
            <p className="mt-2 text-lg font-medium">{site.location}</p>
            <p className="mt-1 text-sm text-muted">Available for travel worldwide.</p>
          </div>
          <div className="rounded-2xl border border-line bg-surface p-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">Follow</h2>
            <div className="mt-3 flex flex-col gap-2 text-sm">
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground/80 transition-colors hover:text-accent"
              >
                Instagram →
              </a>
              {site.whatsapp && (
                <a
                  href={site.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground/80 transition-colors hover:text-accent"
                >
                  WhatsApp →
                </a>
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}