import type { Metadata } from "next";
import { getCurrentDictionary } from "@/lib/i18n-server";
import { generatePageSeo } from "@/lib/seo";
import { AD_FORMATS, VARIANT_FAMILIES } from "@/data/ecosystem";
import { SectionHeading } from "@/app/_components/section-heading";
import { FormatsCatalogClient } from "./formats-catalog-client";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dict } = await getCurrentDictionary();
  return generatePageSeo({
    title: dict.formats.metaTitle,
    description: dict.formats.metaDescription,
    locale,
    pathname: "/formats",
  });
}

export default async function FormatsPage() {
  const { dict } = await getCurrentDictionary();

  return (
    <main className="flex-1 bg-background">
      <section className="border-b border-border bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <p className="text-xs font-semibold tracking-wider text-primary uppercase">
            {dict.formats.eyebrow}
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {dict.formats.title}
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted-foreground">
            {dict.formats.subtitle}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <FormatsCatalogClient
          formats={AD_FORMATS}
          labels={{
            all: dict.formats.filterAll,
            core: dict.formats.filterCore,
            marketplace: dict.formats.filterMarketplace,
            appPromo: dict.formats.filterAppPromo,
            socialVideo: dict.formats.filterSocialVideo,
            resultCount: dict.formats.resultCount,
            supportedOn: dict.formats.supportedOn,
          }}
        />
      </section>

      <section className="border-t border-border bg-surface py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title={dict.formats.variantsHeading} />
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {VARIANT_FAMILIES.map((family) => (
              <article
                key={family.id}
                className="rounded-2xl border border-border bg-card p-6"
              >
                <h3 className="text-lg font-semibold text-foreground">
                  {family.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {family.supportedFor}
                </p>

                <div className="mt-5">
                  <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                    {dict.formats.editorialLabel}
                  </p>
                  <ul className="mt-2 space-y-1.5 font-mono text-xs text-foreground">
                    {family.editorial.map((item) => (
                      <li
                        key={item}
                        className="rounded-md bg-surface px-2.5 py-1.5"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5">
                  <p className="text-xs font-semibold tracking-wider text-emerald uppercase">
                    {dict.formats.playableLabel}
                  </p>
                  <ul className="mt-2 space-y-1.5 font-mono text-xs text-emerald-foreground">
                    {family.playable.map((item) => (
                      <li
                        key={item}
                        className="rounded-md bg-emerald-soft px-2.5 py-1.5"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
