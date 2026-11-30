import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { placeOrderSchema } from "@/lib/order";
import { createOrder, findOrderSummary } from "@/lib/orders.server";

export const placeOrder = createServerFn({ method: "POST" })
  .inputValidator((d) => placeOrderSchema.parse(d))
  .handler(async ({ data }) => createOrder(data));

export const getOrderSummary = createServerFn({ method: "GET" })
  .inputValidator((d) => z.object({ orderNumber: z.string().regex(/^UB-[A-Z0-9]{8}$/) }).parse(d))
  .handler(async ({ data }) => findOrderSummary(data.orderNumber));
