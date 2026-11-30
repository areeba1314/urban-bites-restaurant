import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80, "Name is too long"),
  email: z.string().trim().email("Please enter a valid email").max(255),
  phone: z
    .string()
    .trim()
    .max(20, "Phone number is too long")
    .regex(/^[+\d][\d\s-]{6,}$/, "Please enter a valid phone number")
    .optional()
    .or(z.literal("")),
  subject: z.string().trim().min(3, "Please add a subject").max(120, "Subject is too long"),
  message: z.string().trim().min(10, "Message should be at least 10 characters").max(1000, "Message is too long"),
});

export type ContactMessage = z.infer<typeof contactSchema>;
