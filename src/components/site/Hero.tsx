import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import heroFood from "@/assets/hero-food.jpg";
import { Button } from "@/components/ui/button";
import { restaurant } from "@/data/restaurant";

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden">
      <img
        src={heroFood}
        alt="Gourmet burger, wood-fired pizza and creamy pasta on a dark table"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[70%_center]"
        width={1536}
        height={1024}
      />
      <div className="absolute inset-0 -z-10 bg-hero-overlay" />
      <div className="absolute inset-0 -z-10 bg-fade-bottom" />

      <div className="container-page pt-24 pb-16">
        <div className="max-w-2xl">
          <p className="eyebrow animate-fade-up">Modern kitchen · Karachi</p>
          <h1 className="mt-5 animate-fade-up text-5xl font-semibold leading-[1.02] [animation-delay:120ms] sm:text-6xl lg:text-8xl">
            {restaurant.name}
          </h1>
          <p className="mt-6 max-w-lg animate-fade-up text-lg text-foreground/80 [animation-delay:240ms] sm:text-xl">
            {restaurant.tagline}
          </p>

          <div className="mt-10 flex animate-fade-up flex-wrap gap-4 [animation-delay:360ms]">
            <Button asChild variant="hero" size="xl">
              <Link to="/menu">
                Explore Menu <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="heroOutline" size="xl">
              <Link to="/reservations">Book a Table</Link>
            </Button>
          </div>
          <Link to="/gallery" className="mt-8 inline-flex animate-fade-up items-center gap-2 text-sm font-semibold text-foreground/80 underline-offset-4 [animation-delay:480ms] hover:text-primary hover:underline">
            View our food gallery <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
