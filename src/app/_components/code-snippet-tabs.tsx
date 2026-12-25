"use client";

import { useState } from "react";
import type { PlatformId, SdkPlatform } from "@/data/ecosystem";
import { CopyButton } from "./copy-button";
import { ExternalLink } from "./external-link";
import { ExternalLinkIcon, PlatformIcon } from "./platform-icons";

interface CodeSnippetTabsProps {
  platforms: SdkPlatform[];
  initialPlatform?: PlatformId;
  mode?: "quickstart" | "install";
  labels: {
    copy: string;
    copied: string;
    copyFailed: string;
    openDocs: string;
    openRepo: string;
  };
}

export function CodeSnippetTabs({
  platforms,
  initialPlatform = "android",
  mode = "quickstart",
  labels,
}: CodeSnippetTabsProps) {
  const [selectedId, setSelectedId] = useState<PlatformId>(initialPlatform);

  const activePlatform =
    platforms.find((p) => p.id === selectedId) ?? platforms[0];

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex = index;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % platforms.length;
    else if (event.key === "ArrowLeft")
      nextIndex = (index - 1 + platforms.length) % platforms.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = platforms.length - 1;
    else return;

    event.preventDefault();
    const next = platforms[nextIndex];
    if (next) {
      setSelectedId(next.id);
      const nextBtn = document.getElementById(`sdk-tab-${mode}-${next.id}`);
      nextBtn?.focus();
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-code-border bg-code-bg text-code-fg shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-code-border px-3 pt-2 sm:px-4">
        <div
          role="tablist"
          aria-label="SDK Platform"
          className="scrollbar-subtle flex items-center gap-1 overflow-x-auto"
        >
          {platforms.map((platform, idx) => {
            const isSelected = platform.id === activePlatform.id;
            return (
              <button
                key={platform.id}
                id={`sdk-tab-${mode}-${platform.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setSelectedId(platform.id)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={`relative flex shrink-0 cursor-pointer items-center gap-2 px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary ${
                  isSelected
                    ? "text-white after:absolute after:inset-x-0 after:bottom-0 after:border-b-2 after:border-primary"
                    : "text-code-muted hover:text-white"
                }`}
              >
                <PlatformIcon platform={platform.id} className="h-4 w-4" />
                <span>{platform.shortName}</span>
                <span className="hidden font-mono text-xs text-code-muted sm:inline">
                  {platform.language.split(" ")[0]}
                </span>
              </button>
            );
          })}
        </div>

        <div className="pb-2">
          <CopyButton
            text={
              mode === "install"
                ? activePlatform.installCode
                : activePlatform.quickStartCode
            }
            ariaLabel={`${labels.copy} ${activePlatform.shortName} code`}
            copyLabel={labels.copy}
            copiedLabel={labels.copied}
            failedLabel={labels.copyFailed}
          />
        </div>
      </div>

      {platforms.map((platform) => {
        const isSelected = platform.id === activePlatform.id;
        const codeText =
          mode === "install" ? platform.installCode : platform.quickStartCode;
        const snippetLabel =
          mode === "install" ? platform.installLabel : platform.quickStartLabel;

        return (
          <div
            key={platform.id}
            role="tabpanel"
            aria-labelledby={`sdk-tab-${mode}-${platform.id}`}
            hidden={!isSelected}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-code-border/60 bg-white/[0.03] px-4 py-2 text-xs text-code-muted">
              <span className="font-mono">{snippetLabel}</span>
              <span className="rounded-full border border-code-border px-2 py-0.5 font-mono text-[11px]">
                {platform.version} · {platform.minTarget}
              </span>
            </div>
            <pre
              tabIndex={0}
              className="scrollbar-subtle max-h-[420px] overflow-auto p-4 font-mono text-xs leading-6 text-code-fg sm:p-5 sm:text-[13px]"
            >
              <code>{codeText}</code>
            </pre>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-code-border/60 bg-white/[0.02] px-4 py-3 text-xs">
              <span className="font-mono text-code-muted">
                {platform.packageCoordinate}
              </span>
              <div className="flex items-center gap-4">
                <ExternalLink
                  href={platform.repoUrl}
                  className="inline-flex items-center gap-1 font-medium text-code-muted transition-colors hover:text-white"
                >
                  <span>{labels.openRepo}</span>
                  <ExternalLinkIcon className="h-3 w-3" />
                </ExternalLink>
                <ExternalLink
                  href={platform.docsUrl}
                  className="inline-flex items-center gap-1 font-medium text-blue-300 transition-colors hover:text-blue-200"
                >
                  <span>{labels.openDocs}</span>
                  <ExternalLinkIcon className="h-3 w-3" />
                </ExternalLink>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
