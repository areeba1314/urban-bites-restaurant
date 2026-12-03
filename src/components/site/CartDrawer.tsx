import { Link } from "@tanstack/react-router";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { formatPrice, menuItems } from "@/data/restaurant";
import { useCart } from "@/hooks/use-cart";

export function QuantityControl({ id, quantity, name }: { id: string; quantity: number; name: string }) {
  const { setQuantity, remove } = useCart();
  return (
    <div className="flex items-center gap-2">
      <Button type="button" variant="outline" size="icon" className="size-8" aria-label={`Decrease ${name}`} onClick={() => setQuantity(id, quantity - 1)}>
        <Minus />
      </Button>
      <span className="w-6 text-center font-semibold" aria-label={`${name} quantity`}>{quantity}</span>
      <Button type="button" variant="outline" size="icon" className="size-8" aria-label={`Increase ${name}`} onClick={() => setQuantity(id, quantity + 1)}>
        <Plus />
      </Button>
      <Button type="button" variant="ghost" size="icon" className="size-8 text-muted-foreground" aria-label={`Remove ${name}`} onClick={() => remove(id)}>
        <Trash2 />
      </Button>
    </div>
  );
}

export function CartDrawer() {
  const { count, totals, open, setOpen } = useCart();
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="relative" aria-label={`Open cart, ${count} items`}>
          <ShoppingBag />
          {count > 0 && (
            <span className="absolute -right-1 -top-1 grid min-w-5 place-items-center rounded-full bg-primary px-1 text-xs font-bold text-primary-foreground">{count}</span>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="flex w-full flex-col border-border bg-background sm:max-w-md">
        <SheetTitle className="font-display text-2xl">Your order</SheetTitle>
        <SheetDescription>Cash on Delivery · delivery {formatPrice(totals.deliveryFee || 0)}</SheetDescription>
        {totals.lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
            <ShoppingBag className="size-10 text-primary" />
            <p className="text-muted-foreground">Your cart is empty.</p>
            <Button asChild variant="hero" onClick={() => setOpen(false)}>
              <Link to="/menu">Browse the menu</Link>
            </Button>
          </div>
        ) : (
          <>
            <ul className="mt-4 flex-1 space-y-4 overflow-y-auto pr-1">
              {totals.lines.map((line) => {
                const item = menuItems.find((m) => m.id === line.id);
                return (
                  <li key={line.id} className="grid grid-cols-[64px_minmax(0,1fr)] gap-3 rounded-xl border border-border bg-card p-3">
                    {item && <img src={item.image} alt="" className="size-16 rounded-lg object-cover" />}
                    <div className="min-w-0">
                      <div className="flex justify-between gap-2">
                        <p className="truncate font-semibold">{line.name}</p>
                        <p className="shrink-0 font-semibold">{formatPrice(line.lineTotal)}</p>
                      </div>
                      <p className="text-xs text-muted-foreground">{formatPrice(line.unitPrice)} each</p>
                      <div className="mt-2"><QuantityControl id={line.id} quantity={line.quantity} name={line.name} /></div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <Totals totals={totals} />
            <Button asChild variant="hero" size="lg" className="w-full rounded-full" onClick={() => setOpen(false)}>
              <Link to="/checkout">Go to Checkout</Link>
            </Button>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}

export function Totals({ totals }: { totals: { subtotal: number; deliveryFee: number; total: number } }) {
  return (
    <dl className="space-y-2 border-t border-border pt-4 text-sm">
      <div className="flex justify-between"><dt>Subtotal</dt><dd data-testid="subtotal">{formatPrice(totals.subtotal)}</dd></div>
      <div className="flex justify-between"><dt>Delivery charges</dt><dd data-testid="delivery">{formatPrice(totals.deliveryFee)}</dd></div>
      <div className="flex justify-between text-lg font-semibold"><dt>Total</dt><dd data-testid="total">{formatPrice(totals.total)}</dd></div>
    </dl>
  );
}
