import { Fragment } from "react";
import { CONJ } from "@/lib/data";
import NkIcon from "./NkIcon";

export default function Marquee() {
  const words = CONJ.map(c => c.join(" "));
  return (
    <div className="marquee" data-sd="" aria-hidden="true">
      <div>{[...words, ...words, ...words].map((w, i) => <Fragment key={i}><span>{w}</span><span className="dot"><NkIcon size={18} /></span></Fragment>)}</div>
    </div>
  );
}
