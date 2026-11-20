import { cn } from "@/lib/format";

export function Tagline({
  tone = "light",
  className
}: {
  tone?: "light" | "dark" | "cyan";
  className?: string;
}) {
  const first = tone === "dark" ? "text-white" : "text-brand-navy";
  const second = tone === "dark" ? "text-white" : "text-brand-navy";

  return (
    <p className={cn("text-[0.78rem] font-semibold leading-[1.05] tracking-[-0.015em]", className)}>
      <span className={cn("block", first)}>
        <span className={tone === "dark" ? "text-brand-yellow" : undefined}>Beyond</span> Every
      </span>
      <span className={cn("block", second)}>Connection</span>
    </p>
  );
}
