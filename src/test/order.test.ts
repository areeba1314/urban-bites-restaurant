import { describe, expect, it } from "vitest";
import { priceCart } from "@/lib/cart";
import { checkoutSchema } from "@/lib/order";

describe("cart totals", () => {
  it("adds item prices times quantity plus the delivery charge", () => {
    const t = priceCart([{ id: "smoky-truffle-burger", quantity: 2 }, { id: "iced-caramel-latte", quantity: 1 }], 200);
    expect(t.subtotal).toBe(1890 * 2 + 750);
    expect(t.deliveryFee).toBe(200);
    expect(t.total).toBe(1890 * 2 + 750 + 200);
  });
  it("charges no delivery for an empty cart", () => {
    expect(priceCart([], 200).total).toBe(0);
  });
  it("ignores unknown items", () => {
    expect(priceCart([{ id: "fake", quantity: 3 }], 200).lines).toHaveLength(0);
  });
});

describe("checkout rules", () => {
  const valid = { name: "Ali Raza", phone: "0300 1234567", email: "ali@example.com", address: "House 12, Street 4, Block B", area: "Gulberg", paymentMethod: "cash_on_delivery" as const };
  it("accepts complete details", () => {
    expect(checkoutSchema.safeParse(valid).success).toBe(true);
  });
  it("rejects a bad phone number", () => {
    expect(checkoutSchema.safeParse({ ...valid, phone: "12" }).success).toBe(false);
  });
  it("rejects an invalid email", () => {
    expect(checkoutSchema.safeParse({ ...valid, email: "x@" }).success).toBe(false);
  });
  it("requires an area", () => {
    expect(checkoutSchema.safeParse({ ...valid, area: "" }).success).toBe(false);
  });
});
