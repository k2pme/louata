/** Citation qui s'éclaire mot à mot au scroll (voir ScrollFx, data-sd="words"). */
export default function Words({ text, className = "man-quote", style }: { text: string; className?: string; style?: React.CSSProperties }) {
  const w = text.trim().split(/\s+/);
  return (
    <p className={className} data-sd="words" style={style} aria-label={text}>
      {w.map((x, i) => <span key={i} aria-hidden="true"><span className="w">{x}</span>{i < w.length - 1 ? " " : ""}</span>)}
    </p>
  );
}
