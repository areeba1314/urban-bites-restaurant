import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";

import { Field } from "@/components/site/ReservationSection";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { contactSchema, type ContactMessage } from "@/lib/contact";

const fieldClass = "rounded-xl border-input bg-secondary/60 px-4 text-base focus-visible:ring-primary";

export function ContactForm() {
  const { register, handleSubmit: submit, reset, formState: { errors } } = useForm<ContactMessage>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", message: "" },
  });

  // Demo only: nothing is sent. Connect an email service here later.
  const onSubmit = (data: ContactMessage) => {
    toast.success(`Thanks, ${data.name.split(" ")[0]}! Your message looks good.`, {
      description: "This is a demo form — no message was sent to the restaurant.",
    });
    reset();
  };

  return (
    <form
      onSubmit={submit(onSubmit, () => toast.error("Please fix the highlighted fields."))}
      noValidate
      className="grid gap-5 rounded-3xl border border-border bg-card p-6 shadow-card sm:p-8"
    >
      <h2 className="text-3xl font-semibold">Send us a message</h2>
      <Field label="Your name" htmlFor="c-name" error={errors.name?.message}>
        <Input id="c-name" autoComplete="name" className={`h-12 ${fieldClass}`} {...register("name")} />
      </Field>
      <Field label="Email" htmlFor="c-email" error={errors.email?.message}>
        <Input id="c-email" type="email" autoComplete="email" className={`h-12 ${fieldClass}`} {...register("email")} />
      </Field>
      <Field label="Message" htmlFor="c-message" error={errors.message?.message}>
        <Textarea id="c-message" rows={5} className={`py-3 ${fieldClass}`} {...register("message")} />
      </Field>
      <Button type="submit" variant="hero" size="xl">Send Message</Button>
      <p className="text-center text-xs text-muted-foreground">Demonstration form — messages are not sent anywhere.</p>
    </form>
  );
}
