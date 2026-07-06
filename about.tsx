import { createFileRoute, Link } from "@tanstack/react-router";
import story from "@/assets/story.jpg";
import hero from "@/assets/hero-cake.jpg";
import { HandHeart, Leaf, Sparkles } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Sweet Crumbs" },
      {
        name: "description",
        content:
          "Our story: a decade of handcrafted cakes, small-batch baking and a quiet obsession with craft.",
      },
      { property: "og:title", content: "About — Sweet Crumbs" },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="pt-32 pb-24">
      <section className="mx-auto max-w-4xl px-6 text-center">
        <p className="text-xs uppercase tracking-[0.28em] text-gold">Our Story</p>
        <h1 className="mt-3 font-display text-5xl leading-tight text-foreground sm:text-6xl">
          Small batch. <span className="italic text-gradient-gold">Big heart.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Sweet Crumbs is a family-run bakery obsessed with the details — the crumb of
          a sponge, the shine on a ganache, the way a single sugar rose can turn a
          gathering into a memory.
        </p>
      </section>

      <section className="mx-auto mt-16 grid max-w-7xl gap-8 px-6 lg:grid-cols-2">
        <div className="overflow-hidden rounded-[2rem] border border-white/50 shadow-lift">
          <img src={story} alt="Chef piping cream" className="h-full w-full object-cover" />
        </div>
        <div className="overflow-hidden rounded-[2rem] border border-white/50 shadow-lift">
          <img src={hero} alt="Chocolate cake" className="h-full w-full object-cover" />
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-4xl space-y-8 px-6 text-foreground/85">
        <p className="font-display text-2xl leading-relaxed">
          It started in 2015 in a small home kitchen. One oven, a hand mixer, and orders
          from friends who kept asking for "just one more" birthday cake. A decade later,
          we've grown into a boutique bakery — but the way we bake hasn't changed at all.
        </p>
        <p className="leading-relaxed">
          Every order is made from scratch, by hand, on the day of your event. We source
          Valrhona chocolate, Madagascar vanilla, organic butter, and seasonal fruit from
          growers we trust. Nothing is frozen. Nothing is mass-produced. Nothing leaves
          our kitchen unless it's something we'd proudly serve our own family.
        </p>
        <p className="leading-relaxed">
          We believe dessert is the exclamation mark at the end of a celebration. Our job
          is to make sure it lands.
        </p>
      </section>

      <section className="mx-auto mt-24 grid max-w-7xl gap-6 px-6 sm:grid-cols-3">
        {[
          { icon: HandHeart, k: "Made by hand", v: "Every cake, every day." },
          { icon: Leaf, k: "Ingredients first", v: "Real butter, real vanilla." },
          { icon: Sparkles, k: "Designed for you", v: "Bespoke to your story." },
        ].map((p) => (
          <div key={p.k} className="rounded-3xl border border-border/60 bg-card p-8 shadow-soft">
            <p.icon className="h-6 w-6 text-gold" />
            <h3 className="mt-4 font-display text-2xl">{p.k}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{p.v}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto mt-24 max-w-4xl px-6 text-center">
        <h2 className="font-display text-4xl leading-tight sm:text-5xl">
          Let's create something delicious together.
        </h2>
        <div className="mt-8">
          <Link
            to="/contact"
            className="inline-flex rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground"
          >
            Start a conversation
          </Link>
        </div>
      </section>
    </div>
  );
}
