# Atomic Execution Plan — Frogo URL Ads Web Portal & GitHub Pages

Rencana pengerjaan atomik berdasarkan [requirement.md](../requirement.md) dan [prompt.md](../prompt.md).

## Phase 1 — Audit Template & Static Export Readiness
- [ ] Hapus file template server-only yang tidak kompatibel dengan GitHub Pages static export:
  - `src/app/demo-encryption/`
  - `src/app/api/health/`
  - `src/proxy.ts`
  - `src/instrumentation.ts`
  - `src/lib/i18n-actions.ts`
  - `public/sw.js` (stale build artifact dari template)
- [ ] Tambah `public/.nojekyll` agar folder `_next/` tidak diabaikan Jekyll di GitHub Pages.
- [ ] Tambah helper `src/lib/site.ts` untuk `SITE_URL`, `BASE_PATH`, dan `withBasePath()`.
- [ ] Perbarui `.env` tunggal (tanpa membuat `.env` lain) ke metadata Frogo URL Ads & URL GitHub Pages.
- [ ] Perbarui `next.config.ts`: `output: "export"`, `images: { unoptimized: true }`, `trailingSlash: true`, conditional `basePath`/`assetPrefix`, hapus `headers()` server-only, dan nonaktifkan Serwist saat static export.
- [ ] Adaptasi `src/lib/i18n-server.ts`, `src/app/_components/language-switcher.tsx`, `src/lib/seo.ts`, `src/app/manifest.ts`, `src/app/robots.ts`, dan `src/app/sitemap.ts` (`export const dynamic = "force-static"`).

