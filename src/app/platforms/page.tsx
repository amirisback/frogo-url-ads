import type { Metadata } from "next";
import { getCurrentDictionary } from "@/lib/i18n-server";
import {
  generateBreadcrumbJsonLd,
  generatePageSeo,
  generateSdkSourceJsonLd,
} from "@/lib/seo";
import { JsonLd } from "@/app/_components/json-ld";
import { PageHero } from "@/app/_components/page-hero";
import { PlatformsScene } from "@/app/_components/illustrations/scenes";
import { PLATFORM_COMPARISON_ROWS, SDK_PLATFORMS } from "@/data/ecosystem";
import { PlatformCard } from "@/app/_components/platform-card";
import { CodeSnippetTabs } from "@/app/_components/code-snippet-tabs";
import { SectionHeading } from "@/app/_components/section-heading";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dict } = await getCurrentDictionary();
  return generatePageSeo({
    title: dict.platforms.metaTitle,
    description: dict.platforms.metaDescription,
    locale,
    pathname: "/platforms",
  });
}

export default async function PlatformsPage() {
  const { dict } = await getCurrentDictionary();

  return (
    <main className="flex-1 bg-background">
      <JsonLd
        data={[
          ...SDK_PLATFORMS.map(generateSdkSourceJsonLd),
          generateBreadcrumbJsonLd({
            homeLabel: dict.nav.breadcrumbHome,
            pageLabel: dict.platforms.metaTitle,
            pathname: "/platforms",
          }),
        ]}
      />
      <PageHero
        title={dict.platforms.title}
        subtitle={dict.platforms.subtitle}
        illustration={<PlatformsScene className="w-full" />}
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionHeading title={dict.platforms.linksTitle} />
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {SDK_PLATFORMS.map((platform) => (
            <PlatformCard
              key={platform.id}
              platform={platform}
              labels={{
                openRepo: dict.common.openRepo,
                openDocs: dict.common.openDocs,
              }}
            />
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-surface py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2
            id="comparison-table-caption"
            className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
          >
            {dict.platforms.matrixTitle}
          </h2>
          <div
            tabIndex={0}
            role="region"
            aria-labelledby="comparison-table-caption"
            className="scrollbar-subtle mt-8 overflow-x-auto rounded-2xl border border-border bg-card"
          >
            <table className="w-full min-w-[720px] border-collapse text-left text-sm">
              <caption className="sr-only">
                {dict.platforms.matrixCaption}
              </caption>
              <thead className="border-b border-border bg-background">
                <tr>
                  <th className="sticky left-0 z-10 bg-background px-4 py-3.5 font-semibold text-foreground">
                    {dict.platforms.colCapability}
                  </th>
                  <th className="px-4 py-3.5 font-semibold text-foreground">
                    {dict.platforms.colAndroid}
                  </th>
                  <th className="px-4 py-3.5 font-semibold text-foreground">
                    {dict.platforms.colIos}
                  </th>
                  <th className="px-4 py-3.5 font-semibold text-foreground">
                    {dict.platforms.colUnity}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {PLATFORM_COMPARISON_ROWS.map((row) => (
                  <tr key={row.capability}>
                    <th className="sticky left-0 z-10 bg-card px-4 py-3.5 font-semibold text-foreground">
                      {row.capability}
                    </th>
                    <td className="px-4 py-3.5 text-muted-foreground">
                      {row.android}
                    </td>
                    <td className="px-4 py-3.5 text-muted-foreground">
                      {row.ios}
                    </td>
                    <td className="px-4 py-3.5 text-muted-foreground">
                      {row.unity}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-background py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title={dict.platforms.installTitle} />
          <div className="mt-8">
            <CodeSnippetTabs
              platforms={SDK_PLATFORMS}
              mode="install"
              labels={{
                copy: dict.common.copy,
                copied: dict.common.copied,
                copyFailed: dict.common.copyFailed,
                openDocs: dict.common.openDocs,
                openRepo: dict.common.openRepo,
              }}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
