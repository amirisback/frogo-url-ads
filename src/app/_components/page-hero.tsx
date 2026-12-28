import type { ReactNode } from "react";

interface PageHeroProps {
  title: string;
  subtitle: string;
  illustration: ReactNode;
}

export function PageHero({ title, subtitle, illustration }: PageHeroProps) {
  return (
    <section className="overflow-hidden bg-pond text-pond-foreground">
      <div className="mx-auto grid max-w-7xl items-end gap-6 px-4 pt-12 sm:px-6 md:grid-cols-[1fr_minmax(0,26rem)] md:gap-10 lg:px-8 lg:pt-14">
        <div className="md:self-center md:pb-12">
          <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-pond-muted sm:text-lg">
            {subtitle}
          </p>
        </div>
        <div className="mx-auto w-full max-w-xs md:max-w-none">
          {illustration}
        </div>
      </div>
    </section>
  );
}
