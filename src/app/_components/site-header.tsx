"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { PORTAL_REPO_URL } from "@/data/ecosystem";
import { BrandMark } from "./brand-mark";
import { ExternalLink } from "./external-link";
import { GitHubIcon } from "./platform-icons";

interface SiteHeaderProps {
  brandName: string;
  navLabels: {
    home: string;
    formats: string;
    platforms: string;
    docs: string;
    privacy: string;
    menu: string;
    closeMenu: string;
    primaryLabel: string;
  };
  ctaLabel: string;
  githubLabel: string;
}

function normalizePath(path: string): string {
  if (!path || path === "/") return "/";
  return path.endsWith("/") ? path.slice(0, -1) : path;
}

export function SiteHeader({
  brandName,
  navLabels,
  ctaLabel,
  githubLabel,
}: SiteHeaderProps) {
  const pathname = normalizePath(usePathname() || "/");
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { href: "/", label: navLabels.home },
    { href: "/formats", label: navLabels.formats },
    { href: "/platforms", label: navLabels.platforms },
    { href: "/docs", label: navLabels.docs },
    { href: "/privacy", label: navLabels.privacy },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <BrandMark className="h-8 w-8" />
          <span className="font-display text-lg font-bold tracking-tight text-foreground">
            {brandName}
          </span>
        </Link>

        <nav aria-label={navLabels.primaryLabel} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {links.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative inline-flex items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                      isActive
                        ? "bg-primary-soft text-primary-soft-foreground"
                        : "text-muted-foreground hover:bg-surface hover:text-foreground"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
          <ExternalLink
            href={PORTAL_REPO_URL}
            ariaLabel={githubLabel}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <GitHubIcon className="h-4 w-4" />
          </ExternalLink>
          <Link
            href="/docs"
            className="inline-flex h-9 items-center justify-center rounded-full bg-primary px-4 text-sm font-medium whitespace-nowrap text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {ctaLabel}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-panel"
          aria-label={menuOpen ? navLabels.closeMenu : navLabels.menu}
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-border bg-card text-foreground transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring lg:hidden"
        >
          {menuOpen ? (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          ) : (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {menuOpen ? (
        <div
          id="mobile-nav-panel"
          className="border-t border-border bg-background px-4 pb-5 pt-3 lg:hidden"
        >
          <ul className="space-y-1">
            {links.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={`block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-primary-soft text-primary-soft-foreground"
                        : "text-foreground hover:bg-surface"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 flex gap-2.5 border-t border-border pt-4">
            <Link
              href="/docs"
              onClick={() => setMenuOpen(false)}
              className="inline-flex flex-1 items-center justify-center rounded-full bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground"
            >
              {ctaLabel}
            </Link>
            <ExternalLink
              href={PORTAL_REPO_URL}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>{githubLabel}</span>
            </ExternalLink>
          </div>
        </div>
      ) : null}
    </header>
  );
}
