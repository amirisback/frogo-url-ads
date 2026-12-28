"use client";

import { useSearchParams } from "next/navigation";
import type { PlatformId, SdkPlatform } from "@/data/ecosystem";
import { CodeSnippetTabs } from "@/app/_components/code-snippet-tabs";

interface DocsQuickStartClientProps {
  platforms: SdkPlatform[];
  labels: {
    copy: string;
    copied: string;
    copyFailed: string;
    openDocs: string;
    openRepo: string;
    installHeading: string;
    initHeading: string;
  };
}

function parsePlatform(value: string | null): PlatformId {
  if (value === "android" || value === "ios" || value === "unity") {
    return value;
  }
  return "android";
}

export function DocsQuickStartClient(props: DocsQuickStartClientProps) {
  const searchParams = useSearchParams();
  return (
    <DocsQuickStartTabs
      {...props}
      initialPlatform={parsePlatform(searchParams.get("platform"))}
    />
  );
}

/** Also the Suspense fallback, so the static HTML ships the real snippets. */
export function DocsQuickStartTabs({
  platforms,
  labels,
  initialPlatform = "android",
}: DocsQuickStartClientProps & { initialPlatform?: PlatformId }) {
  return (
    <div className="space-y-8">
      <div>
        <h3 className="mb-3 text-base font-semibold text-foreground">
          {labels.installHeading}
        </h3>
        <CodeSnippetTabs
          key={`install-${initialPlatform}`}
          platforms={platforms}
          initialPlatform={initialPlatform}
          mode="install"
          labels={labels}
        />
      </div>

      <div>
        <h3 className="mb-3 text-base font-semibold text-foreground">
          {labels.initHeading}
        </h3>
        <CodeSnippetTabs
          key={`quickstart-${initialPlatform}`}
          platforms={platforms}
          initialPlatform={initialPlatform}
          mode="quickstart"
          labels={labels}
        />
      </div>
    </div>
  );
}
