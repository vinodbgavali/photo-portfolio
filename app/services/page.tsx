import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description: "Photography and videography services and pricing.",
};

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <header className="mb-10">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Services</h1>
        <p className="mt-3 max-w-xl text-muted">
          Every project is tailored — these are the starting points we work from.
        </p>
      </header>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => (
          <div key={s.title} className="flex flex-col rounded-2xl border border-line bg-surface p-7">
            <span className="text-3xl">{s.icon}</span>
            <h2 className="mt-4 text-lg font-semibold">{s.title}</h2>
            <p className="mt-2 flex-1 text-sm text-muted">{s.description}</p>
            <div className="mt-6 flex items-center justify-end">
              <Link
                href="/contact"
                className="text-sm font-medium text-foreground underline-offset-4 hover:underline"
              >
                Enquire →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}