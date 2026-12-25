// Animation « ajout au panier » : la photo vole en arc jusqu'au bouton panier, puis éclat.

const COWRIE = `<svg viewBox="0 0 40 56" width="100%" aria-hidden="true">
  <defs><radialGradient id="cw" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#fffaf0"/><stop offset=".55" stop-color="#efe1c6"/><stop offset="1" stop-color="#c9ab7c"/></radialGradient></defs>
  <ellipse cx="20" cy="28" rx="17" ry="25" fill="url(#cw)"/>
  <path d="M20 8 C15.5 18 15.5 38 20 48 C22.5 38 22.5 18 20 8Z" fill="#3a2a1c"/>
  <path d="M17.6 14h3.6M17 19h4.8M16.8 24h5.2M16.8 29h5.2M16.8 34h5.2M17 39h4.8M17.6 43h3.6" stroke="#efe1c6" stroke-width="1.6" stroke-linecap="round"/>
</svg>`;

const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

function cartTarget(): HTMLElement | null {
  // Le bouton panier visible (en-tête)
  return document.querySelector<HTMLElement>(".cart-btn");
}

export function burstAt(el: HTMLElement) {
  const r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  const n = 18;
  for (let i = 0; i < n; i++) {
    const c = document.createElement("span");
    c.className = "cowrie-p";
    c.innerHTML = COWRIE;
    const size = 16 + Math.random() * 14;
    Object.assign(c.style, { width: `${size}px`, left: `${cx - size / 2}px`, top: `${cy - size * .7}px` });
    document.body.appendChild(c);
    const a = (i / n) * Math.PI * 2 + Math.random() * .4, d = 60 + Math.random() * 60;
    const x = Math.cos(a) * d, y = Math.sin(a) * d * .8 + 10, rot = (Math.random() - .5) * 540;
    c.animate([
      { transform: "translate(0,0) scale(.3) rotate(0deg)", opacity: 0 },
      { transform: `translate(${x * .7}px,${y * .7 - 12}px) scale(1.1) rotate(${rot * .6}deg)`, opacity: 1, offset: .35 },
      { transform: `translate(${x}px,${y + 26}px) scale(.8) rotate(${rot}deg)`, opacity: 0 },
    ], { duration: 820 + Math.random() * 320, easing: "cubic-bezier(.2,.7,.3,1)" }).finished.then(() => c.remove());
  }
  // Onde + rebond du bouton
  const ring = document.createElement("span");
  ring.className = "cart-ring";
  Object.assign(ring.style, { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` });
  document.body.appendChild(ring);
  ring.animate([{ transform: "scale(1)", opacity: .7 }, { transform: "scale(1.9)", opacity: 0 }], { duration: 650, easing: "ease-out" }).finished.then(() => ring.remove());
  el.animate([{ transform: "scale(1)" }, { transform: "scale(1.16)" }, { transform: "scale(.96)" }, { transform: "scale(1)" }], { duration: 520, easing: "cubic-bezier(.3,1.6,.5,1)" });
}

/** Fait voler `src` depuis `from` jusqu'au panier. `done` est appelé à l'arrivée. */
export function flyToCart(src: string, from: DOMRect, done?: () => void) {
  const target = cartTarget();
  if (!target || reduced()) { done?.(); if (target && !reduced()) burstAt(target); return; }
  const t = target.getBoundingClientRect();
  const w = Math.min(from.width, 220), h = w * 1.25;
  const x0 = from.left + from.width / 2 - w / 2, y0 = from.top + from.height / 2 - h / 2;
  const dx = t.left + t.width / 2 - (x0 + w / 2), dy = t.top + t.height / 2 - (y0 + h / 2);

  // Deux couches : X linéaire + Y accéléré = trajectoire en arc
  const outer = document.createElement("div"), inner = document.createElement("div");
  outer.className = "fly"; inner.className = "fly-in";
  Object.assign(outer.style, { left: `${x0}px`, top: `${y0}px`, width: `${w}px`, height: `${h}px` });
  inner.style.backgroundImage = `url("${src}")`;
  outer.appendChild(inner); document.body.appendChild(outer);

  const dur = 680;
  outer.animate([{ transform: "translateX(0)" }, { transform: `translateX(${dx}px)` }], { duration: dur, easing: "cubic-bezier(.45,0,.55,1)", fill: "forwards" });
  inner.animate([
    { transform: "translateY(0) scale(1) rotate(0deg)", borderRadius: "14px", opacity: 1 },
    { transform: `translateY(${Math.min(-60, dy * .3 - 80)}px) scale(.7) rotate(-8deg)`, borderRadius: "30%", opacity: 1, offset: .35 },
    { transform: `translateY(${dy}px) scale(.12) rotate(14deg)`, borderRadius: "50%", opacity: .9 },
  ], { duration: dur, easing: "cubic-bezier(.5,0,.75,0)", fill: "forwards" }).finished.then(() => {
    outer.remove(); burstAt(target); done?.();
  });
}
