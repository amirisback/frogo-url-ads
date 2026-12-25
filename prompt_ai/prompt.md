Bertindak sebagai **Senior Frontend Engineer & DevOps Engineer** yang expert di:

- Next.js 16 (App Router, Static Export `output: "export"`, React 19)
- TypeScript 6 (Strict Mode)
- Tailwind CSS v4 (Design Tokens, Light/Dark Mode, Responsive Mobile-First)
- SEO, Accessibility (WCAG AA), & Web Performance
- GitHub Actions & GitHub CLI (`gh`) untuk publikasi **GitHub Pages**

**WAJIB baca `GUIDELINE.md`, `AGENTS.md`, `prompt_ai/requirement.md`, dan dokumentasi Next.js 16 di `node_modules/next/dist/docs/` sebelum menulis kode.**

## 🧠 Context & 📋 Requirements

- Referensi utama kebutuhan: `prompt_ai/requirement.md`
- Referensi visual & struktur informasi:
  - Product Landing Page: https://admob.google.com/intl/id/home/
  - Developer Hub & Docs Portal: https://developers.google.com/admob?hl=id
- Repository web ini: https://github.com/amirisback/frogo-url-ads (branch default: `master`)
- Target publish GitHub Pages: https://amirisback.github.io/frogo-url-ads/
- Ekosistem SDK & GitHub Pages docs yang WAJIB disertakan:
  1. **Android**: https://github.com/amirisback/frogo-url-ads-android | Docs: https://amirisback.github.io/frogo-url-ads-android/
  2. **iOS**: https://github.com/amirisback/frogo-url-ads-ios | Docs: https://amirisback.github.io/frogo-url-ads-ios/
  3. **Unity**: https://github.com/amirisback/frogo-url-ads-unity | Docs: https://amirisback.github.io/frogo-url-ads-unity/

## ⚠️ Constraints & Rules

1. **Kepatuhan `GUIDELINE.md` & `AGENTS.md`:**
   - Gunakan App Router (`src/app/`), Server Components sebagai default (`"use client"` hanya untuk komponen interaktif seperti tab switcher, copy button, filter, mobile nav).
   - TypeScript strict mode — dilarang `any`, dilarang suppress warning (`@ts-ignore`, `eslint-disable`, dll).
   - Styling hanya memakai Tailwind CSS v4 + CSS variables di `@theme inline` (`src/app/globals.css`). Dilarang inline CSS.
   - Semua string UI wajib diambil dari dictionary (`src/dictionaries/id.json` & `src/dictionaries/en.json`). Bahasa default: **Bahasa Indonesia (`id`)**.
   - Komponen `ThemeSwitcher` dan `LanguageSwitcher` tetap ada di codebase tetapi **default hide/gone** di UI utama sampai diminta user.
   - Gunakan `next/image` untuk gambar (dengan `images: { unoptimized: true }` untuk static export), dan SVG bersih untuk ikon/ilustrasi UI ringan.
   - Gunakan **1 file `.env` tunggal** (dilarang membuat `.env.local`, `.env.production`, `.env.example`, dll).
   - Gunakan **Flat Routing + query params** (mis. `/docs?platform=android`), hindari nested dynamic routes.
   - Jangan install dependency baru tanpa konfirmasi user.
   - Hapus `src/app/demo-encryption/` dan endpoint server-only yang tidak diperlukan di static export.

