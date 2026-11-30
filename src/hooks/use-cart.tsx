import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { MAX_QTY, priceCart, type CartLine } from "@/lib/cart";

const KEY = "urban-bites-cart";

type CartContextValue = {
  lines: CartLine[];
  count: number;
  totals: ReturnType<typeof priceCart>;
  add: (id: string) => void;
  setQuantity: (id: string, quantity: number) => void;
  remove: (id: string) => void;
  clear: () => void;
  open: boolean;
  setOpen: (open: boolean) => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) ?? "[]") as CartLine[];
      if (Array.isArray(saved)) setLines(saved.filter((l) => typeof l.id === "string" && l.quantity > 0));
    } catch {
      /* ignore broken saved cart */
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem(KEY, JSON.stringify(lines));
  }, [lines, loaded]);

  const add = useCallback((id: string) => {
    setLines((prev) => {
      const found = prev.find((l) => l.id === id);
      if (found) return prev.map((l) => (l.id === id ? { ...l, quantity: Math.min(l.quantity + 1, MAX_QTY) } : l));
      return [...prev, { id, quantity: 1 }];
    });
  }, []);
  const setQuantity = useCallback((id: string, quantity: number) => {
    setLines((prev) =>
      quantity < 1 ? prev.filter((l) => l.id !== id) : prev.map((l) => (l.id === id ? { ...l, quantity: Math.min(quantity, MAX_QTY) } : l)),
    );
  }, []);
  const remove = useCallback((id: string) => setLines((prev) => prev.filter((l) => l.id !== id)), []);
  const clear = useCallback(() => setLines([]), []);

  const value = useMemo(() => {
    const totals = priceCart(lines);
    return { lines, count: totals.lines.reduce((n, l) => n + l.quantity, 0), totals, add, setQuantity, remove, clear, open, setOpen };
  }, [lines, add, setQuantity, remove, clear, open]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
