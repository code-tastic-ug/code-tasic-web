// Logotype as SVG so the brand green is a graphic, not body text (WCAG logotype exception).
export default function Wordmark({ size = "md" }: { size?: "md" | "sm" }) {
  const height = size === "md" ? 26 : 20;
  return (
    <svg
      role="img"
      aria-label="codetastic"
      viewBox="0 0 150 26"
      height={height}
      width={height * (150 / 26)}
      className="block shrink-0"
    >
      <text
        x="0"
        y="21"
        fill="#62CD92"
        fontFamily="var(--font-heading), sans-serif"
        fontWeight="700"
        fontSize="24"
        letterSpacing="1.4"
      >
        codetastic
      </text>
    </svg>
  );
}
