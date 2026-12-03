import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";

import { Field } from "@/components/site/ReservationSection";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { contactSchema, type ContactMessage } from "@/lib/contact";
import { submitEnquiry } from "@/lib/contact.functions";

const fieldClass = "rounded-xl border-input bg-secondary/60 px-4 text-base focus-visible:ring-primary";

export function ContactForm() {
  const send = useServerFn(submitEnquiry);
  const [status, setStatus] = useState<{ kind: "success" | "error"; text: string } | null>(null);
  const { register, handleSubmit: submit, reset, formState: { errors, isSubmitting } } = useForm<ContactMessage>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", phone: "", subject: "", message: "" },
  });

  const onSubmit = async (data: ContactMessage) => {
    setStatus(null);
    try {
      const result = await send({ data });
      if (!result.ok) {
        setStatus({ kind: "error", text: result.error });
        return;
      }
      setStatus({ kind: "success", text: `Thanks, ${data.name.split(" ")[0]}! Your message has been received.` });
      reset();
    } catch {
      setStatus({ kind: "error", text: "Your message could not be sent. Please check your connection and try again." });
    }
  };

  return (
    <form
      onSubmit={submit(onSubmit, () => toast.error("Please fix the highlighted fields."))}
      noValidate
      className="grid gap-5 rounded-3xl border border-border bg-card p-6 shadow-card sm:p-8"
    >
      <h2 className="text-3xl font-semibold">Send us a message</h2>
      <Field label="Full name" htmlFor="c-name" error={errors.name?.message}>
        <Input id="c-name" autoComplete="name" className={`h-12 ${fieldClass}`} {...register("name")} />
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Email address" htmlFor="c-email" error={errors.email?.message}>
          <Input id="c-email" type="email" autoComplete="email" className={`h-12 ${fieldClass}`} {...register("email")} />
        </Field>
        <Field label="Phone number (optional)" htmlFor="c-phone" error={errors.phone?.message}>
          <Input id="c-phone" type="tel" autoComplete="tel" className={`h-12 ${fieldClass}`} {...register("phone")} />
        </Field>
      </div>
      <Field label="Subject" htmlFor="c-subject" error={errors.subject?.message}>
        <Input id="c-subject" className={`h-12 ${fieldClass}`} {...register("subject")} />
      </Field>
      <Field label="Message" htmlFor="c-message" error={errors.message?.message}>
        <Textarea id="c-message" rows={5} className={`py-3 ${fieldClass}`} {...register("message")} />
      </Field>
      {status && (
        <p
          role={status.kind === "error" ? "alert" : "status"}
          className={status.kind === "error" ? "rounded-xl border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive" : "rounded-xl border border-primary/50 bg-primary/10 p-3 text-sm"}
        >
          {status.text}
        </p>
      )}
      <Button type="submit" variant="hero" size="xl" disabled={isSubmitting}>{isSubmitting ? "Sending…" : "Send Message"}</Button>
    </form>
  );
}
