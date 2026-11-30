import { createServerFn } from "@tanstack/react-start";
import { contactSchema } from "@/lib/contact";
import { saveEnquiry } from "@/lib/contact.server";

export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator((d) => contactSchema.parse(d))
  .handler(async ({ data }) => saveEnquiry(data));
