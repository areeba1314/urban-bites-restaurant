import { deliveryFee, menuItems } from "@/data/restaurant";

export type CartLine = { id: string; quantity: number };
export const MAX_QTY = 20;

export type PricedLine = { id: string; name: string; unitPrice: number; quantity: number; lineTotal: number };

/** Prices every line from the menu (never from the browser) and works out the totals. */
export function priceCart(lines: CartLine[], fee: number = deliveryFee) {
  const priced: PricedLine[] = [];
  for (const line of lines) {
    const item = menuItems.find((m) => m.id === line.id);
    if (!item || line.quantity < 1) continue;
    const quantity = Math.min(Math.floor(line.quantity), MAX_QTY);
    priced.push({ id: item.id, name: item.name, unitPrice: item.price, quantity, lineTotal: item.price * quantity });
  }
  const subtotal = priced.reduce((sum, l) => sum + l.lineTotal, 0);
  const delivery = priced.length > 0 ? fee : 0;
  return { lines: priced, subtotal, deliveryFee: delivery, total: subtotal + delivery };
}
