export function Wordmark({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className="wordmark">
      <img
        src="/logo.png"
        alt=""
        width={inverted ? 64 : 44}
        height={inverted ? 64 : 44}
        className={`wordmark__logo${inverted ? " wordmark__logo--lg" : ""}`}
      />
      <span className="wordmark__stack">
        <span
          className="wordmark__text"
          style={inverted ? { color: "#FFFFFF" } : undefined}
        >
          Al Riwaaq Girls Hostel
        </span>
        <span
          className="wordmark__sub"
          style={inverted ? { color: "#B4D1D1" } : undefined}
        >
          6-C Faisal Garden &middot; Opp. UMT Lahore
        </span>
      </span>
    </span>
  );
}
