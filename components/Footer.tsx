import Link from "next/link";
import NkIcon from "./NkIcon";
import { NAV } from "@/lib/nav";
import { BRAND, WA_LINK } from "@/lib/data";

export default function Footer() {
  return (
    <footer>
      <div className="foot-giant" data-sd="end" aria-hidden="true"><span>{BRAND.name}</span></div>
      <div className="wrap">
        <div className="foot">
          <div>
            <div className="logo"><NkIcon size={15} />{BRAND.name}</div>
            <p style={{ maxWidth: "28rem" }}>{BRAND.slogan} {BRAND.city}, {BRAND.country}.</p>
            <p style={{ marginTop: ".6rem", color: "#d7cbb9" }}>{BRAND.address}</p>
          </div>
          <div><h4>Explorer</h4><ul>{NAV.map(([h, l]) => <li key={h}><Link href={h}>{l}</Link></li>)}</ul></div>
          <div><h4>Contact</h4><ul>
            <li><a href={WA_LINK} target="_blank" rel="noopener">WhatsApp · {BRAND.phone}</a></li>
            <li><a href={BRAND.instagram} target="_blank" rel="noopener">Instagram {BRAND.instagramHandle}</a></li>
            <li><span style={{ color: "#cfc8bd" }}>{BRAND.atelier}</span></li>
          </ul></div>
        </div>
        <div className="copy"><span>© {BRAND.name} — {BRAND.city}</span><span>Maquette proposée par <b style={{ color: "var(--sand)" }}>Clodlin MANTSILA</b></span></div>
      </div>
    </footer>
  );
}