## Phase 2 — Design System, Ekosistem Data & i18n Dictionaries
- [ ] Perbarui `src/app/globals.css` dengan token warna Light/Dark mode terinspirasi Google AdMob Home & Google Developers (aksen developer blue `#1A73E8` + emerald zero-tracking `#15803D`, kontras WCAG AA, `@theme inline`).
- [ ] Tambah `src/data/ecosystem.ts` berisi data faktual terverifikasi dari README ketiga repository:
  - Android (`frogo-url-ads-android`, `v1.0.0`, Kotlin, JitPack, `minSdk 24`, Apache 2.0)
  - iOS (`frogo-url-ads-ios`, `v1.0.0`, Swift 5.9+, SPM, `iOS 15.0+`, Apache 2.0)
  - Unity (`frogo-url-ads-unity`, `v1.0.0`, C#, UPM `com.frogobox.urlads`, `Unity 2021.3+`, Apache 2.0)
  - 15 varian native affiliate card (3 family × 5 varian) & 12 `AffiliatePlatform`
  - Format iklan, matriks perbandingan platform, tabel Data Safety / App Store Privacy, FAQ, dan snippet Quick Start asli per platform.
- [ ] Perbarui `src/dictionaries/id.json` (default) dan `src/dictionaries/en.json` dengan struktur key identik.

## Phase 3 — Shared UI Components (`src/app/_components/`)
- [ ] `brand-mark.tsx` & `platform-icons.tsx`: Logo SVG Frogo URL Ads & ikon UI ringan (zero image path bugs, crisp Retina, dark-mode friendly).
- [ ] `external-link.tsx` & `section-heading.tsx`: Komponen tautan eksternal aman (`target="_blank" rel="noopener noreferrer"`) dan heading konsisten.
- [ ] `copy-button.tsx`: Tombol salin kode dengan Async Clipboard API + fallback, icon swap (copy → check), dan live region `role="status"`.
- [ ] `code-snippet-tabs.tsx`: Tab switcher accessible (`role="tablist"`, `aria-selected`, underline indicator, horizontal scroll mobile) untuk Android (Kotlin) / iOS (Swift) / Unity (C#).
- [ ] `platform-card.tsx`: Kartu ekosistem SDK dengan metadata nyata + tombol GitHub Repo & GitHub Pages Docs.
- [ ] `site-header.tsx`: Header sticky dengan navigasi single-landmark `<nav>`, `aria-current="page"`, mobile popover drawer, CTA Docs, link GitHub. (`ThemeSwitcher` & `LanguageSwitcher` tetap ada di codebase, default hide/gone).
- [ ] `site-footer.tsx`: Footer terstruktur lintas ekosistem (Produk, Dokumentasi 3 GitHub Pages, Repository 3 SDK + Web, Privasi & Keamanan).

## Phase 4 — Pages & Interactive Views (`src/app/`)
- [ ] `src/app/layout.tsx`: Metadata SEO Frogo URL Ads, JSON-LD (`Organization` + `WebSite`), `SiteHeader`, `SiteFooter`, skip-to-content link.
- [ ] `src/app/page.tsx` (`/`): Product & Developer Overview ala AdMob Home + AdMob Developers (Hero + mock preview visual interstitial SVG/HTML, Trust Strip, 3 Langkah Cara Kerja, Showcase Format Iklan, Platform SDK Hub + Quick Start Tabs, Keamanan & Privasi, FAQ, CTA penutup).
- [ ] `src/app/docs/page.tsx` + `src/app/docs/docs-hub-client.tsx` (`/docs`): Developer Hub dengan Flat Routing (`?platform=android|ios|unity`), jump-link sidebar, Quick Start per platform, arsitektur keamanan, daftar 15 varian kartu, Do/Don't produksi, dan link langsung ke 3 GitHub Pages docs.
- [ ] `src/app/formats/page.tsx` + `src/app/formats/formats-catalog-client.tsx` (`/formats`): Katalog format iklan & 15 varian kartu native dengan filter kategori & platform client-side.
- [ ] `src/app/platforms/page.tsx` (`/platforms`): Matriks perbandingan responsif Android vs iOS vs Unity (sticky header, keyboard-scrollable region) + kartu instalasi & link resmi.
- [ ] `src/app/privacy/page.tsx` (`/privacy`): Prinsip Zero Tracking, WebView/`WKWebView` hardening, URL sanitization, deklarasi Google Play Console Data Safety & App Store Privacy, serta notice Google Play Families Policy.
- [ ] Perbarui `not-found.tsx`, `error.tsx`, `global-error.tsx` untuk brand Frogo URL Ads & static export.

## Phase 5 — Testing & Verifikasi Build Lokal
- [ ] Perbarui test suite agar selaras dengan penghapusan `demo-encryption`, `api/health`, `proxy.ts`, serta tambah test untuk data ekosistem & static metadata.
- [ ] Jalankan:
  - `bun run typecheck`
  - `bun run format:check` (atau `bun run format` lalu verify)
  - `bun run lint`
  - `bun test`
  - `NEXT_PUBLIC_BASE_PATH="/frogo-url-ads" bun run build` (pastikan `./out` berisi seluruh HTML route, `.nojekyll`, `sitemap.xml`, `robots.txt`, `manifest.webmanifest`, dan asset prefix `_next/` tepat `/frogo-url-ads/_next/`).

## Phase 6 — GitHub Actions & Deploy GitHub Pages via GitHub CLI (`gh`)
- [ ] Tambah `.github/workflows/pages.yml` (`build` dengan Bun → `actions/upload-pages-artifact@v3` dari `./out` → `actions/deploy-pages@v4`).
- [ ] Verifikasi `gh auth status` & repo `amirisback/frogo-url-ads`.
- [ ] Aktifkan GitHub Pages (`build_type=workflow`) via `gh api`.
- [ ] Set homepage repository via `gh repo edit amirisback/frogo-url-ads --homepage "https://amirisback.github.io/frogo-url-ads/"`.
- [ ] Commit & push ke branch `master`.
- [ ] Pantau deployment via `gh run list --workflow=pages.yml` dan `gh run watch`.
- [ ] Verifikasi status akhir via `gh api repos/amirisback/frogo-url-ads/pages` dan cek HTTP 200 di `https://amirisback.github.io/frogo-url-ads/` serta seluruh sub-route (`/docs/`, `/formats/`, `/platforms/`, `/privacy/`).
