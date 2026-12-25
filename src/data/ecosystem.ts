// Verified ecosystem data sourced directly from the official Frogo URL Ads repositories:
// - https://github.com/amirisback/frogo-url-ads-android
// - https://github.com/amirisback/frogo-url-ads-ios
// - https://github.com/amirisback/frogo-url-ads-unity

export type PlatformId = "android" | "ios" | "unity";

export type FormatCategory =
  "all" | "core" | "marketplace" | "app-promo" | "social-video";

export interface SdkPlatform {
  id: PlatformId;
  name: string;
  shortName: string;
  language: string;
  distribution: string;
  packageCoordinate: string;
  namespace: string;
  version: string;
  minTarget: string;
  license: string;
  repoUrl: string;
  docsUrl: string;
  showcaseUrl: string;
  apiRefUrl: string;
  dataSafetyUrl: string;
  renderingSummary: string;
  fallbackSummary: string;
  releaseNote?: string;
  highlights: string[];
  installLabel: string;
  installCode: string;
  quickStartLabel: string;
  quickStartCode: string;
  csvSnippetLabel: string;
  csvSnippetCode: string;
  qaPresetsCount: number;
  unitTestSummary: string;
}

export interface AdFormatItem {
  id: string;
  category: Exclude<FormatCategory, "all">;
  title: string;
  badge: string;
  description: string;
  apiSymbol: string;
  supportedPlatforms: PlatformId[];
  highlights: string[];
  variantCount?: number;
}

export interface VariantFamily {
  id: string;
  title: string;
  enumAndroid: string;
  enumIos: string;
  enumUnity: string;
  editorial: string[];
  playable: string[];
  supportedFor: string;
}

export interface SupportedAffiliatePlatform {
  id: string;
  label: string;
  androidEnum: string;
  iosEnum: string;
  unityEnum: string;
  ogFetchAllowed: boolean;
  notes: string;
}

export interface ComparisonRow {
  capability: string;
  android: string;
  ios: string;
  unity: string;
}

export interface ConfigOptionRow {
  option: string;
  defaultValue: string;
  behavior: string;
}

export interface PrivacyMatrixRow {
  category: string;
  android: string;
  ios: string;
  unity: string;
  hostAction: string;
}

