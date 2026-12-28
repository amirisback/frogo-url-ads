import { Blossom, Frog, LilyPad, LinkFly, Reeds, Ripples } from "./frog";

interface SceneProps {
  className?: string;
}

/** Homepage hero: the frog catches a URL, the phone shows it as an interstitial. */
export function HeroPondScene({
  className,
  label,
}: SceneProps & { label: string }) {
  return (
    <svg
      viewBox="0 0 640 560"
      role="img"
      aria-label={label}
      className={className}
    >
      <Reeds transform="translate(596 440)" />
      <Ripples transform="translate(440 480)" />
      <LilyPad transform="translate(440 474) scale(1.35)" />

      {/* Phone running the interstitial */}
      <g transform="rotate(5 440 280)">
        <rect
          x="336"
          y="66"
          width="212"
          height="404"
          rx="34"
          className="fill-art-ink"
        />
        <rect
          x="347"
          y="77"
          width="190"
          height="382"
          rx="24"
          className="fill-art-paper"
        />
        <circle
          cx="508"
          cy="107"
          r="15"
          fill="none"
          strokeWidth="4"
          className="stroke-art-mist"
        />
        <path
          d="M508 92a15 15 0 1 1-14 20"
          fill="none"
          strokeWidth="4"
          strokeLinecap="round"
          className="stroke-art-pad"
        />
        <text
          x="508"
          y="113"
          textAnchor="middle"
          fontSize="16"
          fontWeight="700"
          className="fill-art-ink"
        >
          3
        </text>
        <rect
          x="362"
          y="96"
          width="62"
          height="22"
          rx="11"
          className="fill-art-mist"
        />
        <text
          x="393"
          y="112"
          textAnchor="middle"
          fontSize="13"
          fontWeight="600"
          className="fill-art-ink"
        >
          Ad
        </text>

        {/* Product picture */}
        <rect
          x="362"
          y="136"
          width="160"
          height="164"
          rx="16"
          className="fill-art-bloom"
        />
        <path
          d="M414 170c8 12 48 12 56 0l34 20-14 28-14-6v62h-68v-62l-14 6-14-28Z"
          className="fill-art-paper"
        />
        <circle cx="442" cy="232" r="13" className="fill-art-frog" />

        <rect
          x="362"
          y="318"
          width="136"
          height="14"
          rx="7"
          className="fill-art-ink"
        />
        <rect
          x="362"
          y="342"
          width="98"
          height="10"
          rx="5"
          className="fill-art-mist"
        />
        <rect
          x="362"
          y="386"
          width="160"
          height="44"
          rx="22"
          className="fill-art-pad-dark"
        />
        <path
          d="M428 408h26m-9-9 9 9-9 9"
          fill="none"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="stroke-art-paper"
        />
      </g>

      {/* Frog, tongue and the URL it caught */}
      <Ripples transform="translate(180 490) scale(1.1)" animated />
      <LilyPad transform="translate(180 482) scale(1.55)" />
      <Frog transform="translate(172 484) scale(1.24)" pose="catch" look="up" />
      <path
        d="M172 384C184 330 262 300 236 176"
        fill="none"
        strokeWidth="13"
        strokeLinecap="round"
        className="stroke-art-bloom-dark"
      />
      <LinkFly transform="translate(236 158) scale(1.15)" />

      <LinkFly
        transform="translate(84 84) scale(.72) rotate(-8)"
        label=".csv"
      />
      <Blossom transform="translate(318 516) scale(1.05)" />
    </svg>
  );
}

/** Step 1: the SDK arrives as a package. */
export function StepInstallScene({ className }: SceneProps) {
  return (
    <svg viewBox="0 0 320 240" aria-hidden="true" className={className}>
      <LilyPad transform="translate(160 196) scale(1.3 1)" />
      <Frog transform="translate(160 206) scale(.78)" look="up" />
      <path d="M84 128h152v68H84Z" className="fill-art-sun" />
      <path d="M84 128h152l20 24H64Z" className="fill-art-bloom" />
      <path
        d="M160 160v24m-11-10 11 11 11-11"
        fill="none"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-art-ink"
      />
    </svg>
  );
}

/** Step 2: a list of URLs, one lily pad each. */
export function StepUrlsScene({ className }: SceneProps) {
  return (
    <svg viewBox="0 0 320 240" aria-hidden="true" className={className}>
      <LilyPad transform="translate(84 104) scale(.62)" />
      <LilyPad transform="translate(236 136) scale(.7)" />
      <LilyPad transform="translate(122 200) scale(.92)" />
      <LinkFly transform="translate(84 74) scale(.8)" />
      <LinkFly transform="translate(236 104) scale(.8)" label="/promo" />
      <LinkFly transform="translate(122 164) scale(.95)" label="/produk" />
      <Blossom transform="translate(256 214) scale(.7)" />
    </svg>
  );
}

/** Step 3: the interstitial is shown in a natural pause. */
export function StepShowScene({ className }: SceneProps) {
  return (
    <svg viewBox="0 0 320 240" aria-hidden="true" className={className}>
      <LilyPad transform="translate(160 202) scale(1.3 .95)" />
      <Frog transform="translate(160 84) scale(.44)" look="down" />
      <rect
        x="104"
        y="76"
        width="112"
        height="128"
        rx="18"
        className="fill-art-ink"
      />
      <rect
        x="112"
        y="84"
        width="96"
        height="112"
        rx="11"
        className="fill-art-paper"
      />
      <rect
        x="121"
        y="106"
        width="78"
        height="46"
        rx="8"
        className="fill-art-bloom"
      />
      <path d="M151 117v24l20-12Z" className="fill-art-paper" />
      <circle
        cx="193"
        cy="95"
        r="5"
        fill="none"
        strokeWidth="3"
        className="stroke-art-pad"
      />
      <rect
        x="121"
        y="166"
        width="78"
        height="20"
        rx="10"
        className="fill-art-pad-dark"
      />
    </svg>
  );
}

