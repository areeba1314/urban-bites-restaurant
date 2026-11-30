import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { MapPin } from "lucide-react";
import { ContactForm } from "@/components/site/ContactForm";
import { ContactSection } from "@/components/site/ContactSection";

const title = "Contact Us — Urban Bites Karachi";
const description = "Urban Bites address, phone, email and opening hours (demo details), plus a contact form.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHeader eyebrow="Contact Us" title="Get in touch" description="Questions, feedback or event enquiries? Reach us below. Contact details shown are demo data." />
      <ContactSection />
      <section className="pb-24">
        <div className="container-page grid gap-6 lg:grid-cols-2">
          <ContactForm />
          <div className="flex flex-col items-center justify-center gap-4 rounded-3xl border border-dashed border-border bg-card p-10 text-center">
            <MapPin className="size-10 text-primary" />
            <h2 className="text-3xl font-semibold">Location map</h2>
            <p className="max-w-sm text-muted-foreground">
              A map will appear here once the restaurant&apos;s real address is confirmed. The address above is demo data.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
