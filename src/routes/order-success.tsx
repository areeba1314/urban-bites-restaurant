import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2 } from "lucide-react";

import { Totals } from "@/components/site/CartDrawer";
import { PageHeader } from "@/components/site/PageHeader";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/data/restaurant";
import { getOrderSummary } from "@/lib/orders.functions";

const title = "Order placed — Urban Bites Karachi";

export const Route = createFileRoute("/order-success")({
  validateSearch: (search: Record<string, unknown>) => ({ order: typeof search["order"] === "string" ? search["order"] : "" }),
  head: () => ({
    meta: [
      { title },
      { name: "description", content: "Your Urban Bites order confirmation." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: title },
      { property: "og:description", content: "Your Urban Bites order confirmation." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SuccessPage,
});

function SuccessPage() {
  const { order } = Route.useSearch();
  const fetchSummary = useServerFn(getOrderSummary);
  const valid = /^UB-[A-Z0-9]{8}$/.test(order);
  const { data, isPending, isError } = useQuery({
    queryKey: ["order", order],
    queryFn: () => fetchSummary({ data: { orderNumber: order } }),
    enabled: valid,
  });

  if (valid && isPending) {
    return <PageHeader eyebrow="Order" title="Loading your order…" description="One moment please." />;
  }
  if (!valid || isError || !data) {
    return (
      <>
        <PageHeader eyebrow="Order" title="Order not found" description="We couldn't find that order. If you just placed one, please check the order number." />
        <div className="pb-24 text-center"><Button asChild variant="hero" size="xl"><Link to="/menu">Back to Menu</Link></Button></div>
      </>
    );
  }

  return (
    <>
      <PageHeader eyebrow="Order Successful" title="Thank you for your order!" description="Your order has been received. Please keep cash ready for the rider." />
      <section className="pb-24">
        <div className="container-page max-w-2xl rounded-3xl border border-border bg-card p-6 text-center shadow-card sm:p-10">
          <CheckCircle2 className="mx-auto size-12 text-primary" />
          <p className="mt-4 text-sm uppercase tracking-widest text-muted-foreground">Order number</p>
          <p className="mt-1 font-display text-4xl font-semibold" data-testid="order-number">{data.order_number}</p>
          <ul className="mt-8 space-y-2 text-left text-sm">
            {data.order_items.map((i) => (
              <li key={i.name} className="flex justify-between"><span>{i.name} × {i.quantity}</span><span>{formatPrice(i.line_total)}</span></li>
            ))}
          </ul>
          <div className="mt-4 text-left"><Totals totals={{ subtotal: data.subtotal, deliveryFee: data.delivery_fee, total: data.total }} /></div>
          <p className="mt-6 text-sm text-muted-foreground">Payment: Cash on Delivery. Urban Bites is a demo restaurant for a university project.</p>
          <Button asChild variant="hero" size="lg" className="mt-6"><Link to="/menu">Order something else</Link></Button>
        </div>
      </section>
    </>
  );
}
