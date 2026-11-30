import { useState } from "react";

import { MenuCard } from "@/components/site/MenuCard";
import { menuCategories, menuItems, type MenuCategory } from "@/data/restaurant";
import { cn } from "@/lib/utils";

type Filter = "All" | MenuCategory;
const filters: Filter[] = ["All", ...menuCategories];

export function MenuSection() {
  const [active, setActive] = useState<Filter>("All");
  const items = active === "All" ? menuItems : menuItems.filter((item) => item.category === active);

  return (
    <section className="bg-cream py-20 text-cream-foreground sm:py-32">
      <div className="container-page">
        <h2 className="sr-only">Menu items</h2>
        <div className="flex flex-wrap justify-center gap-2" role="tablist" aria-label="Menu categories">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={active === filter}
              onClick={() => setActive(filter)}
              className={cn(
                "cursor-pointer rounded-full border px-5 py-2 text-sm font-semibold transition-all duration-300",
                active === filter
                  ? "border-primary bg-primary text-primary-foreground shadow-glow"
                  : "border-cream-border bg-cream-card text-cream-foreground hover:border-primary hover:text-primary",
              )}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <MenuCard key={item.name} item={item} />
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-cream-muted">Prices include tax. Sample menu for demo purposes.</p>
      </div>
    </section>
  );
}
