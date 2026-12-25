import { describe, it, expect } from "vitest";
import manifest from "@/app/manifest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { generateMetadata } from "@/app/layout";
import NotFound from "@/app/not-found";
import HomePage from "@/app/page";
import DocsPage from "@/app/docs/page";
import FormatsPage from "@/app/formats/page";
import PlatformsPage from "@/app/platforms/page";
import PrivacyPage from "@/app/privacy/page";

describe("E2E Static Portal Routes & Metadata", () => {
  it("should generate compliant PWA Web Manifest for Frogo URL Ads", () => {
    const manifestData = manifest();
    expect(manifestData.name).toBe("Frogo URL Ads");
    expect(manifestData.display).toBe("standalone");
    expect(manifestData.start_url).toBeDefined();
    expect(manifestData.icons?.length).toBeGreaterThanOrEqual(2);
  });

  it("should generate compliant robots.txt route structure", () => {
    const robotsData = robots();
    expect(robotsData.rules).toBeDefined();
    expect(robotsData.sitemap).toContain("/sitemap.xml");
    expect(robotsData.host).toBeDefined();
  });

  it("should generate sitemap.xml containing all 5 portal routes", () => {
    const sitemapData = sitemap();
    expect(sitemapData).toHaveLength(5);
    const urls = sitemapData.map((entry) => entry.url);
    expect(urls.some((u) => u.endsWith("/docs/"))).toBe(true);
    expect(urls.some((u) => u.endsWith("/formats/"))).toBe(true);
    expect(urls.some((u) => u.endsWith("/platforms/"))).toBe(true);
    expect(urls.some((u) => u.endsWith("/privacy/"))).toBe(true);
  });

  it("should generate comprehensive root layout metadata", async () => {
    const meta = await generateMetadata();
    expect(meta.title).toContain("Frogo URL Ads");
    expect(meta.description).toBeDefined();
    expect(meta.openGraph).toBeDefined();
    expect(meta.twitter).toBeDefined();
  });

  it("should render all static Server Component pages cleanly", async () => {
    expect(await HomePage()).toBeDefined();
    expect(await DocsPage()).toBeDefined();
    expect(await FormatsPage()).toBeDefined();
    expect(await PlatformsPage()).toBeDefined();
    expect(await PrivacyPage()).toBeDefined();
    expect(await NotFound()).toBeDefined();
  });
});
