import Link from "next/link";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface/50">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-sm font-semibold tracking-[0.2em] uppercase">{site.name}</p>
          <p className="mt-2 text-sm text-muted">
            {site.role}. {site.tagline}
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-wider text-muted">Menu</p>
          <ul className="mt-3 space-y-2 text-sm">
            {site.nav
              .filter((n) => n.href !== "/")
              .map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="text-foreground/80 transition-colors hover:text-foreground">
                    {n.label}
                  </Link>
                </li>
              ))}
          </ul>
        </div>

        <div>
          <p className="text-xs uppercase tracking-wider text-muted">Contact</p>
          <ul className="mt-3 space-y-2 text-sm text-foreground/80">
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-foreground">
                {site.email}
              </a>
            </li>
            <li>
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-foreground">
                {site.phone}
              </a>
            </li>
            <li>{site.location}</li>
          </ul>
        </div>

        <div>
          <p className="text-xs uppercase tracking-wider text-muted">Follow</p>
          <div className="mt-3 flex flex-wrap gap-3 text-sm">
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
            {site.youtube && (
              <a
                href={site.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground/80 transition-colors hover:text-accent"
              >
                YouTube →
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-line px-5 py-5 text-center text-xs text-muted">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </div>
    </footer>
  );
}