import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Flame, Images, Utensils } from "lucide-react";

import interior from "@/assets/about-interior.jpg";
import { Hero } from "@/components/site/Hero";
import { MenuCard } from "@/components/site/MenuCard";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";
import { menuItems } from "@/data/restaurant";

const title = "Urban Bites — Burgers, Pizza & Pasta Restaurant in Karachi";
const description =
  "Bold flavours, warm nights. Discover Urban Bites' gourmet burgers, wood-fired pizza, fresh pasta and drinks, and reserve your table.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const featured = menuItems.filter((item) => item.tag || item.category === "Pasta").slice(0, 4);

const experience = [
  { icon: Flame, title: "Wood-fired & hand-pressed", text: "Pizza from a blazing oven, burgers smashed to order." },
  { icon: Utensils, title: "Made in-house", text: "Doughs, sauces and patties prepared fresh in our open kitchen." },
  { icon: Images, title: "Warm, low-lit dining", text: "A relaxed room for date nights, families and late bites." },
];

function HomePage() {
  return (
    <>
      <Hero />

      <section className="py-20 sm:py-28">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading align="left" eyebrow="Welcome" title="A neighbourhood spot with big-city flavour" />
            <p className="mt-6 text-foreground/75">
              Urban Bites brings together hand-pressed burgers, wood-fired pizza, silky pasta and
              refreshing drinks in one warm, modern dining room. Come hungry, stay for the evening.
            </p>
            <Button asChild variant="heroOutline" size="lg" className="mt-8 rounded-full">
              <Link to="/about">
                Read our story <ArrowRight />
              </Link>
            </Button>
          </div>
          <img src={interior} alt="Warm, modern dining room at Urban Bites" loading="lazy" width={1536} height={1024} className="aspect-[4/3] w-full rounded-3xl object-cover" />
        </div>
      </section>

      <section className="bg-cream py-20 text-cream-foreground sm:py-28">
        <div className="container-page">
          <SectionHeading eyebrow="Featured" title="Guest favourites" description="A taste of what's cooking. See every dish and price on the full menu." />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((item) => (
              <MenuCard key={item.name} item={item} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button asChild variant="hero" size="xl">
              <Link to="/menu">
                View Full Menu <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-page">
          <SectionHeading eyebrow="The Experience" title="More than a meal" />
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {experience.map(({ icon: Icon, title: t, text }) => (
              <li key={t} className="group rounded-2xl border border-border bg-card p-7 transition-colors duration-300 hover:border-primary/60">
                <Icon className="size-7 text-primary transition-transform duration-300 group-hover:scale-110" />
                <h3 className="mt-4 text-xl font-semibold">{t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-border bg-card py-20">
        <div className="container-page flex flex-col items-center gap-6 text-center">
          <h2 className="max-w-2xl text-4xl font-semibold sm:text-5xl">Your table is waiting</h2>
          <p className="max-w-lg text-muted-foreground">Browse the gallery for a closer look, then book a table for tonight.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild variant="hero" size="xl"><Link to="/reservations">Book a Table</Link></Button>
            <Button asChild variant="heroOutline" size="xl"><Link to="/gallery">See the Gallery</Link></Button>
          </div>
        </div>
      </section>
    </>
  );
}
