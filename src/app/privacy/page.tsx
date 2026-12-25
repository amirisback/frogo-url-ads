import type { Metadata } from "next";
import { getCurrentDictionary } from "@/lib/i18n-server";
import { generatePageSeo } from "@/lib/seo";
import { PRIVACY_MATRIX_ROWS, SDK_PLATFORMS } from "@/data/ecosystem";
import { ExternalLink } from "@/app/_components/external-link";
import {
  ExternalLinkIcon,
  PlatformIcon,
  ShieldCheckIcon,
} from "@/app/_components/platform-icons";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dict } = await getCurrentDictionary();
  return generatePageSeo({
    title: dict.privacy.metaTitle,
    description: dict.privacy.metaDescription,
    locale,
    pathname: "/privacy",
  });
}

export default async function PrivacyPage() {
  const { dict } = await getCurrentDictionary();

  const pillars = [
    {
      title: dict.privacy.pillar1Title,
      desc: dict.privacy.pillar1Desc,
    },
    {
      title: dict.privacy.pillar2Title,
      desc: dict.privacy.pillar2Desc,
    },
    {
      title: dict.privacy.pillar3Title,
      desc: dict.privacy.pillar3Desc,
    },
    {
      title: dict.privacy.pillar4Title,
      desc: dict.privacy.pillar4Desc,
    },
  ];

  return (
    <main className="flex-1 bg-background">
      <section className="border-b border-border bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-soft px-3 py-1 text-xs font-semibold text-emerald-foreground">
            <ShieldCheckIcon className="h-3.5 w-3.5" />
            {dict.privacy.eyebrow}
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {dict.privacy.title}
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted-foreground">
            {dict.privacy.subtitle}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold tracking-tight text-foreground">
          {dict.privacy.pillarsTitle}
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {pillars.map((pillar) => (
            <article
              key={pillar.title}
              className="rounded-2xl border border-border bg-card p-6"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-soft text-emerald-foreground">
                <ShieldCheckIcon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-foreground">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {pillar.desc}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-surface py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2
            id="privacy-matrix-caption"
            className="text-2xl font-bold tracking-tight text-foreground"
          >
            {dict.privacy.matrixTitle}
          </h2>
          <div
            tabIndex={0}
            role="region"
            aria-labelledby="privacy-matrix-caption"
            className="scrollbar-subtle mt-6 overflow-x-auto rounded-2xl border border-border bg-card"
          >
            <table className="w-full min-w-[780px] border-collapse text-left text-sm">
              <caption className="sr-only">
                {dict.privacy.matrixCaption}
              </caption>
              <thead className="border-b border-border bg-background">
                <tr>
                  <th className="px-4 py-3.5 font-semibold text-foreground">
                    {dict.privacy.colCategory}
                  </th>
                  <th className="px-4 py-3.5 font-semibold text-foreground">
                    Android
                  </th>
                  <th className="px-4 py-3.5 font-semibold text-foreground">
                    iOS
                  </th>
                  <th className="px-4 py-3.5 font-semibold text-foreground">
                    Unity
                  </th>
                  <th className="px-4 py-3.5 font-semibold text-foreground">
                    {dict.privacy.colHostAction}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {PRIVACY_MATRIX_ROWS.map((row) => (
                  <tr key={row.category}>
                    <th className="px-4 py-3.5 align-top font-semibold text-foreground">
                      {row.category}
                    </th>
                    <td className="px-4 py-3.5 align-top text-muted-foreground">
                      {row.android}
                    </td>
                    <td className="px-4 py-3.5 align-top text-muted-foreground">
                      {row.ios}
                    </td>
                    <td className="px-4 py-3.5 align-top text-muted-foreground">
                      {row.unity}
                    </td>
                    <td className="px-4 py-3.5 align-top text-muted-foreground">
                      {row.hostAction}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 rounded-2xl border border-amber/30 bg-amber-soft p-5 text-amber-foreground">
            <p className="text-sm font-semibold">
              {dict.docs.familiesNoticeTitle}
            </p>
            <p className="mt-1 text-sm leading-relaxed">
              {dict.docs.familiesNoticeBody}
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-background py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight text-foreground">
            {dict.privacy.deepLinksTitle}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            {dict.privacy.deepLinksDesc}
          </p>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {SDK_PLATFORMS.map((platform) => (
              <ExternalLink
                key={platform.id}
                href={platform.dataSafetyUrl}
                className="flex items-center justify-between gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface text-foreground">
                    <PlatformIcon platform={platform.id} className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {platform.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      #data-safety
                    </p>
                  </div>
                </div>
                <ExternalLinkIcon className="h-4 w-4 text-primary" />
              </ExternalLink>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
