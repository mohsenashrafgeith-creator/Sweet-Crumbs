import { useEffect, useState } from "react";
import { ArrowUp, MessageCircle } from "lucide-react";
import { brand } from "@/lib/site-data";

export function FloatingActions() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
      {show && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="animate-rise grid h-11 w-11 place-items-center rounded-full border border-border bg-background/80 text-foreground shadow-soft backdrop-blur transition-transform hover:-translate-y-1"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}
      <a
        href={brand.whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="group grid h-14 w-14 place-items-center rounded-full bg-[oklch(0.68_0.16_150)] text-white shadow-lift transition-transform hover:-translate-y-1"
      >
        <span className="absolute h-14 w-14 animate-ping rounded-full bg-[oklch(0.68_0.16_150)] opacity-25" />
        <MessageCircle className="relative h-6 w-6" />
      </a>
    </div>
  );
}
