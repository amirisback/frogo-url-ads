# Frogo URL Ads — Portal Produk & Developer Hub

Portal produk dan pusat dokumentasi resmi untuk **Frogo URL Ads**, SDK iklan interstitial berbasis URL tanpa pelacakan (_zero tracking_) dan _security-hardened_ untuk **Android (Kotlin)**, **iOS (Swift)**, dan **Unity (C#)**.

Situs ini dibangun menggunakan **Next.js 16.5 (App Router, Static Export)**, **React 19.3**, **Tailwind CSS v4.3**, dan **TypeScript 6 (Strict Mode)**, lalu di-deploy secara otomatis ke **GitHub Pages**.

- **Website Resmi**: https://amirisback.github.io/frogo-url-ads/
- **Repository Portal**: https://github.com/amirisback/frogo-url-ads
- **Lisensi**: Apache License 2.0

---

## Ekosistem SDK Resmi

| Platform    | Bahasa & Target              | Distribusi                      | Repository                                                                   | Dokumentasi                                                         |
| ----------- | ---------------------------- | ------------------------------- | ---------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| **Android** | Kotlin / Java (`minSdk 24+`) | JitPack (AAR)                   | [frogo-url-ads-android](https://github.com/amirisback/frogo-url-ads-android) | [GitHub Pages](https://amirisback.github.io/frogo-url-ads-android/) |
| **iOS**     | Swift 5.9+ (`iOS 15.0+`)     | Swift Package Manager           | [frogo-url-ads-ios](https://github.com/amirisback/frogo-url-ads-ios)         | [GitHub Pages](https://amirisback.github.io/frogo-url-ads-ios/)     |
| **Unity**   | C# (`Unity 2021.3+`)         | Unity Package Manager (Git URL) | [frogo-url-ads-unity](https://github.com/amirisback/frogo-url-ads-unity)     | [GitHub Pages](https://amirisback.github.io/frogo-url-ads-unity/)   |

> **Catatan**: Frogo URL Ads bukan produk resmi Google atau Google AdMob, dan bukan SDK tersertifikasi Google Play Families.

---

## Halaman & Fitur Portal

| Route         | Deskripsi                                                                                                                                                                                      |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`           | Halaman utama produk: ringkasan fitur, alur integrasi 3 langkah, cuplikan Quick Start lintas platform, sorotan privasi, dan FAQ.                                                               |
| `/formats/`   | Katalog format iklan dengan filter kategori (Web Page, Direct Image, Marketplace, App Promo, Social & Video) dan matriks 15 varian kartu native (9 editorial + 6 playable mini-games).         |
| `/platforms/` | Perbandingan teknis Android, iOS, dan Unity (target minimum, distribusi, rendering engine, fallback, dan privasi).                                                                             |
| `/docs/`      | Developer Hub: tautan dokumentasi SDK, instalasi & Quick Start siap salin, ringkasan `UrlAdsConfig`, 12 platform afiliasi yang terdeteksi otomatis, dan praktik terbaik produksi (Do / Don't). |
| `/privacy/`   | Empat pilar keamanan (HTTPS-only default, dot-boundary allowlist, hardened web rendering, no scraping) serta ringkasan Google Play Data Safety & App Store Privacy.                            |

### Kapabilitas Teknis Portal

- **Static Export (`output: "export"`)**: Seluruh halaman dirender menjadi HTML statis di `out/` lengkap dengan `trailingSlash: true` dan `images.unoptimized: true` untuk kompatibilitas GitHub Pages.
- **Dukungan Subpath (`NEXT_PUBLIC_BASE_PATH`)**: Helper `withBasePath()` di `src/lib/site.ts` memastikan aset di `public/` dan manifest PWA akurat saat di-host pada subpath `/frogo-url-ads`.
- **SEO & Structured Data**: Generator metadata, `robots.ts`, `sitemap.ts`, serta JSON-LD (`Organization`, `WebSite`, `SoftwareSuite`) di `src/lib/seo.ts`.
- **PWA Manifest & Metadata**: `manifest.ts`, ikon PNG/SVG (`192x192`, `512x512`), dan tema adaptif light/dark (`next-themes`).
- **Build-Time i18n**: Dictionary Bahasa Indonesia (`id`, default) dan Inggris (`en`) diselesaikan saat build melalui `NEXT_PUBLIC_DEFAULT_LOCALE` agar aman untuk static export.
- **Testing & CI**: Unit test dengan **Bun Test**, workflow E2E (`e2e/`), browser E2E dengan **Playwright** (`playwright/`), serta pipeline GitHub Actions untuk CI PR dan deployment GitHub Pages.

---

## Struktur Folder

```text
frogo-url-ads/
├── .github/workflows/
│   ├── ci.yml                       # CI PR (typecheck, format:check, lint, test, build)
│   └── pages.yml                    # Build static export & deploy ke GitHub Pages
├── cli/                             # CLI helper lokal (bun run cli)
├── e2e/                             # Integration workflow test suite
├── playwright/                      # Real-browser E2E suite (Playwright)
├── public/                          # Aset statis, ikon PWA, dan .nojekyll
├── prompt_ai/                       # Spesifikasi prompt & rencana portal
├── src/
│   ├── app/
│   │   ├── _components/             # Komponen UI bersama (header, footer, cards, tabs, switcher)
│   │   ├── docs/                    # Halaman Developer Hub & Dokumentasi
│   │   ├── formats/                 # Halaman Katalog Format Iklan & 15 Varian Kartu
│   │   ├── platforms/               # Halaman Perbandingan Platform SDK
│   │   ├── privacy/                 # Halaman Privasi, Keamanan & Data Safety
│   │   ├── error.tsx                # Route-segment error boundary
│   │   ├── favicon.ico
│   │   ├── global-error.tsx         # Root document error boundary
│   │   ├── globals.css              # Design tokens & Tailwind CSS v4
│   │   ├── layout.tsx               # Root layout (ThemeProvider, SEO, JSON-LD)
│   │   ├── loading.tsx              # Loading fallback skeleton
│   │   ├── manifest.ts              # Web App Manifest PWA (force-static)
│   │   ├── not-found.tsx            # Halaman 404
│   │   ├── page.tsx                 # Halaman utama portal
│   │   ├── providers.tsx            # Wrapper ThemeProvider (next-themes)
│   │   ├── robots.ts                # Generator robots.txt
│   │   ├── sitemap.ts               # Generator sitemap.xml
│   │   └── sw.ts                    # Source service worker (Serwist)
│   ├── data/
│   │   └── ecosystem.ts             # Data terverifikasi SDK Android, iOS, Unity, format & FAQ
│   ├── dictionaries/
│   │   ├── en.json                  # Terjemahan Inggris
│   │   └── id.json                  # Terjemahan Indonesia (default)
│   ├── i18n/
│   │   └── config.ts                # Daftar locale & tipe Locale
│   └── lib/
│       ├── __tests__/               # Unit tests (ecosystem, seo, i18n, env, dll.)
│       ├── crypto.ts                # Utilitas enkripsi AES-256-GCM (warisan template)
│       ├── dictionaries.ts          # Dictionary loader
│       ├── env.ts                   # Validasi environment variables
│       ├── i18n-server.ts           # Static-export safe locale resolver
│       ├── obfuscator.ts            # Utilitas obfuscation ID Sqids (warisan template)
│       ├── rate-limiter.ts          # Utilitas rate limiter in-memory (warisan template)
│       ├── security-guards.ts       # Utilitas deteksi probe/scanner (warisan template)
│       ├── seo.ts                   # Helper metadata SEO & JSON-LD
│       └── site.ts                  # Helper SITE_URL, BASE_PATH, dan withBasePath()
├── .env                             # Konfigurasi environment tunggal
├── AGENTS.md                        # Aturan AI agent proyek
├── GUIDELINE.md                     # Panduan coding & arsitektur proyek
├── LICENSE                          # Apache License 2.0
├── bunfig.toml                      # Konfigurasi Bun test runner
├── eslint.config.mjs                # Konfigurasi ESLint v10
├── next.config.ts                   # Konfigurasi Next.js Static Export
├── package.json                     # Dependensi & skrip proyek
├── playwright.config.ts             # Konfigurasi Playwright
├── test-setup.ts                    # Mock setup test runner
└── tsconfig.json                    # Konfigurasi TypeScript Strict
```

---

## Panduan Pengembangan Lokal

### Prasyarat

- **Bun** (disarankan versi `1.4.4` atau terbaru sesuai `packageManager` di `package.json`).

### Instalasi Dependensi

```bash
bun install
```

Untuk menjalankan E2E browser dengan Playwright pertama kali:

```bash
bunx playwright install chromium
```

### Menjalankan Development Server

```bash
bun run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

### Perintah Verifikasi & Build

```bash
bun run typecheck      # Pemeriksaan tipe TypeScript
bun run format:check   # Cek format kode Prettier
bun run format         # Auto-format kode dengan Prettier
bun run lint           # Pemeriksaan ESLint
bun test               # Jalankan unit tests
bun run test:e2e       # Jalankan workflow test suite (e2e/)
bun run build          # Build static export ke folder out/
bun run test:browser   # Jalankan Playwright E2E (membutuhkan build)
```

---

## Deployment GitHub Pages

Deployment dikelola oleh workflow [`.github/workflows/pages.yml`](.github/workflows/pages.yml) yang otomatis berjalan pada setiap push ke branch `master` atau manual via `workflow_dispatch`:

1. `bun install --frozen-lockfile`
2. `bun run typecheck`
3. `bun test`
4. `bun run build` dengan:
   - `NEXT_PUBLIC_APP_URL=https://amirisback.github.io/frogo-url-ads`
   - `NEXT_PUBLIC_BASE_PATH=/frogo-url-ads`
5. Memastikan `out/.nojekyll` tersedia agar aset `_next/` tidak diabaikan GitHub Pages.
6. Upload dan deploy `./out` ke environment `github-pages`.

Pull request ke branch `master` diverifikasi melalui [`.github/workflows/ci.yml`](.github/workflows/ci.yml) (`typecheck`, `format:check`, `lint`, `test`, dan `build`).

---

## Environment Variables

Proyek ini menggunakan satu file `.env` tunggal tanpa file `.env` tambahan (`.env.local`, `.env.development`, `.env.production`, maupun `.env.example`).

Variabel utama yang digunakan portal:

- `NEXT_PUBLIC_APP_URL`: URL publik situs untuk SEO metadata, `robots.txt`, dan `sitemap.xml` (default: `https://amirisback.github.io/frogo-url-ads`).
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`: Token verifikasi Google Search Console (metode "HTML tag"); kosongkan bila belum dipakai.
- `NEXT_PUBLIC_BASE_PATH`: Prefix subpath untuk hosting GitHub Pages (contoh: `/frogo-url-ads`, kosong untuk root domain).
- `NEXT_PUBLIC_DEFAULT_LOCALE`: Bahasa default saat static export di-build (`id` atau `en`; default `id`).
- `NEXT_PUBLIC_APP_NAME`, `NEXT_PUBLIC_APP_VERSION`, `NEXT_PUBLIC_ENABLE_PWA`, `NEXT_PUBLIC_SITE_TITLE`, `NEXT_PUBLIC_SITE_DESCRIPTION`: Metadata & flag konfigurasi aplikasi.

> **Catatan**: Variabel `ENCRYPTION_KEY`, `SQIDS_ALPHABET`, `NEXT_PUBLIC_API_BASE_URL`, dan `NEXT_PUBLIC_API_TIMEOUT` masih terdaftar untuk utilitas warisan template dan unit test di `src/lib/`. Jangan commit nilai secret produksi ke repository.

---

## Lisensi

Proyek ini dilisensikan di bawah **Apache License 2.0**. Lihat file [LICENSE](LICENSE) untuk detail lengkap.
