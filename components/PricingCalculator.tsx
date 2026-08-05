"use client";

import { useState } from "react";
import Link from "next/link";
import { packages, addOns, site } from "@/lib/site";

export default function PricingCalculator() {
  const [pkgId, setPkgId] = useState(packages[0].id);
  const [selected, setSelected] = useState<string[]>([]);

  const pkg = packages.find((p) => p.id === pkgId)!;
  const addOnTotal = addOns
    .filter((a) => selected.includes(a.id))
    .reduce((sum, a) => sum + a.price, 0);
  const total = pkg.price + addOnTotal;

  function toggleAddOn(id: string) {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      {/* Left: choose package + add-ons */}
      <div className="space-y-8">
        <div>
          <p className="mb-3 text-xs uppercase tracking-wider text-muted">1 · Choose a package</p>
          <div className="space-y-3">
            {packages.map((p) => {
              const active = p.id === pkgId;
              return (
                <button
                  key={p.id}
                  onClick={() => setPkgId(p.id)}
                  className={`w-full rounded-xl border p-5 text-left transition-colors ${
                    active
                      ? "border-accent bg-surface"
                      : "border-line hover:border-foreground/40"
                  }`}
                >
                  <div className="flex items-baseline justify-between">
                    <span className="text-base font-semibold">{p.name}</span>
                    <span className={`text-lg font-semibold ${active ? "text-accent" : "text-foreground"}`}>
                      ${p.price}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-muted">{p.blurb}</p>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <p className="mb-3 text-xs uppercase tracking-wider text-muted">2 · Add-ons</p>
          <div className="space-y-2">
            {addOns.map((a) => (
              <label
                key={a.id}
                className="flex cursor-pointer items-center justify-between rounded-lg border border-line px-4 py-3 text-sm hover:border-foreground/40"
              >
                <span className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={selected.includes(a.id)}
                    onChange={() => toggleAddOn(a.id)}
                    className="h-4 w-4 accent-amber-500"
                  />
                  {a.name}
                </span>
                <span className="text-muted">+${a.price}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Right: sticky summary */}
      <div className="lg:sticky lg:top-24 lg:self-start">
        <div className="rounded-2xl border border-line bg-surface p-7">
          <p className="text-xs uppercase tracking-wider text-muted">Your estimate</p>

          <div className="mt-4 space-y-2 border-b border-line pb-4 text-sm">
            <Row label={`${pkg.name} package`} value={`$${pkg.price}`} />
            {addOns
              .filter((a) => selected.includes(a.id))
              .map((a) => (
                <Row key={a.id} label={a.name} value={`+$${a.price}`} />
              ))}
          </div>

          <div className="mt-4 flex items-baseline justify-between">
            <span className="text-sm text-muted">Estimated total</span>
            <span className="text-3xl font-bold text-accent">${total}</span>
          </div>

          <p className="mt-2 text-xs text-muted">
            A rough guide — final quotes depend on details. We&apos;ll confirm everything before you book.
          </p>

          <Link
            href={`/contact?package=${pkg.id}`}
            className="mt-6 block rounded-full bg-accent px-6 py-3 text-center text-sm font-semibold text-black transition-opacity hover:opacity-90"
          >
            Request this package →
          </Link>
          <p className="mt-3 text-center text-xs text-muted">
            or email us at{" "}
            <a href={`mailto:${site.email}`} className="text-foreground underline">
              {site.email}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <span className="text-muted">{label}</span>
      <span>{value}</span>
    </div>
  );
}