// Logotype as SVG so the brand green is a graphic, not body text (WCAG logotype exception).
// Scales with CSS height; the viewBox keeps the aspect ratio (150:26).
export default function Wordmark({ size = "md" }: { size?: "md" | "sm" }) {
  const heightClass = size === "md" ? "h-5 md:h-[26px]" : "h-5";
  return (
    <svg
      role="img"
      aria-label="codetastic"
      viewBox="0 0 150 26"
      className={`block w-auto shrink-0 ${heightClass}`}
      style={{ aspectRatio: "150 / 26" }}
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
