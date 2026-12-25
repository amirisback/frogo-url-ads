## 🧠 Context

- **Nama Website:** Frogo URL Ads — Official Product Portal & Developer Hub
- **Objective:** Membangun website resmi **Frogo URL Ads** yang menggabungkan:
  1. **Landing page produk / marketing** ala **Google AdMob Home** (`https://admob.google.com/intl/id/home/`) — menjelaskan nilai jual *zero-tracking*, *security-hardened*, *own-URL interstitial ads*, format iklan, studi kasus / preview visual, dan CTA mulai integrasi.
  2. **Developer Hub & Documentation Portal** ala **Google Developers AdMob** (`https://developers.google.com/admob?hl=id`) — pusat dokumentasi lintas platform (Android, iOS, Unity), panduan *Quick Start*, referensi API ringkas, arsitektur keamanan, *Data Safety / App Store Privacy*, serta tautan langsung ke masing-masing repository dan GitHub Pages docs resmi.
- **Project Base:** Repository ini (`https://github.com/amirisback/frogo-url-ads`, branch default `master`) berbasis **Next.js 16.5.1 (App Router)**, **React 19.3.1**, **TypeScript 6.0.3 (Strict Mode)**, **Tailwind CSS v4.3.5**, **Serwist PWA v9.6.0**, dan **Bun v1.4.4**.
- **Target Audience:** Developer Android (Kotlin/Java), developer iOS (Swift/SPM), developer game Unity (C#/UPM), serta publisher/marketer affiliate (Shopee, Tokopedia, TikTok Shop/Affiliate, Google Play, Social Creator).
- **Tujuan Bisnis:** Memperkenalkan ekosistem SDK **Frogo URL Ads** secara profesional, memusatkan akses ke 3 SDK & dokumentasi GitHub Pages, mempermudah adopsi/integrasi developer, dan membangun kepercayaan melalui transparansi *zero-tracking* & *security-hardened*.
- **Target Deployment:** **GitHub Pages** (`https://amirisback.github.io/frogo-url-ads/`) menggunakan **Next.js Static Export** + **GitHub Actions** + **GitHub CLI (`gh`)**.

---

## 📦 Ekosistem SDK & Dokumentasi yang Wajib Disertakan

| Platform | Repository GitHub | GitHub Pages / Docs | Bahasa / Distribusi | Versi & Target | Lisensi | Highlight Utama |
| --- | --- | --- | --- | --- | --- | --- |
| **Android** | https://github.com/amirisback/frogo-url-ads-android | https://amirisback.github.io/frogo-url-ads-android/ | Kotlin / JitPack | `v1.0.0` (`minSdk 24`) | Apache 2.0 | Hardened WebView + ring countdown 0–5s, Direct Image stage (`#0B0D12`, zero Glide/Coil), 15 varian native affiliate card (Shopee 5 varian + CSV, Play Store 5 varian + OG prefetch, Tokopedia Product/Store, TikTok Quiz/Gift/Shop, Social Creator), TikTok official Embed Player, template Google Play Data Safety |
| **iOS** | https://github.com/amirisback/frogo-url-ads-ios | https://amirisback.github.io/frogo-url-ads-ios/ | Swift 5.9+ / Swift Package Manager (SPM) | `v1.0.0` (`iOS 15.0+`) | Apache 2.0 | Hardened `WKWebView`, Direct Images, 15 varian native affiliate card, TikTok official player, 13 interactive iPhone layout previews, live URL Sanitizer tester, panduan App Store Privacy / Data Safety |
| **Unity** | https://github.com/amirisback/frogo-url-ads-unity | https://amirisback.github.io/frogo-url-ads-unity/ | C# / UPM (`com.frogobox.urlads`) | `v1.0.0` (`Unity 2021.3+`) | Apache 2.0 | `AndroidUrlAdsBridge` (bundling AAR `frogo-url-ads-android:1.0.0`), fallback lintas platform pure-Unity uGUI (`UrlInterstitialOverlayView`) untuk Editor/Standalone/iOS/WebGL, hardened WebView, Direct Images, 15 varian native affiliate card, TikTok Embed Player |

> **Catatan data:** Tidak boleh mengarang angka download, rating, atau statistik pengguna fiktif. Gunakan fakta nyata dari metadata/README ketiga repository di atas (versi, platform, lisensi, jumlah varian kartu, dan tautan resmi).

---

## 📋 Requirements

### Halaman yang dibutuhkan

1. **Homepage — Product & Developer Overview** (`/`)
   - Menggabungkan nuansa *AdMob Home* (hero value proposition, manfaat *zero-tracking*, format iklan, showcase platform) dengan pintu masuk cepat ala *AdMob Developers* (kartu SDK Android, iOS, Unity lengkap dengan link repo & docs GitHub Pages).
   - Seksi utama: Hero + CTA (`Mulai Integrasi` & `Lihat Dokumentasi`), Trust Strip (Zero Tracking, Apache 2.0, 3 Platform, 15 Varian Kartu), Cara Kerja (3 langkah sederhana: Pasang SDK → Masukkan URL → Tampilkan Interstitial), Highlight Format Iklan (WebView Hardened, Direct Image Stage, 15 Native Affiliate Cards, TikTok Official Player), Platform SDK Hub (Android / iOS / Unity dengan tab Quick Start ringkas), Keamanan & Privasi (Play Store Data Safety & App Store Privacy), FAQ, dan Footer terstruktur ala Google Developers.
2. **Developer Hub & Documentation Portal** (`/docs`)
   - Tata letak portal developer ala `developers.google.com/admob?hl=id`: navigasi samping / jump links, kartu panduan cepat per platform, ringkasan arsitektur *security-hardened*, daftar lengkap 15 varian kartu affiliate, tautan dalam ke masing-masing GitHub Pages docs (`frogo-url-ads-android`, `frogo-url-ads-ios`, `frogo-url-ads-unity`), dan checklist *Do / Don't* produksi.
   - Menggunakan **Flat Routing + Query Params** (mis. `/docs?platform=android|ios|unity`) — hindari nested dynamic route yang dalam.
3. **Ad Formats & Showcase** (`/formats`)
   - Katalog terstruktur seluruh format iklan yang didukung (Hardened Web Page, Direct Image, Shopee Affiliate, Google Play Store Promo, Tokopedia Product/Store, TikTok Profile/Shop/Affiliate, Social & Creator Card YouTube/IG/X/Lynk.id) lengkap dengan filter platform & kategori.
4. **Platforms Comparison & SDK Directory** (`/platforms`)
   - Perbandingan berdampingan Android vs iOS vs Unity (min version, package manager, rendering engine, fallback strategy, TikTok embed support, panduan privasi, status rilis, link GitHub Repo & GitHub Pages Docs).
5. **Privacy & Security** (`/privacy`)
   - Ringkasan prinsip *Zero Tracking*, hardening WebView/`WKWebView`, sanitasi URL, serta ringkasan deklarasi **Google Play Console Data Safety** dan **App Store Privacy** (tautan rujukan ke bagian `#data-safety` di masing-masing docs GitHub Pages).

### Fitur Utama

- [ ] **Header & Navigasi Ganda Ringkas**: Brand `Frogo URL Ads`, menu utama (`Produk`, `Format Iklan`, `Platform`, `Dokumentasi`, `Privasi`), tombol CTA menuju `/docs` & ikon/link GitHub utama (`amirisback/frogo-url-ads`).
- [ ] **Interactive Platform Quick-Start Switcher**: Tab `Android (Kotlin)` / `iOS (Swift)` / `Unity (C#)` dengan snippet instalasi & inisialisasi yang bisa di-copy satu klik (copy-to-clipboard + feedback visual).
- [ ] **External SDK & Docs Hub Cards**: Setiap kartu platform wajib menampilkan tombol ke **GitHub Repository** dan **GitHub Pages Docs** (`target="_blank" rel="noopener noreferrer"`), metadata nyata (bahasa, versi, min target, lisensi Apache 2.0).
- [ ] **Filter Format Iklan & Pencarian Ringan di `/formats` & `/docs`**: Filter client-side tanpa backend (aman untuk static export GitHub Pages).
- [ ] **Footer Lintas Ekosistem**: Kolom Produk, Dokumentasi (link langsung ke 3 GitHub Pages docs), Repository (link langsung ke 3 repo SDK + repo web), dan Privasi/Keamanan.
- [ ] **SEO & Structured Data**: `metadata` unik per halaman, Open Graph, Twitter Card, JSON-LD (`Organization` / `SoftwareApplication`), `sitemap.ts`, `robots.ts` kompatibel static export.
- [ ] **i18n Siap Pakai (Bahasa Indonesia default + English)**: Semua teks UI wajib disimpan di dictionary `src/dictionaries/id.json` dan `src/dictionaries/en.json` tanpa hardcoded string; komponen `LanguageSwitcher` tetap tersedia di kode namun **default hide/gone** sesuai `GUIDELINE.md` sampai user meminta ditampilkan.
- [ ] **Dark Mode Siap Pakai**: Semua komponen mendukung `:root` (Light) dan `.dark` (Dark) dengan kontras WCAG AA; komponen `ThemeSwitcher` tetap tersedia di kode namun **default hide/gone** sesuai `GUIDELINE.md` sampai user meminta ditampilkan.
- [ ] **Cleanup Template Demo**: Hapus `src/app/demo-encryption/` dan rute server-only yang tidak dipakai (`src/app/api/health/`) sebelum build produksi statis.
- [ ] **Deploy Otomatis ke GitHub Pages via GitHub Actions + GitHub CLI (`gh`)**.

---

## 🎨 Desain & UI

- **Style:** Bersih, modern, developer-trustworthy — menggabungkan kejelasan visual pemasaran **Google AdMob Home** (whitespace lega, hierarki kuat, ilustrasi/diagram UI bersih berbasis SVG/komponen, section band bergantian halus) dengan kerapian navigasi **Google Developers** (grid kartu 3 kolom simetris, code block monospaced rapi, sidebar/anchor jelas, badge metadata ringkas). Hindari *AI slop* (hindari neon berlebihan, gradient text norak, atau card glow acak).
- **Color Palette:** Nuansa profesional terinspirasi ekosistem Google Developers / AdMob (dengan sentuhan identitas Frogo yang segar dan kontras WCAG AA):
  - Light mode: Background `#FFFFFF` / surface `#F8FAFC`, teks `#0F172A` / muted `#475569`, aksen utama biru developer (`#1A73E8` / `#1D4ED8`), aksen sekunder hijau emerald (`#15803D` untuk penanda *Zero Tracking* / *Frogo*), border halus `#E2E8F0`.
  - Dark mode: Background `#0B1120` / surface `#111827`, teks `#F1F5F9` / muted `#94A3B8`, aksen biru terang `#60A5FA`, aksen emerald `#34D399`, border `#1E293B`.
- **Typography:** Gunakan **Geist** (UI/heading) & **Geist Mono** (snippet kode, versi SDK, nama package) yang sudah dikonfigurasi di `src/app/layout.tsx` melalui `next/font/google`.
- **Layout:** Mobile-first, responsive (`375px`, `768px`, `1024px`, `1440px`), container `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`.
- **Dark Mode:** Wajib didukung penuh di seluruh token CSS & komponen.

---

## 🚀 Arsitektur Deployment & GitHub Pages (via GitHub CLI)

Status repo saat ini: `amirisback/frogo-url-ads` bersifat **public**, branch default **`master`**, dan **GitHub Pages belum aktif (HTTP 404)**.

### Konfigurasi Static Export Next.js 16

1. **Adaptasi `next.config.ts`:**
   - Tambahkan `output: "export"`, `images: { unoptimized: true }`, dan `trailingSlash: true`.
   - Konfigurasi `basePath` dan `assetPrefix` untuk subpath GitHub Pages `/frogo-url-ads` saat production build GitHub Pages (mis. lewat env `NEXT_PUBLIC_BASE_PATH="/frogo-url-ads"` agar `bun run dev` di lokal tetap nyaman di `http://localhost:3000/`).
   - Catatan penting: `headers()` tidak dieksekusi oleh server statis GitHub Pages — sesuaikan konfigurasi agar tidak memicu warning/error saat `output: "export"`.
2. **Penyesuaian Fitur Server-Only dari Template:**
   - Hapus `src/app/demo-encryption/` (sesuai `GUIDELINE.md`) dan `src/app/api/health/route.ts` (tidak didukung pada static export).
   - Nonaktifkan atau hapus ketergantungan runtime server (`cookies()` di `i18n-server.ts`, Server Action `i18n-actions.ts`, `src/proxy.ts`, `src/instrumentation.ts`) agar `next build` static export sukses bersih tanpa error dynamic server usage. Gunakan dictionary statis default Bahasa Indonesia (`id`) untuk SSR/SSG export, dan siapkan switcher client-side jika nanti diaktifkan.
   - Pastikan `src/app/manifest.ts`, `src/app/robots.ts`, dan `src/app/sitemap.ts` kompatibel static export (`export const dynamic = "force-static"`).
   - Evaluasi **Serwist PWA** pada `basePath` subpath (`/frogo-url-ads/`): sesuaikan path service worker atau nonaktifkan SW khusus build static export jika menimbulkan error path/scope pada GitHub Pages.
   - Tambahkan file kosong `public/.nojekyll` agar folder `_next/` tidak diblokir Jekyll.
3. **Konfigurasi Environment (`.env` tunggal):**
   - Perbarui `NEXT_PUBLIC_APP_NAME="Frogo URL Ads"`, `NEXT_PUBLIC_SITE_TITLE`, `NEXT_PUBLIC_SITE_DESCRIPTION`, `NEXT_PUBLIC_APP_URL="https://amirisback.github.io/frogo-url-ads"`, dan `NEXT_PUBLIC_BASE_PATH` tanpa menambah file `.env` lain.
4. **GitHub Actions Workflow (`.github/workflows/pages.yml`):**
   - Trigger on `push` ke `master` dan `workflow_dispatch`.
   - Build memakai `oven-sh/setup-bun@v2` + `bun install --frozen-lockfile` + `bun run build` menghasilkan folder `./out`.
   - Upload artifact memakai `actions/upload-pages-artifact@v3` dari `./out` dan deploy memakai `actions/deploy-pages@v4` dengan permission `pages: write`, `id-token: write`, `contents: read`.
5. **Orkestrasi via GitHub CLI (`gh`):**
   - Verifikasi login & repo (`gh auth status`, `gh repo view amirisback/frogo-url-ads`).
   - Aktifkan GitHub Pages dengan build type `workflow`:
     `gh api --method POST repos/amirisback/frogo-url-ads/pages -f build_type=workflow` (atau `PUT` jika sudah aktif).
   - Set homepage URL repository:
     `gh repo edit amirisback/frogo-url-ads --homepage "https://amirisback.github.io/frogo-url-ads/"`.
   - Push perubahan ke branch `master`, lalu pantau deployment via `gh run list --workflow=pages.yml` & `gh run watch`.
   - Verifikasi status akhir via `gh api repos/amirisback/frogo-url-ads/pages` dan cek HTTP 200 di `https://amirisback.github.io/frogo-url-ads/`.

---

## 🔗 Referensi Web

- **Inspirasi Product Landing Page:** https://admob.google.com/intl/id/home/
- **Inspirasi Developer Hub & Docs:** https://developers.google.com/admob?hl=id
- **Android SDK Repo:** https://github.com/amirisback/frogo-url-ads-android
- **Android Docs (GitHub Pages):** https://amirisback.github.io/frogo-url-ads-android/
- **iOS SDK Repo:** https://github.com/amirisback/frogo-url-ads-ios
- **iOS Docs (GitHub Pages):** https://amirisback.github.io/frogo-url-ads-ios/
- **Unity SDK Repo:** https://github.com/amirisback/frogo-url-ads-unity
- **Unity Docs (GitHub Pages):** https://amirisback.github.io/frogo-url-ads-unity/

---

## 🚫 Out of Scope / Non-Goals

- Tidak membangun backend, database, login/auth, dashboard pendapatan iklan, atau sistem billing.
- Tidak menduplikasi seluruh dokumentasi API detail dari ketiga repo SDK — website ini berperan sebagai **product portal + developer hub** yang merangkum konsep inti, Quick Start, perbandingan platform, serta menautkan langsung ke masing-masing GitHub Pages docs resmi sebagai *single source of truth*.
- Tidak menambahkan dependency npm/bun berat di luar kebutuhan UI minimal (ikon inline SVG atau konfirmasi user jika perlu package baru).
- Tidak memodifikasi repository `frogo-url-ads-android`, `frogo-url-ads-ios`, atau `frogo-url-ads-unity`.
