import type { ReactNode } from "react";
import type { AdFormatItem } from "@/data/ecosystem";

const TILE_BY_CATEGORY: Record<AdFormatItem["category"], string> = {
  core: "bg-art-mist",
  marketplace: "bg-art-bloom",
  "app-promo": "bg-lime",
  "social-video": "bg-art-sun",
};

const cta = (
  <rect
    x="78"
    y="142"
    width="84"
    height="18"
    rx="9"
    className="fill-art-pad-dark"
  />
);

const lines = (y: number) => (
  <>
    <rect
      x="78"
      y={y}
      width="66"
      height="7"
      rx="3.5"
      className="fill-art-ink"
    />
    <rect
      x="78"
      y={y + 12}
      width="48"
      height="6"
      rx="3"
      className="fill-art-mist"
    />
  </>
);

// Schematic screens: they show what kind of content fills the interstitial.
const SCREENS: Record<string, ReactNode> = {
  "web-page": (
    <>
      <rect
        x="78"
        y="44"
        width="84"
        height="16"
        rx="8"
        className="fill-art-mist"
      />
      <rect
        x="84"
        y="50"
        width="8"
        height="6"
        rx="1.5"
        className="fill-art-pad-dark"
      />
      <path
        d="M85.5 50v-2a2.5 2.5 0 0 1 5 0v2"
        fill="none"
        strokeWidth="1.5"
        className="stroke-art-pad-dark"
      />
      <rect
        x="78"
        y="68"
        width="84"
        height="40"
        rx="6"
        className="fill-art-frog"
      />
      {lines(118)}
      {cta}
    </>
  ),
  "direct-image": (
    <>
      <rect
        x="72"
        y="26"
        width="96"
        height="170"
        rx="12"
        className="fill-art-ink"
      />
      <rect x="72" y="62" width="96" height="84" className="fill-art-bloom" />
      <circle cx="142" cy="84" r="10" className="fill-art-sun" />
      <path
        d="m72 146 32-46 22 28 14-16 28 34Z"
        className="fill-art-pad-dark"
      />
    </>
  ),
  "shopee-affiliate": (
    <>
      <rect
        x="78"
        y="44"
        width="84"
        height="64"
        rx="8"
        className="fill-art-mist"
      />
      <path d="M98 66h44l5 36H93Z" className="fill-art-bloom-dark" />
      <path
        d="M110 72v-8a10 10 0 0 1 20 0v8"
        fill="none"
        strokeWidth="4"
        strokeLinecap="round"
        className="stroke-art-ink"
      />
      {lines(117)}
      {cta}
    </>
  ),
  tokopedia: (
    <>
      <rect x="84" y="66" width="72" height="44" className="fill-art-mist" />
      <path d="M80 48h80l6 18H74Z" className="fill-art-pad" />
      <path
        d="M74 66a9 9 0 0 0 18.4 0 9 9 0 0 0 18.4 0 9 9 0 0 0 18.4 0 9 9 0 0 0 18.4 0 9 9 0 0 0 18.4 0Z"
        className="fill-art-pad-dark"
      />
      <rect
        x="112"
        y="84"
        width="18"
        height="26"
        rx="3"
        className="fill-art-ink"
      />
      {lines(118)}
      {cta}
    </>
  ),
  "tiktok-shop": (
    <>
      {[74, 106, 138].map((x, i) => (
        <g key={x} transform={`translate(${x} ${i === 1 ? 62 : 72})`}>
          <rect
            y="8"
            width="28"
            height="24"
            rx="3"
            className={i === 1 ? "fill-art-sun" : "fill-art-frog"}
          />
          <path d="M12 8h5v24h-5Z" className="fill-art-bloom-dark" />
          <path
            d="M14 8C4 8 4-2 14 6 24-2 24 8 14 8Z"
            className="fill-art-bloom-dark"
          />
        </g>
      ))}
      {lines(117)}
      {cta}
    </>
  ),
  "play-store": (
    <>
      <rect
        x="78"
        y="44"
        width="28"
        height="28"
        rx="8"
        className="fill-art-frog"
      />
      <path d="M88 51v14l11-7Z" className="fill-art-ink" />
      <rect
        x="112"
        y="49"
        width="46"
        height="7"
        rx="3.5"
        className="fill-art-ink"
      />
      <rect
        x="112"
        y="61"
        width="32"
        height="6"
        rx="3"
        className="fill-art-mist"
      />
      <g className="fill-art-mist">
        <rect x="78" y="82" width="25" height="50" rx="5" />
        <rect x="107" y="82" width="25" height="50" rx="5" />
        <rect x="136" y="82" width="25" height="50" rx="5" />
      </g>
      {cta}
    </>
  ),
  "social-creator": (
    <>
      <circle cx="120" cy="72" r="24" className="fill-art-bloom" />
      <circle cx="120" cy="66" r="9" className="fill-art-ink" />
      <path d="M103 88a17 14 0 0 1 34 0Z" className="fill-art-ink" />
      <path
        d="M150 62c-7-6-9-14-2-14 3 0 4 3 4 3s1-3 4-3c7 0 5 8-6 14Z"
        className="fill-art-bloom-dark"
      />
      <rect
        x="92"
        y="106"
        width="56"
        height="7"
        rx="3.5"
        className="fill-art-ink"
      />
      <rect
        x="98"
        y="120"
        width="44"
        height="6"
        rx="3"
        className="fill-art-mist"
      />
      {cta}
    </>
  ),
  "tiktok-embed": (
    <>
      <rect
        x="78"
        y="44"
        width="84"
        height="68"
        rx="8"
        className="fill-art-ink"
      />
      <circle cx="120" cy="78" r="17" className="fill-art-paper" />
      <path d="M115 69v18l14-9Z" className="fill-art-bloom-dark" />
      {lines(119)}
      {cta}
    </>
  ),
};

export function FormatThumbnail({
  format,
  className = "",
}: {
  format: AdFormatItem;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-2xl ${TILE_BY_CATEGORY[format.category]} ${className}`}
    >
      <svg viewBox="0 0 240 172" aria-hidden="true" className="h-full w-full">
        <rect
          x="64"
          y="18"
          width="112"
          height="200"
          rx="19"
          className="fill-art-ink"
        />
        <rect
          x="72"
          y="26"
          width="96"
          height="184"
          rx="12"
          className="fill-art-paper"
        />
        {SCREENS[format.id]}
        <circle
          cx="158"
          cy="35"
          r="4"
          fill="none"
          strokeWidth="2.5"
          className="stroke-art-pad"
        />
      </svg>
    </div>
  );
}
