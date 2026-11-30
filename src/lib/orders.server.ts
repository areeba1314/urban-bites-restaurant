import { priceCart } from "@/lib/cart";
import type { PlaceOrderInput } from "@/lib/order";
import { itemsTableHtml, notifyOwner } from "@/lib/notify.server";

const rs = (n: number) => `Rs. ${n.toLocaleString("en-PK")}`;

function newOrderNumber() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = crypto.getRandomValues(new Uint8Array(8));
  return "UB-" + Array.from(bytes, (b) => chars[b % chars.length]).join("");
}

export async function createOrder(input: PlaceOrderInput) {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const cart = priceCart(input.items);
  if (cart.lines.length === 0) return { ok: false as const, error: "Your cart is empty." };
  const d = input.details;

  let order: { id: string; order_number: string } | null = null;
  for (let attempt = 0; attempt < 3 && !order; attempt++) {
    const { data, error } = await supabaseAdmin
      .from("orders")
      .insert({
        order_number: newOrderNumber(),
        customer_name: d.name,
        phone: d.phone,
        email: d.email,
        address: d.address,
        area: d.area,
        instructions: d.instructions || null,
        payment_method: "cash_on_delivery",
        subtotal: cart.subtotal,
        delivery_fee: cart.deliveryFee,
        total: cart.total,
      })
      .select("id, order_number")
      .single();
    if (data) order = data;
    else if (error?.code !== "23505") {
      console.error("Order insert failed", error);
      return { ok: false as const, error: "We couldn't save your order. Please try again." };
    }
  }
  if (!order) return { ok: false as const, error: "We couldn't save your order. Please try again." };

  const { error: itemsError } = await supabaseAdmin.from("order_items").insert(
    cart.lines.map((l) => ({
      order_id: order.id,
      item_id: l.id,
      name: l.name,
      unit_price: l.unitPrice,
      quantity: l.quantity,
      line_total: l.lineTotal,
    })),
  );
  if (itemsError) {
    console.error("Order items insert failed", itemsError);
    await supabaseAdmin.from("orders").delete().eq("id", order.id);
    return { ok: false as const, error: "We couldn't save your order. Please try again." };
  }

  const emailStatus = await notifyOwner(
    `New order ${order.order_number} — ${rs(cart.total)}`,
    [
      ["Order number", order.order_number],
      ["Customer", d.name],
      ["Phone", d.phone],
      ["Email", d.email],
      ["Delivery address", d.address],
      ["Area", d.area],
      ["Instructions", d.instructions || "—"],
      ["Payment method", "Cash on Delivery"],
      ["Subtotal", rs(cart.subtotal)],
      ["Delivery charges", rs(cart.deliveryFee)],
      ["Total", rs(cart.total)],
    ],
    itemsTableHtml(cart.lines),
  );
  await supabaseAdmin.from("orders").update({ email_status: emailStatus }).eq("id", order.id);

  return { ok: true as const, orderNumber: order.order_number };
}

/** Public summary for the success page: items and totals only, no personal details. */
export async function findOrderSummary(orderNumber: string) {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data } = await supabaseAdmin
    .from("orders")
    .select("order_number, subtotal, delivery_fee, total, created_at, order_items(name, quantity, unit_price, line_total)")
    .eq("order_number", orderNumber)
    .maybeSingle();
  return data;
}
