export function CSSFallbackBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[-1] pointer-events-none overflow-hidden"
      style={{ background: "#050508" }}
    >
      <div className="css-orb orb-1" />
      <div className="css-orb orb-2" />
      <div className="css-orb orb-3" />
      <div className="css-grid-lines" />
    </div>
  );
}
