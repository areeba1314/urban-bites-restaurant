import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { MenuSection } from "@/components/site/MenuSection";

const title = "Menu — Urban Bites Karachi";
const description = "Burgers, wood-fired pizza, pasta and drinks with prices in PKR. Filter the Urban Bites menu by category.";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/menu" }],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHeader eyebrow="Our Menu" title="Made fresh, served bold" description="Hand-pressed burgers, wood-fired pizza, slow-simmered sauces and drinks worth staying for." />
      <MenuSection />
    </>
  );
}
