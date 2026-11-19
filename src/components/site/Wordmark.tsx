export default function Wordmark({ size = "md" }: { size?: "md" | "sm" }) {
  return (
    <span
      className={`font-heading font-bold tracking-[0.06em] text-brand-green ${
        size === "md" ? "text-[22px] md:text-[26px]" : "text-[20px]"
      }`}
    >
      codetastic
    </span>
  );
}
