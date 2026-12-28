"use client";

import { useState } from "react";
import type {
  AdFormatItem,
  FormatCategory,
  PlatformId,
} from "@/data/ecosystem";
import { FormatThumbnail } from "@/app/_components/illustrations/format-thumbnail";
import { CheckIcon, PlatformIcon } from "@/app/_components/platform-icons";

interface FormatsCatalogClientProps {
  formats: AdFormatItem[];
  labels: {
    all: string;
    allPlatforms: string;
    categoryGroup: string;
    platformGroup: string;
    core: string;
    marketplace: string;
    appPromo: string;
    socialVideo: string;
    resultCount: string;
    supportedOn: string;
  };
}

export function FormatsCatalogClient({
  formats,
  labels,
}: FormatsCatalogClientProps) {
  const [category, setCategory] = useState<FormatCategory>("all");
  const [platform, setPlatform] = useState<PlatformId | "all">("all");

  const categories: { id: FormatCategory; label: string }[] = [
    { id: "all", label: labels.all },
    { id: "core", label: labels.core },
    { id: "marketplace", label: labels.marketplace },
    { id: "app-promo", label: labels.appPromo },
    { id: "social-video", label: labels.socialVideo },
  ];

  const platformFilters: { id: PlatformId | "all"; label: string }[] = [
    { id: "all", label: labels.allPlatforms },
    { id: "android", label: "Android" },
    { id: "ios", label: "iOS" },
    { id: "unity", label: "Unity" },
  ];

  const filtered = formats.filter((item) => {
    const matchCategory = category === "all" || item.category === category;
    const matchPlatform =
      platform === "all" || item.supportedPlatforms.includes(platform);
    return matchCategory && matchPlatform;
  });

  return (
    <div>
      <div className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-4 lg:flex-row lg:items-center lg:justify-between">
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label={labels.categoryGroup}
        >
          {categories.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                aria-pressed={active}
                className={`cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                  active
                    ? "bg-primary text-primary-foreground"
                    : "border border-border bg-card text-muted-foreground hover:text-foreground"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label={labels.platformGroup}
        >
          {platformFilters.map((pf) => {
            const active = platform === pf.id;
            return (
              <button
                key={pf.id}
                type="button"
                onClick={() => setPlatform(pf.id)}
                aria-pressed={active}
                className={`cursor-pointer rounded-full px-3.5 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                  active
                    ? "bg-foreground text-background"
                    : "border border-border bg-card text-muted-foreground hover:text-foreground"
                }`}
              >
                {pf.label}
              </button>
            );
          })}
        </div>
      </div>

      <p className="mt-4 text-sm text-muted-foreground" aria-live="polite">
        <span className="font-semibold text-foreground">{filtered.length}</span>{" "}
        {labels.resultCount}
      </p>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {filtered.map((format) => (
          <article
            key={format.id}
            className="flex h-full flex-col rounded-3xl border border-border bg-card p-4"
          >
            <FormatThumbnail format={format} className="mb-5 aspect-[2/1]" />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="rounded-full bg-primary-soft px-3 py-0.5 text-xs font-semibold text-primary-soft-foreground">
                {format.badge}
              </span>
              <span className="font-mono text-xs text-muted-foreground">
                {format.apiSymbol}
              </span>
            </div>

            <h2 className="mt-4 text-xl font-semibold text-foreground">
              {format.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {format.description}
            </p>

            <ul className="mt-5 flex-1 space-y-2 text-sm text-muted-foreground">
              {format.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-emerald" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-center gap-3 border-t border-border pt-4 text-xs text-muted-foreground">
              <span>{labels.supportedOn}</span>
              <div className="flex items-center gap-3 text-foreground">
                {format.supportedPlatforms.map((pid) => (
                  <span key={pid} className="inline-flex items-center gap-1">
                    <PlatformIcon platform={pid} className="h-3.5 w-3.5" />
                    <span>
                      {platformFilters.find((pf) => pf.id === pid)?.label}
                    </span>
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
