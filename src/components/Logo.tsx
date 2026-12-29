import { cn } from "@/lib/format";
import {
  BRAND_MARK_PALETTE,
  BRAND_MARK_PALETTE_ON_DARK,
  BRAND_MARK_PATHS,
  BRAND_MARK_VIEWBOX,
} from "@/lib/brand-mark";

// A안 팔레트 — 에스프레소 브라운 · 캐러멜 · 테라코타 오렌지
const ORANGE = "#E07A3F";
const ORANGE_DEEP = "#C4622A";
const ESPRESSO = "#5C3D2E";
const CARAMEL = "#B87B56";

/**
 * 이곳저곳 B안 브랜드 심볼 — '연결된 두 공간 · 링크형'
 * `size` 는 심볼의 높이(px)이고, 너비는 원본 비율(424:300)대로 따라간다.
 * `tone="light"` 는 어두운 배경 위에서 크림·오렌지로 그린다.
 */
export function LogoMark({
  size = 36,
  className,
  tone = "color",
  shadow: _shadow = false, // 이전 아치 핀 마크의 그림자 prop 호환용(사용하지 않음)
  decorative = false,
}: {
  size?: number;
  className?: string;
  tone?: "color" | "light";
  shadow?: boolean;
  decorative?: boolean;
}) {
  const palette = tone === "light" ? BRAND_MARK_PALETTE_ON_DARK : BRAND_MARK_PALETTE;
  const width = Math.round((size * BRAND_MARK_VIEWBOX.w * 100) / BRAND_MARK_VIEWBOX.h) / 100;
  return (
    <svg
      width={width}
      height={size}
      viewBox={`0 0 ${BRAND_MARK_VIEWBOX.w} ${BRAND_MARK_VIEWBOX.h}`}
      className={cn("shrink-0", className)}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "이곳저곳 브랜드 로고"}
      aria-hidden={decorative || undefined}
      focusable="false"
    >
      <path fill={palette.frameDark} d={BRAND_MARK_PATHS.darkFrame} />
      <path fill={palette.frameDark} d={BRAND_MARK_PATHS.darkSquare} />
      <path fill={palette.frameLight} d={BRAND_MARK_PATHS.lightFrame} />
      <path fill={palette.frameLight} d={BRAND_MARK_PATHS.lightSquare} />
      <path fill={palette.point} d={BRAND_MARK_PATHS.centerSquare} />
    </svg>
  );
}

export function SloganUnderline({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 8"
      preserveAspectRatio="none"
      className={cn("pointer-events-none absolute inset-x-0 h-[5px]", className)}
      aria-hidden
    >
      <path
        d="M2 6.2C22 1.6 55 1.2 98 4.4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * `이곳저곳` 워드마크 — Pretendard ExtraBold.
 * `sub` 를 켜면 아래에 `IGOTJEOGOT · SPACE PLATFORM` 영문 태그라인이 따라붙는다(보드 로크업 기준).
 */
export function Wordmark({
  className,
  size = "md",
  sub = false,
}: {
  className?: string;
  size?: "sm" | "md" | "lg";
  sub?: boolean;
}) {
  const textSize = size === "lg" ? "text-[29px]" : size === "sm" ? "text-[17px]" : "text-[22px]";
  const subSize = size === "lg" ? "text-[9px]" : "text-[8px]";
  return (
    <span className={cn("inline-flex shrink-0 flex-col justify-center", className)}>
      <span
        className={cn(
          "font-sans font-extrabold leading-none tracking-[-0.03em] text-ink",
          textSize
        )}
      >
        이곳저곳
      </span>
      {sub && (
        <span
          className={cn(
            "mt-[4px] font-bold leading-none tracking-[0.24em] text-caramel",
            subSize
          )}
        >
          IGOTJEOGOT&nbsp;&nbsp;SPACE&nbsp;PLATFORM
        </span>
      )}
    </span>
  );
}

export function Slogan({ className, size = "sm" }: { className?: string; size?: "sm" | "md" }) {
  return (
    <span
      className={cn(
        "inline-flex flex-wrap items-center gap-x-1 font-semibold tracking-[-0.01em] text-ink-soft",
        size === "sm" ? "text-[12px]" : "text-sm",
        className
      )}
    >
      <span className="whitespace-nowrap">찾고, 예약하고, 결제까지</span>
      <span className="text-ink-faint">—</span>
      <span className="relative inline-block whitespace-nowrap font-bold text-brand-strong">
        한 번에!
        <SloganUnderline className="-bottom-[3px] text-brand" />
      </span>
    </span>
  );
}

/** 가로형 로고(심볼 + 워드마크) — 보드의 기본 로크업 */
export function BrandLogo({
  size = 34,
  compact = false,
  className,
}: {
  size?: number;
  compact?: boolean;
  className?: string;
}) {
  return (
    <span className={cn("flex items-center gap-2", className)}>
      <LogoMark size={size} decorative />
      <Wordmark size={compact ? "sm" : "md"} sub={!compact} />
    </span>
  );
}

/**
 * 브랜드 엠블럼 — 빈 화면·접수 완료 같은 안내 화면에 쓰는 원형 브랜드 마크.
 * 브랜드 심볼을 연한 브랜드 배경 위에 올린다.
 */
export function BrandEmblem({
  size = 64,
  className,
  ring = true,
}: {
  size?: number;
  className?: string;
  ring?: boolean;
}) {
  const markHeight = Math.round(size * 0.5);
  return (
    <span
      className={cn(
        "relative inline-grid shrink-0 place-items-center rounded-full bg-brand-light",
        ring && "ring-2 ring-white shadow-card",
        className
      )}
      style={{ width: size, height: size }}
      aria-hidden
    >
      <LogoMark size={markHeight} decorative />
    </span>
  );
}

export { ORANGE, ORANGE_DEEP, ESPRESSO, CARAMEL };
