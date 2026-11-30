import heroFood from "@/assets/hero-food.jpg";

type Props = { eyebrow: string; title: string; description: string; image?: string };

/** Banner at the top of every inner page. */
export function PageHeader({ eyebrow, title, description, image = heroFood }: Props) {
  return (
    <section className="relative isolate overflow-hidden pt-36 pb-20 sm:pt-44 sm:pb-24">
      <img src={image} alt="" aria-hidden className="absolute inset-0 -z-20 h-full w-full object-cover opacity-40" />
      <div className="absolute inset-0 -z-10 bg-hero-overlay" />
      <div className="absolute inset-0 -z-10 bg-fade-bottom" />
      <div className="container-page max-w-3xl text-center">
        <p className="eyebrow animate-fade-up">{eyebrow}</p>
        <h1 className="mt-4 animate-fade-up text-5xl font-semibold leading-tight [animation-delay:120ms] sm:text-6xl">{title}</h1>
        <p className="mx-auto mt-5 max-w-xl animate-fade-up text-lg text-foreground/80 [animation-delay:240ms]">{description}</p>
      </div>
    </section>
  );
}
