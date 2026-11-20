import type { ReactNode } from "react";
import { cn } from "@/lib/format";

export function Container({
  children,
  className,
  as: Tag = "div"
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "header" | "footer" | "nav" | "article" | "main";
}) {
  return <Tag className={cn("container-page", className)}>{children}</Tag>;
}
