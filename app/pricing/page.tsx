import type { Metadata } from "next";
import PricingCalculator from "@/components/PricingCalculator";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Estimate your shoot with our pricing calculator.",
};

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <header className="mb-12 max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Pricing</h1>
        <p className="mt-3 text-muted">
          Pick a package, add the extras you need, and get a live estimate. Final quotes
          are confirmed after we hear about your project.
        </p>
      </header>

      <PricingCalculator />
    </div>
  );
}