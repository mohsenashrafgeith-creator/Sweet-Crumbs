import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Cake, HandHeart, Palette, Sparkles, Star, Truck, Instagram } from "lucide-react";
import heroCake from "@/assets/hero-cake.jpg";
import story from "@/assets/story.jpg";
import { bestSellers, categories, faqs, testimonials, brand } from "@/lib/site-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sweet Crumbs — Handcrafted Luxury Cakes & Desserts" },
      {
        name: "description",
        content:
          "Freshly baked cakes and desserts for birthdays, weddings and every special celebration. Handcrafted with love in Dubai.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <BestSellers />
      <WhyUs />
      <Story />
      <GalleryStrip />
      <Testimonials />
      <FAQ />
      <InstagramSection />
      <ContactCTA />
    </>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-hero-gradient pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-40 h-72 w-72 rounded-full bg-gold/20 blur-3xl"
      />
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <div className="animate-rise">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-cream/60 px-4 py-1.5 text-xs uppercase tracking-[0.22em] text-cocoa">
            <Sparkles className="h-3 w-3 text-gold" /> Est. 2015 · Dubai
          </span>
          <h1 className="mt-6 font-display text-5xl leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
            Handcrafted Cakes <br />
            <span className="italic text-gradient-gold">Made With Love</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Freshly baked cakes and desserts for birthdays, weddings, and every
            special celebration. Small batches. Finest ingredients. Unforgettable.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/menu"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-soft transition-transform hover:-translate-y-0.5"
            >
              Explore Menu
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href={brand.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-6 py-3 text-sm font-medium text-foreground backdrop-blur transition-colors hover:bg-secondary"
            >
              Order on WhatsApp
            </a>
          </div>
          <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-border/60 pt-8">
            {[
              { k: "10k+", v: "Cakes baked" },
              { k: "4.9★", v: "Client rating" },
              { k: "24h", v: "Fresh delivery" },
            ].map((s) => (
              <div key={s.v}>
                <dt className="font-display text-3xl text-foreground">{s.k}</dt>
                <dd className="text-xs uppercase tracking-widest text-muted-foreground">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative animate-rise" style={{ animationDelay: "120ms" }}>
          <div className="absolute inset-0 -z-10 translate-x-6 translate-y-6 rounded-[2rem] bg-gold/25 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/60 shadow-lift">
            <img
              src={heroCake}
              alt="Luxury chocolate layer cake with gold leaf and fresh berries"
              width={1600}
              height={1600}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="glass absolute -bottom-6 -left-6 hidden max-w-[220px] rounded-2xl px-5 py-4 shadow-soft sm:block animate-float-slow">
            <p className="font-display text-lg leading-tight text-foreground">Kintsugi Chocolate</p>
            <p className="mt-1 text-xs text-muted-foreground">
              72% Valrhona, 24k edible gold leaf.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionTitle({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-xs uppercase tracking-[0.28em] text-gold">{eyebrow}</p>
      <h2 className="mt-3 font-display text-4xl leading-tight text-foreground sm:text-5xl">
        {title}
      </h2>
      {sub && <p className="mt-4 text-muted-foreground">{sub}</p>}
    </div>
  );
}

function Categories() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <SectionTitle
        eyebrow="Featured"
        title="A collection for every celebration"
        sub="From intimate birthdays to grand weddings — a signature for each moment."
      />
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((c, i) => (
          <Link
            key={c.name}
            to="/menu"
            className="group relative aspect-[4/5] overflow-hidden rounded-3xl border border-border/60 shadow-soft"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <img
              src={c.image}
              alt={c.name}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-cocoa/80 via-cocoa/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-primary-foreground">
              <p className="text-[10px] uppercase tracking-[0.22em] opacity-80">{c.blurb}</p>
              <h3 className="mt-1 font-display text-3xl">{c.name}</h3>
              <span className="mt-3 inline-flex items-center gap-1 text-xs opacity-90">
                View <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function BestSellers() {
  return (
    <section className="bg-cream py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-end justify-between gap-6 sm:flex-row">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-gold">Best Sellers</p>
            <h2 className="mt-3 font-display text-4xl text-foreground sm:text-5xl">
              Loved by our regulars
            </h2>
          </div>
          <Link
            to="/menu"
            className="text-sm text-foreground/80 underline-offset-4 hover:underline"
          >
            View full menu →
          </Link>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {bestSellers.map((p) => (
            <article
              key={p.name}
              className="group flex flex-col overflow-hidden rounded-3xl border border-border/60 bg-card shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={p.image}
                  alt={p.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col gap-3 p-5">
                <h3 className="font-display text-xl leading-tight text-foreground">{p.name}</h3>
                <p className="text-sm text-muted-foreground">{p.desc}</p>
                <div className="mt-auto flex items-center justify-between pt-3">
                  <span className="font-display text-xl text-cocoa">AED {p.price}</span>
                  <a
                    href={brand.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full bg-primary px-4 py-1.5 text-xs font-medium text-primary-foreground transition-colors group-hover:bg-cocoa"
                  >
                    Order
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  const items = [
    { icon: Sparkles, title: "Premium Ingredients", desc: "Valrhona, Madagascar vanilla, seasonal produce." },
    { icon: HandHeart, title: "Handmade Daily", desc: "Small-batch baking, never mass-produced." },
    { icon: Palette, title: "Custom Designs", desc: "Every cake tailored to your story and palette." },
    { icon: Truck, title: "Fast Delivery", desc: "Climate-controlled transport, on your schedule." },
  ];
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <SectionTitle eyebrow="Why Sweet Crumbs" title="Craft you can taste" />
      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((f) => (
          <div
            key={f.title}
            className="rounded-3xl border border-border/60 bg-card p-8 shadow-soft transition-transform hover:-translate-y-1"
          >
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gold/20 text-cocoa">
              <f.icon className="h-5 w-5" />
            </div>
            <h3 className="mt-5 font-display text-xl">{f.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Story() {
  return (
    <section className="bg-cream py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2">
        <div className="relative">
          <div className="overflow-hidden rounded-[2rem] border border-white/50 shadow-lift">
            <img src={story} alt="Pastry chef piping cream" loading="lazy" className="h-full w-full object-cover" />
          </div>
          <div className="glass absolute -right-4 bottom-6 hidden rounded-2xl px-4 py-3 shadow-soft sm:block">
            <p className="text-xs uppercase tracking-widest text-muted-foreground">Since</p>
            <p className="font-display text-2xl">2015</p>
          </div>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-gold">Our Story</p>
          <h2 className="mt-3 font-display text-4xl text-foreground sm:text-5xl">
            A quiet obsession with craft.
          </h2>
          <p className="mt-6 leading-relaxed text-muted-foreground">
            Sweet Crumbs began in a tiny home kitchen with a whisk, a well-worn recipe
            book and one belief — that the best moments deserve the best cake. A decade
            later, we still bake every order by hand, with the same attention that
            turned first-time customers into lifelong friends.
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            No shortcuts. No preservatives. Just butter, sugar, flour and the kind of
            care that turns dessert into ceremony.
          </p>
          <div className="mt-8">
            <Link
              to="/about"
              className="inline-flex items-center gap-2 rounded-full border border-primary px-6 py-3 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              Read our story <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function GalleryStrip() {
  const imgs = [categories[0], categories[3], categories[2], categories[5], categories[4], categories[1]];
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <SectionTitle eyebrow="Gallery" title="Recent creations" />
      <div className="mt-14 columns-2 gap-4 md:columns-3 lg:columns-4 [&>*]:mb-4">
        {imgs.map((g, i) => (
          <img
            key={i}
            src={g.image}
            alt={g.name}
            loading="lazy"
            className={`w-full break-inside-avoid rounded-2xl object-cover shadow-soft transition-transform hover:scale-[1.02] ${
              i % 3 === 0 ? "aspect-[3/4]" : i % 3 === 1 ? "aspect-square" : "aspect-[4/5]"
            }`}
          />
        ))}
      </div>
      <div className="mt-10 text-center">
        <Link to="/gallery" className="text-sm text-foreground underline-offset-4 hover:underline">
          Browse the full gallery →
        </Link>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="bg-cream py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle eyebrow="Kind Words" title="What our clients say" />
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="rounded-3xl border border-border/60 bg-card p-8 shadow-soft"
            >
              <div className="flex gap-1 text-gold">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote className="mt-4 font-display text-2xl leading-snug text-foreground">
                "{t.quote}"
              </blockquote>
              <figcaption className="mt-6 text-sm text-muted-foreground">
                <span className="font-medium text-foreground">{t.name}</span> — {t.role}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-24">
      <SectionTitle eyebrow="FAQ" title="Good to know" />
      <div className="mt-12 divide-y divide-border/60 rounded-3xl border border-border/60 bg-card shadow-soft">
        {faqs.map((f) => (
          <details key={f.q} className="group px-6 py-5 [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
              <span className="font-display text-lg text-foreground">{f.q}</span>
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-border text-cocoa transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function InstagramSection() {
  const tiles = [categories[2], categories[0], categories[5], categories[4], categories[1], categories[3]];
  return (
    <section className="bg-cream py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-center gap-3 text-center">
          <Instagram className="h-6 w-6 text-gold" />
          <p className="text-xs uppercase tracking-[0.28em] text-gold">@sweetcrumbs</p>
          <h2 className="font-display text-4xl text-foreground sm:text-5xl">Follow the flour trail</h2>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {tiles.map((g, i) => (
            <a
              key={i}
              href={brand.instagram}
              target="_blank"
              rel="noreferrer"
              className="group relative aspect-square overflow-hidden rounded-2xl"
            >
              <img src={g.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 grid place-items-center bg-cocoa/0 transition-colors group-hover:bg-cocoa/40">
                <Instagram className="h-5 w-5 text-white opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactCTA() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="relative overflow-hidden rounded-[2rem] border border-gold/40 bg-hero-gradient p-10 text-center shadow-lift sm:p-16">
        <Cake className="mx-auto h-8 w-8 text-gold" />
        <h2 className="mt-4 font-display text-4xl leading-tight text-foreground sm:text-5xl">
          Ready to make it <span className="italic text-gradient-gold">unforgettable?</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          Tell us about your occasion. We'll design a cake that tastes as beautiful as it looks.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/contact"
            className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground"
          >
            Get in touch
          </Link>
          <a
            href={brand.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-border bg-background/60 px-6 py-3 text-sm font-medium backdrop-blur"
          >
            WhatsApp us
          </a>
        </div>
      </div>
    </section>
  );
}
