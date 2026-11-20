import type { ReactNode } from "react";
import { cn } from "@/lib/format";
import { Icon } from "@/components/ui/icon";

export function AccordionItem({
  question,
  children,
  className
}: {
  question: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <details className={cn("group border-b border-brand-navy/10", className)}>
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-5 py-4 text-left text-[0.95rem] font-medium text-brand-navy transition-colors hover:text-brand-blue-strong [&::-webkit-details-marker]:hidden">
        <span className="text-pretty">{question}</span>
        <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-brand-navy/10 bg-white text-brand-navy transition-transform group-open:rotate-180">
          <Icon name="chevron-down" className="size-4" />
        </span>
      </summary>
      <div className="max-w-2xl pb-5 pr-10 text-sm leading-6 text-brand-slate">{children}</div>
    </details>
  );
}
