import { z } from "zod";
import { MAX_QTY } from "@/lib/cart";

export const checkoutSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(80, "Name is too long"),
  phone: z
    .string()
    .trim()
    .regex(/^(\+92|0)3\d{2}[- ]?\d{7}$/, "Enter a valid Pakistani mobile number, e.g. 0300 1234567")
    .or(z.string().trim().regex(/^(\+92|0)3\d{9}$/)),
  email: z.string().trim().email("Please enter a valid email").max(255),
  address: z.string().trim().min(10, "Please enter your complete address").max(300, "Address is too long"),
  area: z.string().trim().min(2, "Please enter your area").max(80, "Area is too long"),
  instructions: z.string().trim().max(300, "Instructions are too long").optional().or(z.literal("")),
  paymentMethod: z.literal("cash_on_delivery"),
});
export type CheckoutDetails = z.infer<typeof checkoutSchema>;

export const placeOrderSchema = z.object({
  details: checkoutSchema,
  items: z
    .array(z.object({ id: z.string().min(1).max(60), quantity: z.number().int().min(1).max(MAX_QTY) }))
    .min(1, "Your cart is empty")
    .max(30),
});
export type PlaceOrderInput = z.infer<typeof placeOrderSchema>;
