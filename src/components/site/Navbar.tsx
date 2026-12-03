import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { navLinks, restaurant } from "@/data/restaurant";
import { CartDrawer } from "@/components/site/CartDrawer";
import { cn } from "@/lib/utils";

export function Logo() {
  return (
    <Link to="/" className="font-display text-2xl font-semibold tracking-tight text-foreground" aria-label={`${restaurant.name} — Home`}>
      Urban<span className="text-primary">Bites</span>
    </Link>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "border-b border-border bg-background/85 backdrop-blur-md" : "bg-transparent",
      )}
    >
      <nav aria-label="Main" className="container-page flex h-18 items-center justify-between py-4">
        <Logo />

        <ul className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                activeOptions={{ exact: true }}
                activeProps={{ className: "text-primary", "aria-current": "page" }}
                inactiveProps={{ className: "text-foreground/80 hover:text-foreground" }}
                className="group relative text-sm font-medium transition-colors"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-primary transition-all duration-300 group-hover:w-full group-data-[status=active]:w-full" />
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
        <CartDrawer />
        <div className="hidden lg:block">
          <Button asChild variant="hero" size="sm" className="rounded-full px-5">
            <Link to="/reservations">Book a Table</Link>
          </Button>
        </div>

        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu">
              <Menu />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-72 border-border bg-background">
            <SheetTitle className="font-display text-2xl">
              Urban<span className="text-primary">Bites</span>
            </SheetTitle>
            <ul className="mt-8 flex flex-col gap-1">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <SheetClose asChild>
                    <Link
                      to={link.to}
                      activeOptions={{ exact: true }}
                      activeProps={{ className: "bg-accent text-primary", "aria-current": "page" }}
                      className="block rounded-md px-3 py-3 text-lg font-medium transition-colors hover:bg-accent hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </SheetClose>
                </li>
              ))}
            </ul>
            <SheetClose asChild>
              <Button asChild variant="hero" size="lg" className="mt-6 w-full rounded-full">
                <Link to="/reservations">Book a Table</Link>
              </Button>
            </SheetClose>
          </SheetContent>
        </Sheet>
        </div>
      </nav>
    </header>
  );
}
