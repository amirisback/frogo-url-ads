import type { SdkPlatform } from "@/data/ecosystem";
import { ExternalLink } from "./external-link";
import {
  CheckIcon,
  ExternalLinkIcon,
  GitHubIcon,
  PlatformIcon,
} from "./platform-icons";

interface PlatformCardProps {
  platform: SdkPlatform;
  labels: {
    openRepo: string;
    openDocs: string;
  };
}

const ACCENT_BY_PLATFORM: Record<SdkPlatform["id"], string> = {
  android: "bg-emerald-soft text-emerald-foreground border-emerald/20",
  ios: "bg-secondary text-foreground border-border-strong",
  unity: "bg-primary-soft text-primary-soft-foreground border-primary/20",
};

export function PlatformCard({ platform, labels }: PlatformCardProps) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-colors hover:border-border-strong">
      <div className="flex items-start justify-between gap-3">
        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl border ${ACCENT_BY_PLATFORM[platform.id]}`}
        >
          <PlatformIcon platform={platform.id} className="h-5 w-5" />
        </div>
        <div className="flex flex-wrap justify-end gap-1.5">
          <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 font-mono text-xs font-medium text-foreground">
            {platform.version}
          </span>
          <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
            {platform.minTarget}
          </span>
        </div>
      </div>

      <h3 className="mt-5 text-lg font-semibold tracking-tight text-foreground">
        {platform.name}
      </h3>
      <p className="mt-1 text-sm text-muted-foreground">
        {platform.language} · {platform.distribution}
      </p>

      <div className="mt-4 rounded-lg border border-border bg-surface px-3 py-2 font-mono text-xs text-muted-foreground break-all">
        {platform.namespace}
      </div>

      <ul className="mt-5 flex-1 space-y-2.5 text-sm text-muted-foreground">
        {platform.highlights.map((item) => (
          <li key={item} className="flex items-start gap-2.5">
            <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-emerald" />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap gap-2.5 pt-4 border-t border-border">
        <ExternalLink
          href={platform.docsUrl}
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-primary px-4 py-2.5 text-sm font-medium whitespace-nowrap text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <span>{labels.openDocs}</span>
          <ExternalLinkIcon className="h-3.5 w-3.5" />
        </ExternalLink>
        <ExternalLink
          href={platform.repoUrl}
          className="inline-flex items-center justify-center gap-1.5 rounded-full border border-border bg-card px-4 py-2.5 text-sm font-medium whitespace-nowrap text-foreground transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <GitHubIcon className="h-4 w-4" />
          <span>{labels.openRepo}</span>
        </ExternalLink>
      </div>
    </article>
  );
}
