import Link from "next/link";
import { getCurrentDictionary } from "@/lib/i18n-server";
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
import {
  ArrowRightIcon,
  CheckIcon,
  ExternalLinkIcon,
  GitHubIcon,
  PlatformIcon,
  ShieldCheckIcon,
} from "./_components/platform-icons";

export default async function HomePage() {
  const { dict } = await getCurrentDictionary();

  const trustItems = [
    {
      title: dict.home.trustItems.zeroTrackingTitle,
      desc: dict.home.trustItems.zeroTrackingDesc,
    },
    {
      title: dict.home.trustItems.platformsTitle,
      desc: dict.home.trustItems.platformsDesc,
    },
    {
      title: dict.home.trustItems.variantsTitle,
      desc: dict.home.trustItems.variantsDesc,
    },
    {
      title: dict.home.trustItems.licenseTitle,
      desc: dict.home.trustItems.licenseDesc,
    },
  ];

  const steps = [
    {
      num: dict.home.steps.step1Num,
      title: dict.home.steps.step1Title,
      desc: dict.home.steps.step1Desc,
    },
    {
      num: dict.home.steps.step2Num,
      title: dict.home.steps.step2Title,
      desc: dict.home.steps.step2Desc,
    },
    {
      num: dict.home.steps.step3Num,
      title: dict.home.steps.step3Title,
      desc: dict.home.steps.step3Desc,
    },
  ];

  return (
    <main className="flex-1">
      {/* Hero Section — AdMob Home clarity + Developer trust */}
      <section className="hero-grid-bg relative border-b border-border bg-background">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12 lg:gap-10 lg:px-8">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald/25 bg-emerald-soft px-3.5 py-1 text-xs font-semibold text-emerald-foreground">
              <ShieldCheckIcon className="h-3.5 w-3.5" />
              {dict.home.eyebrow}
            </span>

            <h1 className="mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-[3.4rem] lg:leading-[1.1]">
              {dict.home.title}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {dict.home.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/docs"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <span>{dict.home.primaryCta}</span>
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link
                href="/formats"
                className="inline-flex h-12 items-center justify-center rounded-full border border-border-strong bg-card px-6 text-sm font-semibold text-foreground transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                {dict.home.secondaryCta}
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
              {SDK_PLATFORMS.map((platform) => (
                <ExternalLink
                  key={platform.id}
                  href={platform.docsUrl}
                  className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-primary"
                >
                  <PlatformIcon platform={platform.id} className="h-4 w-4" />
                  <span>{platform.shortName}</span>
                  <ExternalLinkIcon className="h-3 w-3 opacity-70" />
                </ExternalLink>
              ))}
            </div>
          </div>

          {/* Illustrative Interstitial Preview Card (pure UI, zero fake metrics) */}
          <div className="lg:col-span-5">
            <div
              className="mx-auto max-w-sm rounded-3xl border border-border-strong bg-[#0B0D12] p-4 text-white shadow-xl"
              aria-label="Ilustrasi antarmuka interstitial Frogo URL Ads"
            >
              <div className="flex items-center justify-between gap-2 pb-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold tracking-wide uppercase">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Ad · HTTPS
                </span>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-blue-400 text-xs font-bold tabular-nums">
                  3s
                </span>
              </div>

              <div className="rounded-2xl border border-white/10 bg-slate-900/90 p-5">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="font-mono">UrlSanitizer: OK</span>
                  <span className="rounded bg-emerald-500/20 px-2 py-0.5 font-medium text-emerald-300">
                    Zero Tracking
                  </span>
                </div>

                <div className="mt-4 rounded-xl border border-white/10 bg-slate-950 p-4">
                  <p className="font-mono text-[11px] text-blue-300">
                    AffiliatePlatform.SHOPEE
                  </p>
                  <p className="mt-1.5 text-base font-semibold text-white">
                    Native Affiliate Card
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    15 varian non-repeating (editorial &amp; playable) dengan
                    tombol CTA aman.
                  </p>
                  <div className="mt-4 flex items-center justify-between gap-3">
                    <span className="text-[11px] text-slate-400">
                      Button-only click
                    </span>
                    <span className="rounded-full bg-blue-500 px-3.5 py-1.5 text-xs font-semibold text-white">
                      Buka Promo
                    </span>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2 text-center font-mono text-[10px] text-slate-300">
                  <div className="rounded-lg border border-white/10 bg-white/5 py-2">
                    Android
                    <div className="mt-0.5 text-slate-400">Kotlin</div>
                  </div>
                  <div className="rounded-lg border border-white/10 bg-white/5 py-2">
                    iOS
                    <div className="mt-0.5 text-slate-400">Swift</div>
                  </div>
                  <div className="rounded-lg border border-white/10 bg-white/5 py-2">
                    Unity
                    <div className="mt-0.5 text-slate-400">C# UPM</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="border-b border-border bg-surface">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-8 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {trustItems.map((item) => (
            <div key={item.title} className="flex flex-col">
              <p className="text-base font-semibold text-foreground">
                {item.title}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Platform SDK Hub — Google Developers style 3-column grid */}
      <section className="border-b border-border bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={dict.home.platformsEyebrow}
            title={dict.home.platformsTitle}
            subtitle={dict.home.platformsSubtitle}
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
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

      {/* How It Works — 3 Steps */}
      <section className="border-b border-border bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={dict.home.howItWorksEyebrow}
            title={dict.home.howItWorksTitle}
            subtitle={dict.home.howItWorksSubtitle}
            align="center"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {steps.map((step) => (
              <div
                key={step.num}
                className="rounded-2xl border border-border bg-card p-6"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary-soft font-mono text-sm font-bold text-primary-soft-foreground">
                  {step.num}
                </span>
                <h3 className="mt-5 text-lg font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ad Formats Highlight */}
      <section className="border-b border-border bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow={dict.home.formatsEyebrow}
              title={dict.home.formatsTitle}
              subtitle={dict.home.formatsSubtitle}
            />
            <Link
              href="/formats"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
            >
              <span>{dict.home.formatsCta}</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {AD_FORMATS.slice(0, 4).map((format) => (
              <article
                key={format.id}
                className="flex flex-col rounded-2xl border border-border bg-card p-5 transition-colors hover:border-border-strong"
              >
                <span className="w-fit rounded-full bg-primary-soft px-2.5 py-0.5 text-xs font-semibold text-primary-soft-foreground">
                  {format.badge}
                </span>
                <h3 className="mt-4 text-base font-semibold text-foreground">
                  {format.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {format.description}
                </p>
                <p className="mt-4 font-mono text-[11px] text-muted-foreground">
                  {format.apiSymbol}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Start Code Switcher */}
      <section className="border-b border-border bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={dict.home.quickStartEyebrow}
            title={dict.home.quickStartTitle}
            subtitle={dict.home.quickStartSubtitle}
            align="center"
          />
          <div className="mt-10">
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

      {/* Security & Privacy Teaser */}
      <section className="border-b border-border bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 rounded-3xl border border-emerald/25 bg-emerald-soft/40 p-8 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-wider text-emerald-foreground uppercase">
                {dict.home.privacyEyebrow}
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                {dict.home.privacyTitle}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                {dict.home.privacySubtitle}
              </p>
              <Link
                href="/privacy"
                className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-emerald px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                <span>{dict.home.privacyCta}</span>
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
            <div className="lg:col-span-5">
              <ul className="space-y-3 rounded-2xl border border-border bg-card p-6 text-sm text-foreground">
                <li className="flex items-start gap-2.5">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-emerald" />
                  <span>allowHttp = false (HTTPS-only default)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-emerald" />
                  <span>Nol AD_ID, nol IDFA/ATT, nol telemetri Frogobox</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-emerald" />
                  <span>
                    Tanpa @JavascriptInterface / WKScriptMessageHandler
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-emerald" />
                  <span>Kolom Komisi CSV afiliasi dibuang otomatis</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-b border-border bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={dict.home.faqEyebrow}
            title={dict.home.faqTitle}
            align="center"
          />
          <div className="mt-10 divide-y divide-border rounded-2xl border border-border bg-card">
            {FAQ_ITEMS.map((item) => (
              <details key={item.id} className="group p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-semibold text-foreground">
                  <span>{item.question}</span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-xl font-normal text-muted-foreground transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {dict.home.finalCtaTitle}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-muted-foreground">
            {dict.home.finalCtaSubtitle}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/docs"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
            >
              <span>{dict.home.finalCtaPrimary}</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <ExternalLink
              href={PORTAL_REPO_URL}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border-strong bg-card px-6 text-sm font-semibold text-foreground transition-colors hover:bg-surface"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>{dict.home.finalCtaSecondary}</span>
            </ExternalLink>
          </div>
        </div>
      </section>
    </main>
  );
}
