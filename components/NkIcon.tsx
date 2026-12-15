export default function NkIcon({ size = 18 }: { size?: number }) {
  return (
    <span aria-hidden="true" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: size, height: size, borderRadius: "50%", background: "var(--gold)", color: "#1b140e", fontFamily: "var(--display)", fontWeight: 900, fontSize: size * 0.52, lineHeight: 1, flex: "0 0 auto" }}>L</span>
  );
}