/** Zero tracking: the frog refuses to look. */
export function PrivacyScene({ className }: SceneProps) {
  return (
    <svg viewBox="0 0 440 320" aria-hidden="true" className={className}>
      <Ripples transform="translate(220 262) scale(1.15)" />
      <LilyPad transform="translate(220 258) scale(1.6 1.3)" />
      <Frog transform="translate(220 262) scale(1.25)" pose="cover" />
      <Blossom transform="translate(384 282)" />
      <Reeds transform="translate(52 286) scale(.9)" />
    </svg>
  );
}

/** Docs: the frog reads the manual. */
export function DocsScene({ className }: SceneProps) {
  return (
    <svg viewBox="0 0 440 320" aria-hidden="true" className={className}>
      <Ripples transform="translate(220 266) scale(1.15)" />
      <LilyPad transform="translate(220 262) scale(1.6 1.3)" />
      <Frog transform="translate(220 266) scale(1.25)" look="down" />
      <path
        d="M220 188C190 170 150 168 116 176v88c34-8 74-6 104 12 30-18 70-20 104-12v-88c-34-8-74-6-104 12Z"
        className="fill-art-pad-dark"
      />
      <path
        d="M220 184C192 168 156 166 126 172v80c30-6 66-4 94 12 28-16 64-18 94-12v-80c-30-6-66-4-94 12Z"
        className="fill-art-paper"
      />
      <g
        fill="none"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-art-pad"
      >
        <path d="m164 194-14 14 14 14M182 196l12 14-12 14" />
        <path d="M246 200c16-6 30-8 46-8M246 218c12-5 22-7 34-7M246 236c16-6 30-8 46-8" />
      </g>
      <Blossom transform="translate(388 290) scale(.9)" />
      <Reeds transform="translate(44 286) scale(.8)" />
    </svg>
  );
}

/** Formats: several URLs circling one frog. */
export function FormatsScene({ className }: SceneProps) {
  return (
    <svg viewBox="0 0 440 320" aria-hidden="true" className={className}>
      <Ripples transform="translate(220 270)" />
      <LilyPad transform="translate(220 266) scale(1.4 1.2)" />
      <Frog transform="translate(220 270)" look="up" />
      <LinkFly transform="translate(68 116) rotate(-8)" label="https://" />
      <LinkFly transform="translate(220 62)" label=".jpg" />
      <LinkFly transform="translate(372 116) rotate(8)" label=".mp4" />
      <Blossom transform="translate(376 284) scale(.9)" />
      <Blossom transform="translate(58 270) scale(.65)" />
    </svg>
  );
}

/** Platforms: one frog, three pads to hop between. */
export function PlatformsScene({ className }: SceneProps) {
  return (
    <svg viewBox="0 0 440 320" aria-hidden="true" className={className}>
      <path
        d="M76 118C90 30 190 20 212 122M232 122C254 20 350 30 364 118"
        fill="none"
        strokeWidth="5"
        strokeDasharray="1 13"
        strokeLinecap="round"
        className="stroke-lime"
      />
      <LilyPad transform="translate(72 164) scale(.68)" />
      <LilyPad transform="translate(368 164) scale(.68)" />
      <Blossom transform="translate(72 162) scale(.7)" />
      <Blossom transform="translate(368 162) scale(.7)" />
      <Ripples transform="translate(222 272)" />
      <LilyPad transform="translate(222 268) scale(1.2 1.1)" />
      <Frog transform="translate(222 272) scale(.8)" />
    </svg>
  );
}

/** 404: only ripples where the frog used to be. */
export function LostScene({ className }: SceneProps) {
  return (
    <svg viewBox="0 0 440 240" aria-hidden="true" className={className}>
      <LilyPad transform="translate(130 150) scale(1.1)" />
      <Ripples transform="translate(312 170) scale(.7)" animated />
      <g className="fill-art-frog">
        <circle cx="292" cy="160" r="15" />
        <circle cx="332" cy="160" r="15" />
      </g>
      <g className="fill-art-paper">
        <circle cx="292" cy="158" r="10" />
        <circle cx="332" cy="158" r="10" />
      </g>
      <g className="fill-art-ink">
        <circle cx="289" cy="159" r="6" />
        <circle cx="329" cy="159" r="6" />
      </g>
      <path d="M272 170a40 12 0 0 0 80 0Z" className="fill-pond-line" />
      <LinkFly transform="translate(130 92) rotate(-6)" label="404" />
    </svg>
  );
}

/** Closing call to action, drawn to sit on the footer's waterline. */
export function ShoreScene({ className }: SceneProps) {
  return (
    <svg viewBox="0 0 440 260" aria-hidden="true" className={className}>
      <LilyPad transform="translate(200 212) scale(1.4 1.1)" />
      <Frog transform="translate(200 216)" />
      <Reeds transform="translate(376 230)" />
      <Blossom transform="translate(318 232) scale(.8)" />
    </svg>
  );
}
