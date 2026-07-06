import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { bestSellers, brand, categories } from "@/lib/site-data";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu — Sweet Crumbs" },
      {
        name: "description",
        content:
          "Explore our full menu of handcrafted cakes, cupcakes, cookies, cheesecakes and patisserie desserts.",
      },
      { property: "og:title", content: "Menu — Sweet Crumbs" },
      { property: "og:url", content: "/menu" },
    ],
    links: [{ rel: "canonical", href: "/menu" }],
  }),
  component: MenuPage,
});

function MenuPage() {
  const cats = ["All", ...categories.map((c) => c.name)];
  const [active, setActive] = useState("All");

  // Duplicate best sellers to fill categories with tags
  const items = bestSellers.map((p, i) => ({
    ...p,
    category: categories[i % categories.length].name,
  }));
  const filtered = active === "All" ? items : items.filter((i) => i.category === active);

  return (
    <div className="pt-32 pb-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.28em] text-gold">Our Menu</p>
          <h1 className="mt-3 font-display text-5xl leading-tight text-foreground sm:text-6xl">
            Bake shop <span className="italic text-gradient-gold">selections</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Everything on our menu is baked fresh to order. Custom flavors & sizes available on request.
          </p>
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-2">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`rounded-full border px-5 py-2 text-sm transition-all ${
                active === c
                  ? "border-primary bg-primary text-primary-foreground shadow-soft"
                  : "border-border bg-card text-foreground hover:border-primary/40"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <article
              key={p.name + p.category}
              className="group overflow-hidden rounded-3xl border border-border/60 bg-card shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={p.image}
                  alt={p.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-cream/90 px-3 py-1 text-[10px] uppercase tracking-widest text-cocoa">
                  {p.category}
                </span>
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-2xl leading-tight">{p.name}</h3>
                  <span className="shrink-0 font-display text-xl text-cocoa">AED {p.price}</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
                <a
                  href={brand.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-xs font-medium text-primary-foreground"
                >
                  Order on WhatsApp
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
