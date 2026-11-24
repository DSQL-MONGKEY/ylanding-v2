import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { CoverVisual } from "@/components/ui/cover-visual";

export function CtaBand({
  title,
  description,
  primary,
  secondary
}: {
  title: string;
  description: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section className="bg-brand-canvas py-16 sm:py-20">
      <Container>
        <div className="glass-light relative overflow-hidden rounded-[2rem] px-6 py-10 text-brand-navy sm:px-10 sm:py-12 lg:flex lg:items-center lg:justify-between lg:gap-12">
          <span className="absolute left-0 top-0 h-full w-1 bg-brand-yellow" aria-hidden="true" />
          <CoverVisual
            variant="corner"
            className="absolute -bottom-28 -right-20 hidden h-[20rem] w-[20rem] opacity-30 sm:block"
          />
          <div className="relative max-w-2xl">
            <h2 className="text-balance text-[clamp(1.8rem,3.5vw,2.8rem)] font-semibold leading-[1.08] tracking-[-0.045em]">
              {title}
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-6 text-brand-slate sm:text-base">
              {description}
            </p>
          </div>
          <div className="relative mt-7 flex flex-wrap gap-3 lg:mt-0 lg:shrink-0">
            <ButtonLink href={primary.href} size="md" icon="arrow-right">
              {primary.label}
            </ButtonLink>
            {secondary ? (
              <ButtonLink href={secondary.href} variant="outline" size="md">
                {secondary.label}
              </ButtonLink>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
