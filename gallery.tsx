import { createFileRoute } from "@tanstack/react-router";
import hero from "@/assets/hero-cake.jpg";
import story from "@/assets/story.jpg";
import { categories } from "@/lib/site-data";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Sweet Crumbs" },
      {
        name: "description",
        content:
          "A gallery of our handcrafted cakes, weddings, and celebrations — real work from our bakery.",
      },
      { property: "og:title", content: "Gallery — Sweet Crumbs" },
      { property: "og:url", content: "/gallery" },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  const all = [hero, ...categories.map((c) => c.image), story, ...categories.map((c) => c.image)];

  return (
    <div className="pt-32 pb-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.28em] text-gold">Gallery</p>
          <h1 className="mt-3 font-display text-5xl leading-tight text-foreground sm:text-6xl">
            A little sweetness, <span className="italic text-gradient-gold">captured.</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Snapshots from real celebrations, straight out of our kitchen.
          </p>
        </div>

        <div className="mt-16 columns-2 gap-5 md:columns-3 lg:columns-4 [&>*]:mb-5">
          {all.map((src, i) => (
            <div
              key={i}
              className={`group overflow-hidden rounded-3xl border border-border/60 shadow-soft ${
                i % 5 === 0 ? "aspect-[3/4]" :
                i % 5 === 1 ? "aspect-square" :
                i % 5 === 2 ? "aspect-[4/5]" :
                i % 5 === 3 ? "aspect-[3/4]" : "aspect-[5/6]"
              }`}
            >
              <img
                src={src}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
