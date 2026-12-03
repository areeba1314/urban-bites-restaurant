import { useRef, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";

import { QuantityControl, Totals } from "@/components/site/CartDrawer";
import { PageHeader } from "@/components/site/PageHeader";
import { Field } from "@/components/site/ReservationSection";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { formatPrice } from "@/data/restaurant";
import { useCart } from "@/hooks/use-cart";
import { checkoutSchema, type CheckoutDetails } from "@/lib/order";
import { placeOrder } from "@/lib/orders.functions";

const title = "Checkout — Urban Bites Karachi";
const description = "Review your Urban Bites order and place it for Cash on Delivery.";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CheckoutPage,
});

const fieldClass = "rounded-xl border-input bg-secondary/60 px-4 text-base focus-visible:ring-primary";

function CheckoutPage() {
  const { totals, lines, clear } = useCart();
  const navigate = useNavigate();
  const place = useServerFn(placeOrder);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const lock = useRef(false);

  const { register, handleSubmit, formState: { errors } } = useForm<CheckoutDetails>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { name: "", phone: "", email: "", address: "", area: "", instructions: "", paymentMethod: "cash_on_delivery" },
  });

  const onSubmit = async (details: CheckoutDetails) => {
    if (lock.current) return;
    lock.current = true;
    setSubmitting(true);
    setError(null);
    try {
      const result = await place({ data: { details, items: lines } });
      if (!result.ok) {
        setError(result.error);
        return;
      }
      clear();
      await navigate({ to: "/order-success", search: { order: result.orderNumber } });
    } catch {
      setError("Something went wrong and your order was not placed. Please check your connection and try again.");
    } finally {
      lock.current = false;
      setSubmitting(false);
    }
  };

  if (totals.lines.length === 0) {
    return (
      <>
        <PageHeader eyebrow="Checkout" title="Your cart is empty" description="Add a few dishes from the menu, then come back here to place your order." />
        <div className="pb-24 text-center">
          <Button asChild variant="hero" size="xl"><Link to="/menu">Browse the Menu</Link></Button>
        </div>
      </>
    );
  }

  return (
    <>
      <PageHeader eyebrow="Checkout" title="Complete your order" description="Fill in your delivery details. You pay in cash when your food arrives." />
      <section className="pb-24">
        <form
          onSubmit={handleSubmit(onSubmit, () => toast.error("Please fix the highlighted fields."))}
          noValidate
          className="container-page grid gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]"
        >
          <div className="grid gap-5 rounded-3xl border border-border bg-card p-6 shadow-card sm:p-8">
            <h2 className="text-3xl font-semibold">Delivery details</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Full name" htmlFor="o-name" error={errors.name?.message}>
                <Input id="o-name" autoComplete="name" className={`h-12 ${fieldClass}`} {...register("name")} />
              </Field>
              <Field label="Phone number" htmlFor="o-phone" error={errors.phone?.message}>
                <Input id="o-phone" type="tel" autoComplete="tel" placeholder="0300 1234567" className={`h-12 ${fieldClass}`} {...register("phone")} />
              </Field>
            </div>
            <Field label="Email address" htmlFor="o-email" error={errors.email?.message}>
              <Input id="o-email" type="email" autoComplete="email" className={`h-12 ${fieldClass}`} {...register("email")} />
            </Field>
            <Field label="Complete delivery address" htmlFor="o-address" error={errors.address?.message}>
              <Textarea id="o-address" rows={3} autoComplete="street-address" className={`py-3 ${fieldClass}`} {...register("address")} />
            </Field>
            <Field label="Area / neighbourhood" htmlFor="o-area" error={errors.area?.message}>
              <Input id="o-area" className={`h-12 ${fieldClass}`} {...register("area")} />
            </Field>
            <Field label="Delivery instructions (optional)" htmlFor="o-notes" error={errors.instructions?.message}>
              <Textarea id="o-notes" rows={2} className={`py-3 ${fieldClass}`} {...register("instructions")} />
            </Field>
            <fieldset className="rounded-xl border border-border p-4">
              <legend className="px-1 text-sm font-semibold">Payment method</legend>
              <label className="flex items-center gap-3">
                <input type="radio" value="cash_on_delivery" defaultChecked className="accent-primary" {...register("paymentMethod")} />
                Cash on Delivery
              </label>
            </fieldset>
          </div>

          <aside className="flex h-fit flex-col gap-4 rounded-3xl border border-border bg-card p-6 shadow-card sm:p-8 lg:sticky lg:top-28">
            <h2 className="text-3xl font-semibold">Order summary</h2>
            <ul className="space-y-4">
              {totals.lines.map((line) => (
                <li key={line.id} className="grid grid-cols-[minmax(0,1fr)_auto] gap-2">
                  <div className="min-w-0">
                    <p className="truncate font-semibold">{line.name}</p>
                    <p className="text-xs text-muted-foreground">{formatPrice(line.unitPrice)} × {line.quantity}</p>
                    <div className="mt-2"><QuantityControl id={line.id} quantity={line.quantity} name={line.name} /></div>
                  </div>
                  <p className="font-semibold">{formatPrice(line.lineTotal)}</p>
                </li>
              ))}
            </ul>
            <Totals totals={totals} />
            {error && (
              <p role="alert" className="rounded-xl border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive">{error}</p>
            )}
            <Button type="submit" variant="hero" size="xl" disabled={submitting}>
              {submitting ? "Placing order…" : `Place Order · ${formatPrice(totals.total)}`}
            </Button>
          </aside>
        </form>
      </section>
    </>
  );
}
