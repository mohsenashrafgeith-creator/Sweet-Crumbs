import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Instagram, Mail, MapPin, MessageCircle } from "lucide-react";
import { brand } from "@/lib/site-data";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Sweet Crumbs" },
      {
        name: "description",
        content:
          "Get in touch with Sweet Crumbs for orders, custom cakes, and inquiries. WhatsApp, email or visit us.",
      },
      { property: "og:title", content: "Contact — Sweet Crumbs" },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="pt-32 pb-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.28em] text-gold">Contact</p>
          <h1 className="mt-3 font-display text-5xl leading-tight text-foreground sm:text-6xl">
            Let's <span className="italic text-gradient-gold">talk cake.</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Tell us about your celebration — we'll reply within a few hours.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-4">
            {[
              { icon: MessageCircle, label: "WhatsApp", value: brand.whatsapp, href: brand.whatsappUrl },
              { icon: Instagram, label: "Instagram", value: "@sweetcrumbs", href: brand.instagram },
              { icon: Mail, label: "Email", value: brand.email, href: `mailto:${brand.email}` },
              { icon: MapPin, label: "Visit", value: brand.address },
            ].map((c) => (
              <a
                key={c.label}
                href={c.href ?? "#"}
                target={c.href?.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="flex items-center gap-4 rounded-3xl border border-border/60 bg-card p-5 shadow-soft transition-transform hover:-translate-y-0.5"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gold/20 text-cocoa">
                  <c.icon className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs uppercase tracking-widest text-muted-foreground">
                    {c.label}
                  </span>
                  <span className="truncate font-display text-lg text-foreground">{c.value}</span>
                </span>
              </a>
            ))}

            <div className="overflow-hidden rounded-3xl border border-border/60 bg-cream shadow-soft">
              <div className="grid aspect-[4/3] place-items-center bg-[radial-gradient(circle_at_30%_40%,oklch(0.88_0.05_75),transparent_60%),radial-gradient(circle_at_70%_60%,oklch(0.90_0.08_82),transparent_60%)] text-center">
                <div>
                  <MapPin className="mx-auto h-6 w-6 text-cocoa" />
                  <p className="mt-2 font-display text-xl">Map placeholder</p>
                  <p className="mt-1 text-xs text-muted-foreground">Embed your Google Map here</p>
                </div>
              </div>
            </div>
          </div>

          <form
            onSubmit={(e) => { e.preventDefault(); setSent(true); }}
            className="rounded-3xl border border-border/60 bg-card p-8 shadow-soft"
          >
            <h2 className="font-display text-3xl">Send us a note</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              For custom orders, share your date, size, and any inspiration.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <Field label="Name" name="name" placeholder="Your full name" />
              <Field label="Email" name="email" type="email" placeholder="you@example.com" />
              <Field label="Phone" name="phone" placeholder="+971 …" />
              <Field label="Event date" name="date" type="date" />
            </div>
            <div className="mt-4">
              <label className="block text-xs uppercase tracking-widest text-muted-foreground">
                Tell us about your cake
              </label>
              <textarea
                required
                rows={5}
                placeholder="Flavor, size, guest count, design references…"
                className="mt-2 w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-gold"
              />
            </div>

            <button
              type="submit"
              className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground sm:w-auto"
            >
              {sent ? "Thanks — we'll be in touch!" : "Send inquiry"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

function Field({
  label, name, type = "text", placeholder,
}: { label: string; name: string; type?: string; placeholder?: string }) {
  return (
    <label className="block">
      <span className="block text-xs uppercase tracking-widest text-muted-foreground">{label}</span>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        className="mt-2 w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-gold"
      />
    </label>
  );
}
