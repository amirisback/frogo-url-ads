import type { Metadata } from "next";
import Link from "next/link";
import { getCurrentDictionary } from "@/lib/i18n-server";
import { generatePageSeo } from "@/lib/seo";
import { withBasePath } from "@/lib/site";
import {
  AD_FORMATS,
  FAQ_ITEMS,
  PORTAL_REPO_URL,
  SDK_PLATFORMS,
} from "@/data/ecosystem";
import { SectionHeading } from "./_components/section-heading";
import { PlatformCard } from "./_components/platform-card";
import { CodeSnippetTabs } from "./_components/code-snippet-tabs";
import { ExternalLink } from "./_components/external-link";
import { FormatThumbnail } from "./_components/illustrations/format-thumbnail";
import {
  HeroPondScene,
  PrivacyScene,
  ShoreScene,
  StepInstallScene,
  StepShowScene,
  StepUrlsScene,
} from "./_components/illustrations/scenes";
import {
  ArrowRightIcon,
  CheckIcon,
  GitHubIcon,
  PlatformIcon,
} from "./_components/platform-icons";

const LIME_BUTTON =
  "inline-flex h-12 items-center justify-center gap-2 rounded-full bg-lime px-6 text-sm font-semibold text-lime-foreground transition-colors hover:bg-lime-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime";
const POND_OUTLINE_BUTTON =
  "inline-flex h-12 items-center justify-center gap-2 rounded-full border border-pond-muted/60 px-6 text-sm font-semibold text-pond-foreground transition-colors hover:bg-pond-line/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dict } = await getCurrentDictionary();
  return generatePageSeo({
    title: dict.metadata.title,
    description: dict.metadata.description,
    locale,
    pathname: "/",
  });
}

