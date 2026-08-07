export function AmbientGlow({
  variant = "cyan",
  className = "",
}: {
  variant?: "cyan" | "violet" | "mixed";
  className?: string;
}) {
  const gradients: Record<string, string> = {
    cyan: "radial-gradient(circle, rgba(0,217,245,0.55) 0%, rgba(0,217,245,0.12) 45%, transparent 72%)",
    violet:
      "radial-gradient(circle, rgba(139,45,255,0.5) 0%, rgba(139,45,255,0.12) 45%, transparent 72%)",
    mixed:
      "radial-gradient(circle, rgba(0,217,245,0.5) 0%, rgba(139,45,255,0.3) 50%, transparent 75%)",
  };

  return (
    <div
      aria-hidden
      className={`glow-blob animate-drift opacity-30 ${className}`}
      style={{ background: gradients[variant] }}
    />
  );
}
