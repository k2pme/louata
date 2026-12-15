"use client";

import { useStore } from "./Store";

export default function Notify() {
  const { toast } = useStore();
  return (
    <form className="notify" onSubmit={e => { e.preventDefault(); e.currentTarget.reset(); toast("Merci ! Nous vous recontacterons très vite."); }}>
      <input type="email" required placeholder="Votre e-mail" aria-label="E-mail" />
      <button className="btn btn-dark" type="submit">M&apos;avertir</button>
    </form>
  );
}
