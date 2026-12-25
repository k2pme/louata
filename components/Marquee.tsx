import { Fragment } from "react";
import { BRAND, CONJ } from "@/lib/data";
import ProgressiveImage from "./ProgressiveImage";

const WORDS = [BRAND.promise, ...CONJ.map(c => c.join(" ")), "Made in Congo", "Brazzaville"];

export default function Marquee() {
  return (
    <div className="marquee" data-sd="" aria-hidden="true">
      <div>
        {[...WORDS, ...WORDS].map((w, i) => (
          <Fragment key={i}>
            <span>{w}</span>
            <span className="m-logo">
              <ProgressiveImage src="/brand/logo-louata-mot-terracotta.png" alt="" width={77} height={23} />
            </span>
          </Fragment>
        ))}
      </div>
    </div>
  );
}
