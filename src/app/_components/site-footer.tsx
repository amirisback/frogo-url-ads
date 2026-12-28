import Link from "next/link";
import { PORTAL_REPO_URL, SDK_PLATFORMS } from "@/data/ecosystem";
import { BrandMark } from "./brand-mark";
import { ExternalLink } from "./external-link";
import { ExternalLinkIcon } from "./platform-icons";

interface SiteFooterProps {
  brandName: string;
  navLabels: {
    home: string;
    formats: string;
    platforms: string;
    docs: string;
    privacy: string;
  };
  footerLabels: {
    tagline: string;
    colProduct: string;
    colDocs: string;
    colRepos: string;
    colResources: string;
    portalRepo: string;
    licenseNote: string;
    disclaimer: string;
  };
}

export function SiteFooter({
  brandName,
  navLabels,
  footerLabels,
}: SiteFooterProps) {
  return (
    <footer className="bg-pond-deep">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <BrandMark className="h-8 w-8" />
              <span className="text-base font-semibold tracking-tight text-pond-foreground">
                {brandName}
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-pond-muted">
              {footerLabels.tagline}
            </p>
            <p className="mt-4 text-xs text-pond-muted">
              {footerLabels.disclaimer}
            </p>
          </div>

          <div>
            <h2 className="font-sans text-sm font-semibold text-pond-foreground">
              {footerLabels.colProduct}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-pond-muted">
              <li>
                <Link href="/" className="hover:text-pond-foreground">
                  {navLabels.home}
                </Link>
              </li>
              <li>
                <Link href="/formats" className="hover:text-pond-foreground">
                  {navLabels.formats}
                </Link>
              </li>
              <li>
                <Link href="/platforms" className="hover:text-pond-foreground">
                  {navLabels.platforms}
                </Link>
              </li>
              <li>
                <Link href="/docs" className="hover:text-pond-foreground">
                  {navLabels.docs}
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-pond-foreground">
                  {navLabels.privacy}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-sans text-sm font-semibold text-pond-foreground">
              {footerLabels.colDocs}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-pond-muted">
              {SDK_PLATFORMS.map((platform) => (
                <li key={platform.id}>
                  <ExternalLink
                    href={platform.docsUrl}
                    className="inline-flex items-center gap-1 hover:text-pond-foreground"
                  >
                    <span>{platform.shortName} Docs</span>
                    <ExternalLinkIcon className="h-3 w-3" />
                  </ExternalLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-sans text-sm font-semibold text-pond-foreground">
              {footerLabels.colRepos}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-pond-muted">
              {SDK_PLATFORMS.map((platform) => (
                <li key={platform.id}>
                  <ExternalLink
                    href={platform.repoUrl}
                    className="inline-flex items-center gap-1 hover:text-pond-foreground"
                  >
                    <span>frogo-url-ads-{platform.id}</span>
                    <ExternalLinkIcon className="h-3 w-3" />
                  </ExternalLink>
                </li>
              ))}
              <li>
                <ExternalLink
                  href={PORTAL_REPO_URL}
                  className="inline-flex items-center gap-1 hover:text-pond-foreground"
                >
                  <span>{footerLabels.portalRepo}</span>
                  <ExternalLinkIcon className="h-3 w-3" />
                </ExternalLink>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-pond-line pt-6 text-xs text-pond-muted sm:flex-row sm:items-center">
          <p>{footerLabels.licenseNote}</p>
          <p className="font-mono">amirisback/frogo-url-ads</p>
        </div>
      </div>
    </footer>
  );
}
