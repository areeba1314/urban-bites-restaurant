import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { Gallery } from "@/components/site/Gallery";

const title = "Gallery — Urban Bites Karachi";
const description = "Photos of Urban Bites burgers, pizza, pasta, drinks and our warm dining room. Click any photo to enlarge it.";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHeader eyebrow="Gallery" title="A feast for the eyes" description="Our dishes, drinks and dining room. Click any photo to see it up close." />
      <Gallery />
    </>
  );
}
