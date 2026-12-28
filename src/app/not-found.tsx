import Link from "next/link";
import { LostScene } from "./_components/illustrations/scenes";
import { getCurrentDictionary } from "@/lib/i18n-server";

export default async function NotFound() {
  const { dict } = await getCurrentDictionary();

  return (
    <main className="flex flex-1 flex-col items-center justify-center bg-background px-6 py-24 text-foreground">
      <div className="w-full max-w-lg text-center">
        <LostScene className="w-full rounded-3xl bg-pond" />
        <h1 className="mt-8 font-display text-3xl font-bold tracking-tight sm:text-4xl">
          {dict.error.notFound}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {dict.error.notFoundDescription}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex h-11 items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
          >
            {dict.error.goHome}
          </Link>
          <Link
            href="/docs"
            className="inline-flex h-11 items-center justify-center rounded-full border border-border bg-card px-6 text-sm font-semibold text-foreground transition-colors hover:bg-surface"
          >
            {dict.error.openDocs}
          </Link>
        </div>
      </div>
    </main>
  );
}
