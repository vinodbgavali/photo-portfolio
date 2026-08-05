"use client";

import { useState } from "react";
import { projectTypes, budgets, contactSchema, type ContactInput } from "@/lib/validation";

type Status = "idle" | "submitting" | "success" | "error";

const emptyForm: ContactInput = {
  name: "",
  email: "",
  message: "",
  projectType: "Photography",
  location: "",
  preferredDate: "",
  budget: "Not sure yet",
};

const inputClass =
  "w-full rounded-lg border border-line bg-surface px-4 py-3 text-sm text-foreground placeholder:text-muted focus:border-accent focus:outline-none";

export default function ContactForm() {
  const [form, setForm] = useState<ContactInput>(emptyForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [honeypot, setHoneypot] = useState(""); // bots fill this hidden field; real users never do

  function set<K extends keyof ContactInput>(key: K, val: ContactInput[K]) {
    setForm((prev) => ({ ...prev, [key]: val }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");

    // Spam trap
    if (honeypot) {
      setStatus("error");
      return;
    }

    const parsed = contactSchema.safeParse(form);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        next[String(issue.path[0])] = issue.message;
      }
      setErrors(next);
      setStatus("idle");
      return;
    }

    setErrors({});
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      if (!res.ok) throw new Error("Request failed");
      setForm(emptyForm);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      {/* Honeypot — hidden from humans */}
      <input
        type="text"
        name="website"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" error={errors.name}>
          <input
            className={inputClass}
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
            placeholder="Jane Doe"
          />
        </Field>
        <Field label="Email" error={errors.email}>
          <input
            type="email"
            className={inputClass}
            value={form.email}
            onChange={(e) => set("email", e.target.value)}
            placeholder="jane@email.com"
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Project type" error={errors.projectType}>
          <select
            className={inputClass}
            value={form.projectType}
            onChange={(e) => set("projectType", e.target.value as ContactInput["projectType"])}
          >
            {projectTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Location / City (optional)">
          <input
            className={inputClass}
            value={form.location}
            onChange={(e) => set("location", e.target.value)}
            placeholder="Your city"
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Preferred date (optional)">
          <input
            type="date"
            className={inputClass}
            value={form.preferredDate}
            onChange={(e) => set("preferredDate", e.target.value)}
          />
        </Field>
        <Field label="Budget (optional)">
          <select
            className={inputClass}
            value={form.budget}
            onChange={(e) => set("budget", e.target.value as ContactInput["budget"])}
          >
            {budgets.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Tell us about your project" error={errors.message}>
        <textarea
          rows={5}
          className={`${inputClass} resize-none`}
          value={form.message}
          onChange={(e) => set("message", e.target.value)}
          placeholder="Dates, venue, what you're envisioning…"
        />
      </Field>

      {status === "success" && (
        <p className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
          Thanks! Your message is on its way — we&apos;ll get back to you within 48 hours.
        </p>
      )}
      {status === "error" && (
        <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          Something went wrong sending your message. Please email us directly at{" "}
          <a href="mailto:hello@example.com" className="underline">
            hello@example.com
          </a>{" "}
          or try again shortly.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-black transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
      >
        {status === "submitting" ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs uppercase tracking-wider text-muted">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-red-400">{error}</span>}
    </label>
  );
}