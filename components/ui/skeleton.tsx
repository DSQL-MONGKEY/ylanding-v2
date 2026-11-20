import { cn } from "@/lib/format";

export function Skeleton({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cn("skeleton block rounded-xl", className)} />;
}
