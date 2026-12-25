"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { PRODUCTS, RATE_CAD } from "@/lib/data";

export type Currency = "XAF" | "CAD";
export type CartLine = { slug: string; size: string; qty: number };

type Store = {
  currency: Currency;
  setCurrency: (c: Currency) => void;
  fmt: (xaf: number) => string;
  cart: CartLine[];
  add: (slug: string, size: string, qty: number) => void;
  setQty: (i: number, qty: number) => void;
  remove: (i: number) => void;
  clear: () => void;
  count: number;
  subtotal: number;
  cartOpen: boolean;
  setCartOpen: (o: boolean) => void;
  toast: (t: string) => void;
};

const Ctx = createContext<Store | null>(null);
export const useStore = () => {
  const s = useContext(Ctx);
  if (!s) throw new Error("useStore hors de StoreProvider");
  return s;
};

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCur] = useState<Currency>("XAF");
  const [cart, setCart] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [msg, setMsg] = useState<{ t: string; on: boolean }>({ t: "", on: false });
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const loaded = useRef(false);

  // Restaure le panier et la devise (après l'hydratation pour éviter un décalage serveur/client).
  useEffect(() => {
    try {
      const c = localStorage.getItem("louata_cart");
      const cur = localStorage.getItem("louata_cur");
      if (c) {
        const raw = JSON.parse(c) as CartLine[];
        // Les services ne sont plus vendus en boutique : on retire les anciennes lignes du panier.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setCart(raw.filter(l => l && PRODUCTS.some(p => p.slug === l.slug)));
      }
      if (cur === "CAD" || cur === "XAF") setCur(cur);
    } catch {}
    loaded.current = true;
  }, []);
  useEffect(() => { if (loaded.current) localStorage.setItem("louata_cart", JSON.stringify(cart)); }, [cart]);

  const setCurrency = useCallback((c: Currency) => { setCur(c); localStorage.setItem("louata_cur", c); }, []);
  const fmt = useCallback((xaf: number) => currency === "XAF"
    ? new Intl.NumberFormat("fr-FR").format(xaf) + " FCFA"
    : new Intl.NumberFormat("fr-CA", { style: "currency", currency: "CAD" }).format(xaf / RATE_CAD), [currency]);

  const toast = useCallback((t: string) => {
    setMsg({ t, on: true });
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setMsg(m => ({ ...m, on: false })), 2600);
  }, []);

  const add = useCallback((slug: string, size: string, qty: number) => setCart(c => {
    const i = c.findIndex(l => l.slug === slug && l.size === size);
    if (i < 0) return [...c, { slug, size, qty }];
    const n = [...c]; n[i] = { ...n[i], qty: Math.min(10, n[i].qty + qty) }; return n;
  }), []);
  const setQty = useCallback((i: number, qty: number) => setCart(c => qty < 1 ? c.filter((_, k) => k !== i) : c.map((l, k) => k === i ? { ...l, qty: Math.min(10, qty) } : l)), []);
  const remove = useCallback((i: number) => setCart(c => c.filter((_, k) => k !== i)), []);
  const clear = useCallback(() => setCart([]), []);

  const count = cart.reduce((s, l) => s + l.qty, 0);
  const subtotal = cart.reduce((s, l) => s + (PRODUCTS.find(p => p.slug === l.slug)?.price ?? 0) * l.qty, 0);

  const value = useMemo(() => ({ currency, setCurrency, fmt, cart, add, setQty, remove, clear, count, subtotal, cartOpen, setCartOpen, toast }),
    [currency, setCurrency, fmt, cart, add, setQty, remove, clear, count, subtotal, cartOpen, toast]);

  return (
    <Ctx.Provider value={value}>
      {children}
      <div className={`toast${msg.on ? " on" : ""}`} role="status">{msg.t}</div>
    </Ctx.Provider>
  );
}

export function Price({ xaf, className = "price" }: { xaf: number; className?: string }) {
  const { fmt } = useStore();
  return <span className={className}>{fmt(xaf)}</span>;
}
