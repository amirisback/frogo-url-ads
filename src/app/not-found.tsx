import Link from "next/link";
import { getCurrentDictionary } from "@/lib/i18n-server";

export default async function NotFound() {
  const { dict } = await getCurrentDictionary();

  return (
    <main className="flex flex-1 flex-col items-center justify-center bg-background px-6 py-24 text-foreground">
      <div className="w-full max-w-md rounded-2xl border border-border bg-card p-8 text-center shadow-xs">
        <p className="font-mono text-sm font-semibold tracking-widest text-primary uppercase">
          404
        </p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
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
