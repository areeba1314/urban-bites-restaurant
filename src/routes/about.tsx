import { createFileRoute, Link } from "@tanstack/react-router";
import { Eye, Heart, Smile, Sparkles, Target, Users } from "lucide-react";
import interior from "@/assets/about-interior.jpg";
import kitchen from "@/assets/pizza-margherita.jpg";
import { AboutSection } from "@/components/site/AboutSection";
import { PageHeader } from "@/components/site/PageHeader";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";

const values = [
  { icon: Heart, title: "Generous", text: "Big portions, bold flavour, no shortcuts." },
  { icon: Users, title: "Welcoming", text: "A table for everyone — families, friends and solo diners." },
  { icon: Sparkles, title: "Crafted", text: "Everything made fresh in our open kitchen." },
  { icon: Smile, title: "Easygoing", text: "Urban energy with warm, unhurried service." },
];

const title = "About Us — Urban Bites Karachi";
const description = "The Urban Bites story, mission, vision and values — a modern Karachi restaurant concept for bold food and warm nights.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHeader eyebrow="About Us" title="Bold flavours, warm nights" description="The idea, the people and the kitchen behind Urban Bites." image={interior} />
      <AboutSection />
      <section className="bg-cream py-20 text-cream-foreground sm:py-28">
        <div className="container-page grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-cream-border bg-cream-card p-8 shadow-card">
            <Target className="size-8 text-primary" />
            <h2 className="mt-4 text-3xl font-semibold">Our mission</h2>
            <p className="mt-3 text-cream-muted">To serve honest, generous comfort food made from scratch, in a place where every guest feels welcome.</p>
          </div>
          <div className="rounded-3xl border border-cream-border bg-cream-card p-8 shadow-card">
            <Eye className="size-8 text-primary" />
            <h2 className="mt-4 text-3xl font-semibold">Our vision</h2>
            <p className="mt-3 text-cream-muted">To become the city&apos;s favourite spot for bold flavours and long, easy evenings with friends and family.</p>
          </div>
        </div>
      </section>
      <section className="py-20 sm:py-28">
        <div className="container-page">
          <SectionHeading eyebrow="What we stand for" title="Our values" />
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title: t, text }) => (
              <li key={t} className="rounded-2xl border border-border bg-card p-6 transition-colors duration-300 hover:border-primary/60">
                <Icon className="size-6 text-primary" />
                <h3 className="mt-3 text-xl font-semibold">{t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="border-t border-border bg-card py-20">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <img src={kitchen} alt="Hand-stretched Margherita pizza fresh from the wood-fired oven" loading="lazy" className="aspect-[4/3] w-full rounded-3xl object-cover" />
          <div>
            <SectionHeading align="left" eyebrow="From our kitchen" title="Atmosphere & dining experience" />
            <p className="mt-6 text-foreground/75">Dough rests for 48 hours before meeting the wood-fired oven. Patties are pressed by hand and sauces simmer slowly through the day. Out front, low lights, warm service and a good playlist set the tone for a relaxed evening.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button asChild variant="hero" size="lg" className="rounded-full"><Link to="/menu">Explore the Menu</Link></Button>
              <Button asChild variant="heroOutline" size="lg" className="rounded-full"><Link to="/reservations">Book a Table</Link></Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
