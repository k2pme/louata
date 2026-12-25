import Image from "next/image";
import Link from "next/link";
import { NAV } from "@/lib/nav";
import { BRAND, WA_LINK } from "@/lib/data";

export default function Footer() {
  return (
    <footer>
      <div className="foot-giant" data-sd="end" aria-hidden="true">
        <Image src="/brand/logo-louata-mot-clair.png" alt="" width={908} height={272} />
      </div>
      <div className="wrap">
        <div className="foot">
          <div>
            <div className="logo"><Image src="/brand/logo-louata-clair.png" alt={`${BRAND.name} — ${BRAND.promise}`} width={916} height={344} /></div>
            <p style={{ maxWidth: "28rem" }}>{BRAND.slogan} {BRAND.city}, {BRAND.country}.</p>
            <p style={{ marginTop: ".6rem", color: "var(--cream)" }}>{BRAND.address}</p>
          </div>
          <div><h4>Explorer</h4><ul>{NAV.map(([h, l]) => <li key={h}><Link href={h}>{l}</Link></li>)}</ul></div>
          <div><h4>Contact</h4><ul>
            <li><a href={WA_LINK} target="_blank" rel="noopener">WhatsApp · {BRAND.phone}</a></li>
            <li><a href={BRAND.instagram} target="_blank" rel="noopener">Instagram {BRAND.instagramHandle}</a></li>
            <li><a href={BRAND.facebook} target="_blank" rel="noopener">Facebook Louata</a></li>
            <li><span style={{ color: "var(--cream-2)" }}>{BRAND.atelier}</span></li>
          </ul></div>
        </div>
        <div className="copy"><span>© {BRAND.name} — {BRAND.city}</span><span>Maquette proposée par <b style={{ color: "var(--sand)" }}>Clodlin MANTSILA</b></span></div>
      </div>
    </footer>
  );
}
