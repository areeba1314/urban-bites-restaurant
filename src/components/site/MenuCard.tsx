import { ShoppingBag } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { formatPrice, type MenuItem } from "@/data/restaurant";
import { useCart } from "@/hooks/use-cart";

export function MenuCard({ item }: { item: MenuItem }) {
  const { add, setOpen } = useCart();
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-cream-border bg-cream-card shadow-card transition-all duration-500 hover:-translate-y-1.5">
      <div className="relative aspect-square overflow-hidden">
        <img src={item.image} alt={item.name} loading="lazy" width={600} height={600} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
        {item.tag && (
          <span className="absolute left-3 top-3 rounded-full bg-background px-3 py-1 text-xs font-semibold text-primary">{item.tag}</span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-bold uppercase tracking-widest text-primary">{item.category}</p>
        <h3 className="mt-2 text-xl font-semibold leading-snug">{item.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-cream-muted">{item.description}</p>
        <div className="mt-4 flex items-center justify-between gap-3">
          <p className="font-display text-xl font-semibold">{formatPrice(item.price)}</p>
          <Button
            type="button"
            variant="hero"
            size="sm"
            className="rounded-full"
            aria-label={`Add ${item.name} to cart`}
            onClick={() => {
              add(item.id);
              toast.success(`${item.name} added to cart`, { action: { label: "View cart", onClick: () => setOpen(true) } });
            }}
          >
            <ShoppingBag /> Add to Cart
          </Button>
        </div>
      </div>
    </article>
  );
}
