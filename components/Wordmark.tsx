export function Wordmark({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className="wordmark">
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        aria-hidden="true"
        focusable="false"
      >
        <rect
          width="36"
          height="36"
          rx="9"
          fill={inverted ? "#FFFFFF" : "#0E4D4E"}
        />
        <path
          d="M10 25V16.5l8-6.5 8 6.5V25a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 10 25Z"
          fill="none"
          stroke={inverted ? "#0E4D4E" : "#FFFFFF"}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <rect x="15.5" y="18.5" width="5" height="8" rx="1" fill="#E07A48" />
      </svg>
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
