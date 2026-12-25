import { Fragment } from "react";
import Image from "next/image";
import { BRAND, CONJ } from "@/lib/data";

const WORDS = [BRAND.promise, ...CONJ.map(c => c.join(" ")), "Made in Congo", "Brazzaville"];

export default function Marquee() {
  return (
    <div className="marquee" data-sd="" aria-hidden="true">
      <div>
        {[...WORDS, ...WORDS].map((w, i) => (
          <Fragment key={i}>
            <span>{w}</span>
            <span className="m-logo">
              <Image src="/brand/logo-louata-mot-terracotta.png" alt="" width={908} height={272} />
            </span>
          </Fragment>
        ))}
      </div>
    </div>
  );
}