export default async function HomePage() {
  const { dict } = await getCurrentDictionary();
  const { trustItems, steps } = dict.home;

  const facts = [
    { title: trustItems.zeroTrackingTitle, desc: trustItems.zeroTrackingDesc },
    { title: trustItems.platformsTitle, desc: trustItems.platformsDesc },
    { title: trustItems.variantsTitle, desc: trustItems.variantsDesc },
    { title: trustItems.licenseTitle, desc: trustItems.licenseDesc },
  ];

  const stepItems = [
    { title: steps.step1Title, desc: steps.step1Desc, Scene: StepInstallScene },
    { title: steps.step2Title, desc: steps.step2Desc, Scene: StepUrlsScene },
    { title: steps.step3Title, desc: steps.step3Desc, Scene: StepShowScene },
  ];

  return (
    <main className="flex-1">
      {/* Hero */}
      <section className="overflow-hidden bg-pond text-pond-foreground">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 pt-14 pb-10 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-6 lg:px-8 lg:pt-10">
          <div>
            <h1 className="font-display text-[2.6rem] leading-[1.04] font-extrabold tracking-tight sm:text-6xl xl:text-7xl">
              {dict.home.title}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-pond-muted sm:text-lg">
              {dict.home.subtitle}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/docs" className={LIME_BUTTON}>
                <span>{dict.home.primaryCta}</span>
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link href="/formats" className={POND_OUTLINE_BUTTON}>
                {dict.home.secondaryCta}
              </Link>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-pond-foreground">
              {SDK_PLATFORMS.map((platform) => (
                <li key={platform.id}>
                  <ExternalLink
                    href={platform.docsUrl}
                    className="inline-flex items-center gap-2 underline-offset-4 hover:underline"
                  >
                    <PlatformIcon platform={platform.id} className="h-4 w-4" />
                    <span>{platform.shortName}</span>
                  </ExternalLink>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-pond-muted">{dict.home.eyebrow}</p>
          </div>
          <HeroPondScene
            label={dict.home.heroAlt}
            className="mx-auto w-full max-w-lg overflow-visible lg:max-w-none"
          />
        </div>
      </section>

      {/* Facts */}
      <section className="bg-pond-deep text-pond-foreground">
        <dl className="mx-auto grid max-w-7xl gap-x-8 gap-y-6 px-4 py-8 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {facts.map((item) => (
            <div key={item.title}>
              <dt className="font-display text-lg font-bold">{item.title}</dt>
              <dd className="mt-1 text-sm text-pond-muted">{item.desc}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Promo video */}
      <section className="bg-surface py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <SectionHeading
            title={dict.home.videoTitle}
            subtitle={dict.home.videoSubtitle}
          />
          <video
            controls
            playsInline
            preload="none"
            width={720}
            height={1280}
            poster={withBasePath("/video/promo-poster.jpg")}
            src={withBasePath("/video/promo.mp4")}
            aria-label={dict.home.videoLabel}
            className="mx-auto h-auto w-full max-w-80 rounded-3xl bg-pond focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          />
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title={dict.home.howItWorksTitle}
            subtitle={dict.home.howItWorksSubtitle}
          />
          <ol className="mt-12 grid gap-12 md:grid-cols-3 md:gap-8">
            {stepItems.map(({ title, desc, Scene }, index) => (
              <li key={title}>
                <Scene className="w-full max-w-xs rounded-3xl bg-pond md:max-w-none" />
                <h3 className="mt-5 font-display text-xl font-bold text-foreground">
                  {index + 1}. {title}
                </h3>
                <p className="mt-2 max-w-sm text-base leading-relaxed text-muted-foreground">
                  {desc}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Ad formats */}
      <section className="bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <SectionHeading
              title={dict.home.formatsTitle}
              subtitle={dict.home.formatsSubtitle}
            />
            <Link
              href="/formats"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 hover:underline"
            >
              <span>{dict.home.formatsCta}</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
          <ul className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {AD_FORMATS.map((format) => (
              <li key={format.id}>
                <FormatThumbnail format={format} />
                <h3 className="mt-4 text-base font-semibold text-foreground">
                  {format.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {format.highlights[0]}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Platforms */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title={dict.home.platformsTitle}
            subtitle={dict.home.platformsSubtitle}
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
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
        </div>
      </section>

      {/* Quick start */}
      <section className="border-t border-border py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_2fr] lg:px-8">
          <SectionHeading
            title={dict.home.quickStartTitle}
            subtitle={dict.home.quickStartSubtitle}
          />
          <div className="min-w-0">
            <CodeSnippetTabs
              platforms={SDK_PLATFORMS}
              mode="quickstart"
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

      {/* Privacy */}
      <section className="overflow-hidden bg-pond text-pond-foreground">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
          <PrivacyScene className="mx-auto w-full max-w-md overflow-visible lg:max-w-none" />
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {dict.home.privacyTitle}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-pond-muted sm:text-lg">
              {dict.home.privacySubtitle}
            </p>
            <ul className="mt-6 space-y-3 text-base">
              {dict.home.privacyPoints.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-lime" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <Link href="/privacy" className={`mt-8 ${POND_OUTLINE_BUTTON}`}>
              <span>{dict.home.privacyCta}</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_2fr] lg:px-8">
          <SectionHeading title={dict.home.faqTitle} />
          <div className="divide-y divide-border border-y border-border">
            {FAQ_ITEMS.map((item) => (
              <details key={item.id} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left text-lg font-semibold text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                  <span>{item.question}</span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-2xl font-normal text-primary transition-transform group-open:rotate-45 motion-reduce:transition-none"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-2xl pb-6 text-base leading-relaxed text-muted-foreground">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="overflow-hidden bg-pond text-pond-foreground">
        <div className="mx-auto grid max-w-7xl items-end gap-8 px-4 pt-14 sm:px-6 md:grid-cols-[1.3fr_1fr] lg:px-8">
          <div className="md:self-center md:pb-14">
            <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
              {dict.home.finalCtaTitle}
            </h2>
            <p className="mt-4 max-w-xl text-base text-pond-muted sm:text-lg">
              {dict.home.finalCtaSubtitle}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/docs" className={LIME_BUTTON}>
                <span>{dict.home.finalCtaPrimary}</span>
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <ExternalLink
                href={PORTAL_REPO_URL}
                className={POND_OUTLINE_BUTTON}
              >
                <GitHubIcon className="h-4 w-4" />
                <span>{dict.home.finalCtaSecondary}</span>
              </ExternalLink>
            </div>
          </div>
          <ShoreScene className="mx-auto w-full max-w-sm md:max-w-none" />
        </div>
      </section>
    </main>
  );
}
