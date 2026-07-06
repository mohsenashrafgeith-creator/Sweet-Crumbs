import wedding from "@/assets/cat-wedding.jpg";
import birthday from "@/assets/cat-birthday.jpg";
import cupcakes from "@/assets/cat-cupcakes.jpg";
import cookies from "@/assets/cat-cookies.jpg";
import cheesecake from "@/assets/cat-cheesecake.jpg";
import desserts from "@/assets/cat-desserts.jpg";

export const brand = {
  name: "Sweet Crumbs",
  tagline: "Artisan Bakery",
  whatsapp: "+971500000000",
  whatsappUrl: "https://wa.me/971500000000",
  instagram: "https://instagram.com/",
  email: "hello@sweetcrumbs.example",
  address: "Boxpark, Al Wasl Road, Jumeirah, Dubai",
};

export const categories = [
  { name: "Birthday Cakes", image: birthday, blurb: "Celebration centerpieces" },
  { name: "Wedding Cakes", image: wedding, blurb: "Tiered heirlooms" },
  { name: "Cupcakes", image: cupcakes, blurb: "Petite indulgences" },
  { name: "Cookies", image: cookies, blurb: "Buttery classics" },
  { name: "Cheesecakes", image: cheesecake, blurb: "Silken & rich" },
  { name: "Desserts", image: desserts, blurb: "Patisserie selection" },
];

export const bestSellers = [
  { name: "Kintsugi Chocolate", desc: "72% dark ganache, gold leaf.", price: 240, image: birthday },
  { name: "Ivory Rose Tier", desc: "Vanilla bean, sugar florals.", price: 780, image: wedding },
  { name: "Garden Cupcakes (6)", desc: "Buttercream & edible petals.", price: 95, image: cupcakes },
  { name: "Brown Butter Cookies", desc: "Sea salt, Valrhona chips.", price: 65, image: cookies },
  { name: "Strawberry Cheesecake", desc: "Madagascar vanilla, biscuit.", price: 180, image: cheesecake },
  { name: "Petit Four Box", desc: "Twelve seasonal bites.", price: 145, image: desserts },
  { name: "Pistachio Rose Cake", desc: "Persian pistachio, rosewater.", price: 220, image: birthday },
  { name: "Salted Caramel Tart", desc: "Sablé crust, flaked sel gris.", price: 78, image: desserts },
];

export const testimonials = [
  { name: "Layla A.", role: "Bride", quote: "Our wedding cake was breathtaking — guests still talk about the sugar florals months later.", rating: 5 },
  { name: "Omar K.", role: "Father", quote: "The kintsugi chocolate cake stole the show at my daughter's birthday. Truly a work of art.", rating: 5 },
  { name: "Noor S.", role: "Event Planner", quote: "My go-to bakery for luxury clients. Consistency, elegance, on time — always.", rating: 5 },
  { name: "Hana M.", role: "Bride", quote: "From tasting to delivery, every detail felt considered. The flavors were exquisite.", rating: 5 },
];

export const faqs = [
  { q: "How much notice do you need for a custom cake?", a: "We recommend at least 72 hours for custom designs and 2–3 weeks for wedding cakes so we can source the finest ingredients." },
  { q: "Do you deliver across the city?", a: "Yes — we offer same-day and scheduled delivery citywide, with climate-controlled transport for tiered and delicate cakes." },
  { q: "Can you accommodate dietary preferences?", a: "Absolutely. We offer eggless, gluten-friendly, and reduced-sugar options crafted with the same care as our signature recipes." },
  { q: "How do I place an order?", a: "Message us on WhatsApp or use the contact form. We'll respond within a few hours to plan flavors, sizes, and design." },
  { q: "Do you offer tastings?", a: "Complimentary tastings are available by appointment for wedding cakes over 5kg." },
];
