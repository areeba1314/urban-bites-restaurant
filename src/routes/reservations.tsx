import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { ReservationSection } from "@/components/site/ReservationSection";

const title = "Book a Table — Urban Bites Karachi";
const description = "Request a table at Urban Bites for up to 12 guests. Demo reservation form with date, time and party size.";

export const Route = createFileRoute("/reservations")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/reservations" }],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHeader eyebrow="Reservations" title="Book your table" description="Pick a date, time and party size. This is a demonstration form, so no booking is sent yet." />
      <ReservationSection />
    </>
  );
}