export interface BestPracticeRow {
  area: string;
  doText: string;
  dontText: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const PORTAL_REPO_URL = "https://github.com/amirisback/frogo-url-ads";
export const PORTAL_PAGES_URL = "https://amirisback.github.io/frogo-url-ads/";
export const AUTHOR_GITHUB_URL = "https://github.com/amirisback";

export const SDK_PLATFORMS: SdkPlatform[] = [
  {
    id: "android",
    name: "Frogo URL Ads Android",
    shortName: "Android",
    language: "Kotlin / Java",
    distribution: "JitPack (AAR)",
    packageCoordinate: "com.github.amirisback:frogo-url-ads-android:1.0.0",
    namespace: "com.frogobox.urlads",
    version: "v1.0.0",
    minTarget: "minSdk 24",
    license: "Apache 2.0",
    repoUrl: "https://github.com/amirisback/frogo-url-ads-android",
    docsUrl: "https://amirisback.github.io/frogo-url-ads-android/",
    showcaseUrl: "https://amirisback.github.io/frogo-url-ads-android/#showcase",
    apiRefUrl:
      "https://amirisback.github.io/frogo-url-ads-android/#api-reference",
    dataSafetyUrl:
      "https://amirisback.github.io/frogo-url-ads-android/#data-safety",
    renderingSummary:
      "Hardened WebView + Safe Browsing + native Views (~390 KB release AAR)",
    fallbackSummary:
      "HTTP preflight + host DNS check, maxFallbackAttempts 0..5",
    releaseNote:
      "Rilis GitHub 1.0.0 tersedia; pastikan koordinat JitPack aktif atau gunakan AAR hasil build lokal.",
    highlights: [
      "Lifecycle mirip AdMob untuk Kotlin, Jetpack Compose, dan Java",
      "15 varian kartu afiliasi native & playable mini-games",
      "Parser CSV Shopee/TikTok RFC-4180 (kolom Komisi dihapus otomatis)",
      "Zero @JavascriptInterface, strict SSL cancel & filterTouchesWhenObscured",
    ],
    installLabel: "settings.gradle.kts & app/build.gradle.kts",
    installCode: `// settings.gradle.kts
dependencyResolutionManagement {
    repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)
    repositories {
        google()
        mavenCentral()
        maven("https://jitpack.io")
    }
}

// app/build.gradle.kts
dependencies {
    implementation("com.github.amirisback:frogo-url-ads-android:1.0.0")
}`,
    quickStartLabel: "Kotlin (Application + Activity)",
    quickStartCode: `import com.frogobox.urlads.api.*
import com.frogobox.urlads.model.*

// 1. Inisialisasi sekali di Application.onCreate()
UrlAdsSdk.initialize(applicationContext) {
    adSources = listOf(
        UrlAdItem(
            id = "promo-app-b",
            url = "https://promo.example.com/app-b",
            title = "Try App B",
            ctaText = "Install Now",
            clickUrl = "https://play.google.com/store/apps/details?id=com.example.appb",
            durationSeconds = 3,
            weight = 3
        )
    )
    rotationStrategy = RotationStrategy.WEIGHTED
    clickBehavior = ClickBehavior.EXTERNAL_BROWSER
    defaultCloseDelaySeconds = 3
    cooldownSeconds = 60
    maxImpressionsPerSession = 5
    allowHttp = false
    allowedDomains = AffiliatePlatform.ALL_DOMAINS
}

// 2. Preload sebelum transisi alami
val interstitial = UrlInterstitialAd(applicationContext)
interstitial.load(object : UrlInterstitialLoadCallback {
    override fun onAdLoaded(adItem: UrlAdItem) { /* siap ditampilkan */ }
    override fun onAdFailedToLoad(error: UrlAdError) { /* lanjutkan alur */ }
})

// 3. Tampilkan saat jeda alami & bersihkan di onDestroy()
if (interstitial.isReady) {
    interstitial.show(activity, object : SimpleUrlInterstitialListener() {
        override fun onAdDismissed(adItem: UrlAdItem) { continueFlow() }
    })
}`,
    csvSnippetLabel: "Shopee / TikTok CSV & Shared Text",
    csvSnippetCode: `val affiliateItems = assets.open("shopee_affiliate_sample.csv").use { stream ->
    AffiliateCsvParser.parse(stream, defaultPlatform = AffiliatePlatform.SHOPEE)
}

UrlAdsSdk.updateSources(affiliateItems)

// Atau parse teks dari tombol Share aplikasi marketplace
val sharedItem = UrlAdItem.fromSharedText(
    "Kaos Polos Hitam https://vt.tokopedia.com/t/ZSxxxx/"
)`,
    qaPresetsCount: 9,
    unitTestSummary: "9 QA preset di :app URL Ads Playground",
  },
  {
    id: "ios",
    name: "Frogo URL Ads iOS",
    shortName: "iOS",
    language: "Swift 5.9+",
    distribution: "Swift Package Manager (SPM)",
    packageCoordinate:
      "https://github.com/amirisback/frogo-url-ads-ios.git (from 1.0.0)",
    namespace: "FrogoUrlAds",
    version: "v1.0.0",
    minTarget: "iOS 15.0+",
    license: "Apache 2.0",
    repoUrl: "https://github.com/amirisback/frogo-url-ads-ios",
    docsUrl: "https://amirisback.github.io/frogo-url-ads-ios/",
    showcaseUrl: "https://amirisback.github.io/frogo-url-ads-ios/#showcase",
    apiRefUrl: "https://amirisback.github.io/frogo-url-ads-ios/#api-reference",
    dataSafetyUrl:
      "https://amirisback.github.io/frogo-url-ads-ios/#data-safety",
    renderingSummary:
      "Hardened WKWebView + nonPersistent data store (zero 3rd-party deps)",
    fallbackSummary:
      "HTTP HEAD/Range preflight + DNS check, maxFallbackAttempts 0...5",
    releaseNote:
      "Ditulis tanpa ketergantungan pihak ketiga (murni Foundation, UIKit, WebKit, AVFoundation, ImageIO, SwiftUI). Showcase docs menampilkan 13 preview interaktif iPhone.",
    highlights: [
      "Mendukung UIKit closures, SwiftUI UrlInterstitialAdController, & async/await",
      "Edge-to-edge di iPhone & modal terpusat 600pt adaptif di iPad",
      "Zero WKScriptMessageHandler, popup blocking, & blokir download berbahaya",
      "Tidak mengimpor AdSupport maupun AppTrackingTransparency (IDFA/ATT free)",
    ],
    installLabel: "Package.swift",
    installCode: `dependencies: [
    .package(
        url: "https://github.com/amirisback/frogo-url-ads-ios.git",
        from: "1.0.0"
    )
],
targets: [
    .target(
        name: "YourApp",
        dependencies: ["FrogoUrlAds"]
    )
]`,
    quickStartLabel: "Swift (UIKit / Swift Concurrency)",
    quickStartCode: `import UIKit
import FrogoUrlAds

// 1. Inisialisasi sekali saat startup aplikasi
UrlAdsSdk.initialize { builder in
    builder.adSources = [
        UrlAdItem(
            url: "https://promo.example.com/app-b",
            id: "promo-app-b",
            title: "Try App B",
            ctaText: "Install Now",
            clickUrl: "https://play.google.com/store/apps/details?id=com.example.appb",
            durationSeconds: 3,
            weight: 3
        )
    ]
    builder.rotationStrategy = .weighted
    builder.clickBehavior = .externalBrowser
    builder.defaultCloseDelaySeconds = 3
    builder.cooldownSeconds = 60
    builder.maxImpressionsPerSession = 5
    builder.allowHttp = false
    builder.allowedDomains = AffiliatePlatform.allDomains
}

// 2. Load & tampilkan dengan async/await
let interstitial = UrlInterstitialAd()

Task { @MainActor in
    do {
        _ = try await interstitial.load()
        if interstitial.isReady {
            interstitial.show(from: viewController, onDismissed: { _ in
                continueFlow()
            })
        }
    } catch {
        continueFlow()
    }
}`,
    csvSnippetLabel: "SwiftUI Controller & CSV Import",
    csvSnippetCode: `import SwiftUI
import FrogoUrlAds

struct ResultView: View {
    @StateObject private var ad = UrlInterstitialAdController()

    var body: some View {
        Button("Continue") {
            if ad.isReady {
                ad.show(onDismissed: { _ in /* lanjut */ })
            }
        }
        .disabled(!ad.isReady)
        .onAppear { ad.load() }
        .onDisappear { ad.destroy() }
    }
}`,
    qaPresetsCount: 4,
    unitTestSummary: "22 XCTest cases across 4 test suites",
  },
  {
    id: "unity",
    name: "Frogo URL Ads Unity",
    shortName: "Unity",
    language: "C# (UPM)",
    distribution: "Unity Package Manager (Git URL)",
    packageCoordinate: "com.frogobox.urlads",
    namespace: "Frogobox.UrlAds",
    version: "v1.0.0",
    minTarget: "Unity 2021.3+",
    license: "Apache 2.0",
    repoUrl: "https://github.com/amirisback/frogo-url-ads-unity",
    docsUrl: "https://amirisback.github.io/frogo-url-ads-unity/",
    showcaseUrl: "https://amirisback.github.io/frogo-url-ads-unity/#showcase",
    apiRefUrl:
      "https://amirisback.github.io/frogo-url-ads-unity/#api-reference",
    dataSafetyUrl:
      "https://amirisback.github.io/frogo-url-ads-unity/#data-safety",
    renderingSummary:
      "Dual-mode: Android AAR Bridge (JNI) + pure-Unity uGUI fallback",
    fallbackSummary:
      "Otomatis beralih ke UrlInterstitialOverlayView di Editor, iOS, Standalone, & WebGL",
    releaseNote:
      "Opsional pasang EDM4U untuk menarik AAR Android frogo-url-ads-android:1.0.0 otomatis dan sertakan keep rules proguard-urlads.txt bila R8 aktif.",
    highlights: [
      "Core C# murni tanpa ketergantungan UnityEngine untuk EditMode & .NET test",
      "Bridge JNI Android untuk paritas penuh WebView & 15 varian kartu native",
      "Fallback uGUI lintas platform (Editor, Standalone, iOS, WebGL)",
      "SafeImageLoader dibatasi 2 MB, timeout 8s, maksimal 3 redirect",
    ],
    installLabel: "Packages/manifest.json",
    installCode: `{
  "dependencies": {
    "com.frogobox.urlads": "https://github.com/amirisback/frogo-url-ads-unity.git"
  }
}`,
    quickStartLabel: "C# (MonoBehaviour)",
    quickStartCode: `using Frogobox.UrlAds.Api;
using Frogobox.UrlAds.Model;
using UnityEngine;

public class AdManager : MonoBehaviour
{
    private UrlInterstitialAd _interstitial;

    private void Start()
    {
        UrlAdsSdk.Initialize(builder =>
        {
            builder
                .AdSources(new[]
                {
                    new UrlAdItem(
                        url: "https://www.tokopedia.com/tokosaya/kaos-polos",
                        title: "Kaos Polos Tokopedia",
                        weight: 3,
                        affiliate: new AffiliateMetadata(
                            platform: AffiliatePlatform.Tokopedia,
                            price: "Rp79.000",
                            soldCount: "2RB+",
                            shopName: "Toko Saya"))
                })
                .RotationStrategy(RotationStrategy.Weighted)
                .ClickBehavior(ClickBehavior.ExternalBrowser)
                .DefaultCloseDelaySeconds(3)
                .CooldownSeconds(60)
                .MaxImpressionsPerSession(5)
                .AllowHttp(false)
                .AllowedDomains(AffiliatePlatformInfo.AllDomains);
        });

        _interstitial = new UrlInterstitialAd();
        _interstitial.Load(new MyAdListener(_interstitial));
    }

    private void OnDestroy()
    {
        _interstitial?.Destroy();
        _interstitial = null;
    }
}`,
    csvSnippetLabel: "Unity TextAsset CSV Import",
    csvSnippetCode: `List<UrlAdItem> items = AffiliateCsvParser.Parse(
    csvTextAsset.text,
    AffiliatePlatform.Shopee
);

UrlAdsSdk.UpdateSources(items);
UrlAdsSdk.ResetSessionFrequencyCap();`,
    qaPresetsCount: 11,
    unitTestSummary: "11 preview native Android + pure C# core tests",
  },
];

export const AD_FORMATS: AdFormatItem[] = [
  {
    id: "web-page",
    category: "core",
    title: "Hardened Web Page Interstitial",
    badge: "Core",
    description:
      "Menampilkan landing page HTTPS pilihan Anda dalam WebView / WKWebView yang dikeraskan, lengkap dengan indikator ring hitung mundur 0–5 detik dan tombol tutup aman.",
    apiSymbol: "AdContentType.WEB_PAGE",
    supportedPlatforms: ["android", "ios", "unity"],
    highlights: [
      "Strict HTTPS default & pembatalan SSL tidak valid",
      "Tanpa bridge JS berbahaya (@JavascriptInterface / WKScriptMessageHandler)",
      "Tombol tutup terbuka otomatis saat error (0s)",
    ],
  },
  {
    id: "direct-image",
    category: "core",
    title: "Direct Image Stage",
    badge: "Core",
    description:
      "Menampilkan materi gambar langsung (image/*) di atas panggung gelap #0B0D12 tanpa perlu library Glide atau Coil di Android.",
    apiSymbol: "AdContentType.IMAGE",
    supportedPlatforms: ["android", "ios", "unity"],
    highlights: [
      "Backdrop gelap #0B0D12 kontras tinggi",
      "JavaScript dinonaktifkan untuk stage gambar",
      "Fallback Unity SafeImageLoader dibatasi 2 MB",
    ],
  },
  {
    id: "shopee-affiliate",
    category: "marketplace",
    title: "Shopee Affiliate Cards",
    badge: "5 Varian",
    description:
      "Kartu produk native untuk tautan afiliasi Shopee lengkap dengan dukungan impor CSV massal RFC-4180 yang otomatis menghapus kolom Komisi.",
    apiSymbol: "AffiliatePlatform.SHOPEE",
    supportedPlatforms: ["android", "ios", "unity"],
    highlights: [
      "3 tata letak editorial + 2 playable mini-games",
      "Prefetch metadata OpenGraph terukur",
      "Klik hanya dipicu melalui tombol CTA",
    ],
    variantCount: 5,
  },
  {
    id: "tokopedia",
    category: "marketplace",
    title: "Tokopedia Product & Store",
    badge: "Native Card",
    description:
      "Mendeteksi otomatis tautan produk maupun toko Tokopedia dari URL penuh atau hasil share-sheet, tanpa melakukan scraping halaman Tokopedia.",
    apiSymbol: "TOKOPEDIA / TOKOPEDIA_STORE",
    supportedPlatforms: ["android", "ios", "unity"],
    highlights: [
      "Deteksi slug toko & nama produk otomatis",
      "Halaman Tokopedia tidak pernah di-scrape",
      "Suplai judul, harga & gambar milik Anda",
    ],
  },
  {
    id: "tiktok-shop",
    category: "marketplace",
    title: "TikTok Shop & Affiliate",
    badge: "Native & Playable",
    description:
      "Dukungan tautan produk shop-id.tokopedia.com, vt.tokopedia.com, serta short-link afiliasi TikTok dengan dukungan playable Gift Picker.",
    apiSymbol: "TIKTOK_PRODUCT / TIKTOK",
    supportedPlatforms: ["android", "ios", "unity"],
    highlights: [
      "Mendukung UrlAdItem.fromSharedText()",
      "Tidak melakukan scraping halaman TikTok",
      "Fallback aman untuk short-link",
    ],
  },
  {
    id: "play-store",
    category: "app-promo",
    title: "Google Play Store App Promo",
    badge: "5 Varian",
    description:
      "Cocok untuk cross-promotion aplikasi sendiri di ekosistem Anda, menampilkan ikon aplikasi, deskripsi, dan tangkapan layar dari OpenGraph.",
    apiSymbol: "AffiliatePlatform.PLAY_STORE",
    supportedPlatforms: ["android", "ios", "unity"],
    highlights: [
      "3 tata letak promo + 2 playable mini-games",
      "Prefetch hingga 6 screenshot (terbatas ukuran)",
      "Kontrol frekuensi & cooldown antar layar",
    ],
    variantCount: 5,
  },
  {
    id: "social-creator",
    category: "social-video",
    title: "Social & Creator Promo Cards",
    badge: "5 Varian",
    description:
      "Mempromosikan kanal YouTube, profil TikTok, Instagram, X, dan Lynk.id dengan ekstraksi @handle otomatis serta varian playable Like Burst & Quiz Poll.",
    apiSymbol: "YOUTUBE / INSTAGRAM / X / LYNK_ID",
    supportedPlatforms: ["android", "ios", "unity"],
    highlights: [
      "Ekstraksi @handle otomatis dari tautan profil",
      "Kartu YouTube hanya memakai aset dari developer",
      "5 varian kartu non-repeating",
    ],
    variantCount: 5,
  },
  {
    id: "tiktok-embed",
    category: "social-video",
    title: "TikTok Official Embed Player",
    badge: "Video",
    description:
      "Tautan penuh tiktok.com/@user/video/{id} diputar dalam kondisi muted di dalam Embed Player resmi TikTok, berdampingan dengan judul, harga, dan tombol CTA.",
    apiSymbol: "TikTokEmbedPlayer",
    supportedPlatforms: ["android", "ios", "unity"],
    highlights: [
      "Memakai player resmi /player/v1/ tanpa scraping",
      "Muted autoplay + CTA belanja jelas",
      "Pada Unity non-Android beralih ke kartu fallback",
    ],
  },
];

export const VARIANT_FAMILIES: VariantFamily[] = [
  {
    id: "shopee-family",
    title: "Shopee, Tokopedia & TikTok Shop",
    enumAndroid: "ShopeeCardVariant",
    enumIos: "ShopeeCardVariant",
    enumUnity: "ShopeeCardVariant",
    editorial: ["FULLBLEED_SCRIM", "FLOATING_GLASS_CARD", "SPLIT_DOCK_COMPACT"],
    playable: ["PLAYABLE_SCRATCH_REVEAL", "PLAYABLE_GIFT_PICKER"],
    supportedFor: "Shopee, Tokopedia Product, TikTok Shop, TikTok Affiliate",
  },
  {
    id: "play-store-family",
    title: "Google Play Store App Promo",
    enumAndroid: "PlayStoreCardVariant",
    enumIos: "PlayStoreCardVariant",
    enumUnity: "PlayStoreCardVariant",
    editorial: [
      "AMBIENT_CENTER_ICON",
      "PLAY_STORE_LISTING",
      "EMERALD_ACCENT_CARD",
    ],
    playable: ["PLAYABLE_TAP_RHYTHM", "PLAYABLE_TRY_SLIDER"],
    supportedFor: "Cross-promo aplikasi Google Play Store",
  },
  {
    id: "social-family",
    title: "Social, Creator & Tokopedia Store",
    enumAndroid: "SocialCardVariant",
    enumIos: "SocialCardVariant",
    enumUnity: "SocialCardVariant",
    editorial: [
      "SPOTLIGHT_CREATOR_HERO",
      "FLOATING_CREATOR_CARD",
      "CREATOR_SHOWCASE_SHEET",
    ],
    playable: ["PLAYABLE_LIKE_BURST", "PLAYABLE_QUIZ_POLL"],
    supportedFor: "YouTube, TikTok Profile, Instagram, X, Lynk.id, Toko",
  },
];

export const SUPPORTED_AFFILIATE_PLATFORMS: SupportedAffiliatePlatform[] = [
  {
    id: "shopee",
    label: "Shopee",
    androidEnum: "SHOPEE",
    iosEnum: ".shopee",
    unityEnum: "Shopee",
    ogFetchAllowed: true,
    notes: "5 varian kartu & impor CSV RFC-4180",
  },
  {
    id: "tokopedia",
    label: "Tokopedia Product",
    androidEnum: "TOKOPEDIA",
    iosEnum: ".tokopedia",
    unityEnum: "Tokopedia",
    ogFetchAllowed: false,
    notes: "Suplai judul & gambar dari developer",
  },
  {
    id: "tokopedia-store",
    label: "Tokopedia Store",
    androidEnum: "TOKOPEDIA_STORE",
    iosEnum: ".tokopediaStore",
    unityEnum: "TokopediaStore",
    ogFetchAllowed: false,
    notes: "Badge slug toko + CTA Kunjungi Toko",
  },
  {
    id: "tiktok-product",
    label: "TikTok Shop Product",
    androidEnum: "TIKTOK_PRODUCT",
    iosEnum: ".tiktokProduct",
    unityEnum: "TikTokProduct",
    ogFetchAllowed: false,
    notes: "Mendukung shop-id.tokopedia.com & vt.tokopedia.com",
  },
  {
    id: "tiktok",
    label: "TikTok Affiliate",
    androidEnum: "TIKTOK",
    iosEnum: ".tiktok",
    unityEnum: "TikTok",
    ogFetchAllowed: false,
    notes: "Mendukung playable Gift Picker",
  },
  {
    id: "tiktok-account",
    label: "TikTok Profile",
    androidEnum: "TIKTOK_ACCOUNT",
    iosEnum: ".tiktokAccount",
    unityEnum: "TikTokAccount",
    ogFetchAllowed: false,
    notes: "Ekstraksi @handle & playable Quiz Poll",
  },
  {
    id: "play-store",
    label: "Google Play Store",
    androidEnum: "PLAY_STORE",
    iosEnum: ".playStore",
    unityEnum: "PlayStore",
    ogFetchAllowed: true,
    notes: "Prefetch ikon, deskripsi & hingga 6 screenshot",
  },
  {
    id: "youtube",
    label: "YouTube",
    androidEnum: "YOUTUBE",
    iosEnum: ".youtube",
    unityEnum: "YouTube",
    ogFetchAllowed: false,
    notes: "Hanya menampilkan aset judul & gambar dari developer",
  },
  {
    id: "instagram",
    label: "Instagram",
    androidEnum: "INSTAGRAM",
    iosEnum: ".instagram",
    unityEnum: "Instagram",
    ogFetchAllowed: true,
    notes: "Ekstraksi @handle & metadata OG terukur",
  },
  {
    id: "x",
    label: "X (Twitter)",
    androidEnum: "X",
    iosEnum: ".x",
    unityEnum: "X",
    ogFetchAllowed: true,
    notes: "Ekstraksi @handle & metadata OG terukur",
  },
  {
    id: "lynk-id",
    label: "Lynk.id",
    androidEnum: "LYNK_ID",
    iosEnum: ".lynkId",
    unityEnum: "LynkId",
    ogFetchAllowed: true,
    notes: "Kartu kreator & produk digital",
  },
  {
    id: "other",
    label: "Custom HTTPS URL",
    androidEnum: "OTHER",
    iosEnum: ".other",
    unityEnum: "Other",
    ogFetchAllowed: true,
    notes: "WebView / WKWebView hardened fallback",
  },
];

export const PLATFORM_COMPARISON_ROWS: ComparisonRow[] = [
  {
    capability: "Versi & Lisensi",
    android: "v1.0.0 · Apache 2.0",
    ios: "v1.0.0 · Apache 2.0",
    unity: "v1.0.0 · Apache 2.0",
  },
  {
    capability: "Minimum Target",
    android: "Android minSdk 24 (API 24+)",
    ios: "iOS 15.0+ · Swift 5.9+ · Xcode 15+",
    unity: "Unity 2021.3.0f1+",
  },
  {
    capability: "Package Manager",
    android: "JitPack (Maven/Gradle)",
    ios: "Swift Package Manager (SPM)",
    unity: "Unity Package Manager (Git URL)",
  },
  {
    capability: "Namespace / Package",
    android: "com.frogobox.urlads",
    ios: "FrogoUrlAds",
    unity: "com.frogobox.urlads (Frogobox.UrlAds)",
  },
  {
    capability: "Engine Rendering Web",
    android: "Hardened WebView + Safe Browsing",
    ios: "Hardened WKWebView (nonPersistent)",
    unity: "Android AAR Bridge / uGUI fallback",
  },
  {
    capability: "15 Varian Kartu Native",
    android: "Penuh (native Views)",
    ios: "Penuh (UIKit / SwiftUI)",
    unity: "Penuh di Android AAR; overlay uGUI di platform lain",
  },
  {
    capability: "TikTok Embed Player",
    android: "Ya (/player/v1/ muted)",
    ios: "Ya (/player/v1/ muted)",
    unity: "Ya di Android AAR; kartu fallback di platform lain",
  },
  {
    capability: "CSV Affiliate Import",
    android: "Ya (AffiliateCsvParser RFC-4180)",
    ios: "Ya (AffiliateCsvParser RFC-4180)",
    unity: "Ya (string & Stream overload)",
  },
  {
    capability: "Dependensi Pihak Ketiga",
    android: "Core pure Android View (~390 KB AAR)",
    ios: "Nol (hanya Apple system frameworks)",
    unity: "Pure C# core; opsional EDM4U untuk AAR Android",
  },
  {
    capability: "Proteksi Tapjacking / Overlay",
    android: "filterTouchesWhenObscured = true",
    ios: "Edge-to-edge + modal 600pt iPad",
    unity: "Native AAR atau Canvas sortingOrder 32000",
  },
  {
    capability: "Tracking & Advertising ID",
    android: "Nol (tanpa AD_ID)",
    ios: "Nol (tanpa IDFA / ATT)",
    unity: "Nol (tanpa AD_ID / IDFA)",
  },
];

export const CONFIG_OPTIONS: ConfigOptionRow[] = [
  {
    option: "rotationStrategy",
    defaultValue: "SEQUENTIAL",
    behavior: "SEQUENTIAL, RANDOM (tanpa pengulangan beruntun), atau WEIGHTED.",
  },
  {
    option: "defaultCloseDelaySeconds",
    defaultValue: "3",
    behavior: "Dibatasi 0..5 detik (Better Ads). Layar error terbuka di 0s.",
  },
  {
    option: "loadTimeoutMillis",
    defaultValue: "10_000",
    behavior: "Dibatasi 3_000..30_000 ms per permintaan pemuatan.",
  },
  {
    option: "maxFallbackAttempts",
    defaultValue: "2",
    behavior:
      "Dibatasi 0..5 percobaan cadangan bila URL gagal preflight / DNS.",
  },
  {
    option: "cooldownSeconds",
    defaultValue: "0",
    behavior: "Jeda minimum antar tayangan memakai jam monotonik.",
  },
  {
    option: "maxImpressionsPerSession",
    defaultValue: "null / nil",
    behavior:
      "Batas tayangan per sesi aplikasi (kosong atau <= 0 = tak terbatas).",
  },
  {
    option: "clickBehavior",
    defaultValue: "EXTERNAL_BROWSER",
    behavior: "EXTERNAL_BROWSER, IN_APP_WEBVIEW, atau CALLBACK_ONLY.",
  },
  {
    option: "allowHttp",
    defaultValue: "false",
    behavior: "Hanya HTTPS secara default demi keamanan produksi.",
  },
  {
    option: "allowedDomains / blockedDomains",
    defaultValue: "empty",
    behavior: "Pencocokan dot-boundary ketat; blockedDomains selalu menang.",
  },
];

export const PRIVACY_MATRIX_ROWS: PrivacyMatrixRow[] = [
  {
    category: "Data dikirim ke Frogobox",
    android: "Tidak ada (nol endpoint telemetri)",
    ios: "Tidak ada (nol endpoint analitik)",
    unity: "Tidak ada (nol endpoint telemetri)",
    hostAction: "Tidak ada tindakan diperlukan",
  },
  {
    category: "Advertising ID (AD_ID / IDFA)",
    android: "Tidak diminta & tidak diakses",
    ios: "Tidak mengimpor AdSupport / ATT",
    unity: "Tidak diminta & tidak diakses",
    hostAction: "Pilih 'No' kecuali SDK lain di app Anda memakainya",
  },
  {
    category: "Koneksi ke server lain",
    android: "URL iklan Anda, host media, OG diizinkan & TikTok Embed Player",
    ios: "URL iklan Anda, CDN media, OG diizinkan & TikTok Embed Player",
    unity: "Sama dengan Android AAR / host media fallback uGUI",
    hostAction: "Deklarasikan praktik data halaman yang Anda kendalikan",
  },
  {
    category: "Cookies & penyimpanan",
    android:
      "Third-party cookies nonaktif; halaman tetap bisa pakai first-party",
    ios: "URLSession cookie-less & WKWebsiteDataStore.nonPersistent()",
    unity: "Mengikuti Android AAR (tanpa third-party cookies)",
    hostAction: "Periksa penyimpanan cookie/localStorage landing page Anda",
  },
  {
    category: "Izin sistem",
    android: "Hanya android.permission.INTERNET",
    ios: "Tanpa izin runtime tambahan",
    unity: "Hanya android.permission.INTERNET (via AAR)",
    hostAction: "Tidak ada izin runtime berbahaya",
  },
];

export const BEST_PRACTICES: BestPracticeRow[] = [
  {
    area: "Lifecycle & Memori",
    doText:
      "Inisialisasi sekali saat startup, preload lebih awal, cek isReady sebelum show(), dan panggil destroy() saat teardown.",
    dontText:
      "Menyimpan referensi Activity/ViewController secara statis atau memanggil show() pada layar yang sedang ditutup.",
  },
  {
    area: "Keamanan",
    doText:
      "Pertahankan allowHttp = false, kunci allowedDomains (atau AffiliatePlatform.ALL_DOMAINS), dan batasi logging hanya saat debug.",
    dontText:
      "Merilis produksi dengan allowHttp = true, melonggarkan verifikasi SSL/TLS, atau mengekspos kolom komisi afiliasi.",
  },
  {
    area: "Pengalaman Pengguna & Policy",
    doText:
      "Tampilkan hanya di jeda alami (selesai level/tugas), atur cooldownSeconds >= 60, serta jaga close delay 0–5 detik.",
    dontText:
      "Menampilkan interstitial saat cold launch, membajak tombol Back/Escape, atau menargetkan anak-anak.",
  },
  {
    area: "Ketahanan Fallback",
    doText:
      "Sediakan beberapa URL sehat (maxFallbackAttempts 2..3) dan lanjutkan alur pengguna dengan mulus saat gagal memuat.",
    dontText:
      "Memblokir navigasi menunggu preflight atau melakukan retry load() dalam loop rapat saat error.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "own-urls",
    question: "Apakah Frogo URL Ads memerlukan server iklan pihak ketiga?",
    answer:
      "Tidak. Anda menentukan sendiri daftar URL melalui array statis, file CSV Shopee/TikTok Affiliate, Firebase Remote Config, Firestore, atau API milik Anda dan dapat menggantinya secara atomik saat runtime.",
  },
  {
    id: "zero-tracking",
    question: "Apa maksud klaim zero-tracking di SDK ini?",
    answer:
      "Core SDK tidak mengirim telemetri ke Frogobox, tidak mengakses AD_ID atau IDFA/ATT, dan tidak menanamkan SDK analitik pihak ketiga. Perangkat hanya menghubungi URL iklan, host media, halaman OG yang diizinkan, serta Embed Player resmi TikTok saat Anda memutar video TikTok.",
  },
  {
    id: "scraping",
    question:
      "Apakah SDK melakukan scraping ke YouTube, Tokopedia, atau TikTok?",
    answer:
      "Tidak. SDK tidak membaca halaman YouTube, Tokopedia, maupun TikTok. Untuk platform tersebut, suplai title dan media yang Anda miliki izinnya. Video TikTok penuh diputar lewat Embed Player resmi TikTok (/player/v1/).",
  },
  {
    id: "families",
    question:
      "Apakah boleh digunakan pada aplikasi yang menargetkan anak-anak?",
    answer:
      "Tidak. Frogo URL Ads bukan SDK iklan tersertifikasi Google Play Families. Jangan gunakan SDK ini untuk menayangkan iklan kepada audiens anak-anak.",
  },
  {
    id: "unity-ios",
    question:
      "Bagaimana perilaku Frogo URL Ads Unity di iOS, Editor, dan WebGL?",
    answer:
      "Di Android dengan AAR terpasang, SDK menggunakan bridge JNI native penuh. Di Editor, Standalone, iOS, WebGL, atau Android tanpa AAR, SDK otomatis memakai fallback pure-Unity uGUI (UrlInterstitialOverlayView).",
  },
];