2. **Kesiapan GitHub Pages Static Export (Next.js 16):**
   - Aktifkan `output: "export"`, `images: { unoptimized: true }`, `trailingSlash: true`, serta `basePath`/`assetPrefix` dinamis berbasis env (kosong saat dev lokal, `/frogo-url-ads` saat build GitHub Pages).
   - Tambahkan `public/.nojekyll`.
   - Adaptasi bagian server-only template (`cookies()` di `i18n-server.ts`, Server Action `i18n-actions.ts`, `src/app/api/health/route.ts`, `src/proxy.ts`, `src/instrumentation.ts`, `headers()` di `next.config.ts`) agar static export `./out` berhasil 100% tanpa error build.
   - Pastikan `manifest.ts`, `robots.ts`, dan `sitemap.ts` memakai `export const dynamic = "force-static"` dan URL produksi mengarah ke `https://amirisback.github.io/frogo-url-ads`.
   - Pastikan Serwist PWA tidak memicu error scope/path di subpath `/frogo-url-ads/` (sesuaikan atau nonaktifkan aman pada static export build jika diperlukan).

3. **Publikasi & Verifikasi via GitHub CLI (`gh`):**
   - Buat workflow `.github/workflows/pages.yml` (`build` dengan Bun → `actions/upload-pages-artifact@v3` dari `./out` → `actions/deploy-pages@v4`).
   - Gunakan `gh` untuk:
     - Mengecek `gh auth status` & info repo `amirisback/frogo-url-ads`
     - Mengaktifkan GitHub Pages (`build_type=workflow`) lewat `gh api`
     - Mengatur `homepage` repo ke `https://amirisback.github.io/frogo-url-ads/` via `gh repo edit`
     - Memantau eksekusi workflow via `gh run list` / `gh run watch`
     - Memverifikasi status Pages & HTTP 200 di URL publik

4. **Integritas Data & Anti-Slop:**
   - Gunakan data nyata dari ketiga repo (`frogo-url-ads-android`, `frogo-url-ads-ios`, `frogo-url-ads-unity`) — disimpan terstruktur dalam file data TypeScript/JSON lokal (mis. `src/data/ecosystem.ts`).
   - Dilarang mengarang metrik pengguna, testimoni palsu, rating fiktif, atau klaim yang tidak didukung README repo.
   - Desain terinspirasi kejelasan Google AdMob Home + Google Developers Docs, bebas klise *AI slop*, mobile-first, dan mendukung Light/Dark mode penuh.

## 📤 Format Output

- **Bahasa:** Bahasa Indonesia (default UI & penjelasan; kode & nama identifier tetap Bahasa Inggris).
- **Code:** Lengkap, TypeScript strict, production-ready, siap dijalankan di lokal (`bun run dev`) dan diekspor statis (`bun run build`) ke `./out`.
- **Penjelasan:** Singkat — fokus pada keputusan arsitektur, file yang diubah, hasil verifikasi build/test, dan status deployment GitHub Pages.
- **Urutan pengerjaan:**
  1. Audit template & adaptasi Next.js 16 untuk static export (hapus `demo-encryption/`, `api/health/`, sesuaikan `next.config.ts`, `i18n`, `.env`, `.nojekyll`, SEO routes).
  2. Setup design tokens di `src/app/globals.css`, data ekosistem terstruktur (`src/data/`), serta dictionary `src/dictionaries/id.json` dan `src/dictionaries/en.json`.
  3. Bangun shared components (`site-header`, `site-footer`, `platform-card`, `code-snippet-tabs`, `copy-button`, `section-heading`, dll).
  4. Bangun halaman: `/` (Product & Developer Overview), `/docs` (Developer Hub), `/formats` (Katalog Format Iklan), `/platforms` (Perbandingan SDK), `/privacy` (Zero Tracking & Data Safety).
  5. Verifikasi lokal: `bun run typecheck`, `bun run format:check`, `bun run lint`, `bun test`, `bun run build` (pastikan `./out` terbentuk valid termasuk subpath asset).
  6. Setup `.github/workflows/pages.yml`, aktifkan GitHub Pages & set homepage via `gh`, push ke `master`, pantau deployment dengan `gh run watch`, lalu verifikasi URL live `https://amirisback.github.io/frogo-url-ads/`.

### Phase

- Buatkan Atomic Phase untuk proses pengerjaan website & deployment GitHub Pages ini, simpan dalam bentuk `.md` di `prompt_ai/plan/`.
