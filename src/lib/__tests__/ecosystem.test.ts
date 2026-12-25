import { describe, it, expect } from "vitest";
import {
  AD_FORMATS,
  SDK_PLATFORMS,
  SUPPORTED_AFFILIATE_PLATFORMS,
  VARIANT_FAMILIES,
} from "@/data/ecosystem";

describe("Frogo URL Ads Ecosystem Data", () => {
  it("should include Android, iOS, and Unity with official GitHub and Pages URLs", () => {
    expect(SDK_PLATFORMS.map((p) => p.id)).toEqual(["android", "ios", "unity"]);

    expect(SDK_PLATFORMS[0]?.repoUrl).toBe(
      "https://github.com/amirisback/frogo-url-ads-android"
    );
    expect(SDK_PLATFORMS[0]?.docsUrl).toBe(
      "https://amirisback.github.io/frogo-url-ads-android/"
    );
    expect(SDK_PLATFORMS[1]?.repoUrl).toBe(
      "https://github.com/amirisback/frogo-url-ads-ios"
    );
    expect(SDK_PLATFORMS[1]?.docsUrl).toBe(
      "https://amirisback.github.io/frogo-url-ads-ios/"
    );
    expect(SDK_PLATFORMS[2]?.repoUrl).toBe(
      "https://github.com/amirisback/frogo-url-ads-unity"
    );
    expect(SDK_PLATFORMS[2]?.docsUrl).toBe(
      "https://amirisback.github.io/frogo-url-ads-unity/"
    );
  });

  it("should define 15 non-repeating native card variants across 3 families", () => {
    expect(VARIANT_FAMILIES).toHaveLength(3);
    const totalVariants = VARIANT_FAMILIES.reduce(
      (sum, f) => sum + f.editorial.length + f.playable.length,
      0
    );
    expect(totalVariants).toBe(15);
  });

  it("should list all 12 supported affiliate platforms with safe OG defaults", () => {
    expect(SUPPORTED_AFFILIATE_PLATFORMS).toHaveLength(12);
    const nonScraped = SUPPORTED_AFFILIATE_PLATFORMS.filter(
      (p) => !p.ogFetchAllowed
    ).map((p) => p.id);
    expect(nonScraped).toContain("youtube");
    expect(nonScraped).toContain("tokopedia");
    expect(nonScraped).toContain("tiktok");
  });

  it("should keep all ad formats linked to valid platforms", () => {
    expect(AD_FORMATS.length).toBeGreaterThanOrEqual(8);
    for (const fmt of AD_FORMATS) {
      expect(fmt.supportedPlatforms.length).toBeGreaterThan(0);
    }
  });
});
