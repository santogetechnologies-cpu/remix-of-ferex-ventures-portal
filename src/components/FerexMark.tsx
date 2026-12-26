export function FerexMark({
  className = "size-9",
  inverted = false,
}: {
  className?: string;
  inverted?: boolean;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      className={className}
      aria-hidden="true"
    >
      <rect
        width="64"
        height="64"
        rx="14"
        fill={inverted ? "rgba(255,255,255,0.14)" : "var(--primary)"}
        stroke={inverted ? "rgba(255,255,255,0.28)" : "none"}
        strokeWidth={inverted ? "1.5" : "0"}
      />
      <path
        d="M17 15h30v8.5H27.5v8.2H43v8.2H27.5V49H17V15Z"
        fill={inverted ? "#FFFFFF" : "#FCF6F8"}
      />
      <circle cx="46.5" cy="45.5" r="4.5" fill={inverted ? "#F3C4D4" : "#C9406E"} />
    </svg>
  );
}
