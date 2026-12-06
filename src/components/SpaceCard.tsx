import Image from "next/image";
import Link from "next/link";
import { CATEGORY_MAP } from "@/lib/constants";
import { cn, won } from "@/lib/format";
import type { Space } from "@/lib/types";
import { PhotoIcon, UsersIcon } from "./Icons";
import { MascotAvatar } from "./Logo";

export type CoverSize = "xs" | "sm" | "md" | "lg";

/**
 * 공간 사진. 사진이 없으면 카테고리 3D 클레이 일러스트 커버를 쓴다.
 * — 마스코트와 같은 질감으로 만든 브랜드 일러스트(public/images/covers)라
 *   사진이 빈 공간도 허전해 보이지 않고, 실제 사진은 사장님이 올리면 그대로 보인다.
 */
export function SpaceMedia({
  space,
  className,
  size = "sm",
}: {
  space: Space;
  className?: string;
  size?: CoverSize;
}) {
  const category = CATEGORY_MAP[space.category] ?? CATEGORY_MAP.party;
  const cover = space.imageUrls?.[0] ?? space.imageUrl;

  if (cover) {
    return (
      <span className={cn("relative block h-full w-full overflow-hidden", className)}>
        <Image
          src={cover}
          alt={space.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 46vw, 380px"
          className="object-cover transition duration-500 group-hover:scale-[1.04]"
        />
      </span>
    );
  }

  return (
    <div className={cn("relative h-full w-full overflow-hidden bg-[#FBE7EE]", className)}>
      <Image
        src={`/images/covers/${category.key}.webp`}
        alt={`${space.name} 카테고리 일러스트`}
        fill
        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 46vw, 380px"
        className="object-cover object-[50%_52%] transition duration-500 group-hover:scale-[1.03]"
      />
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/15 via-transparent to-transparent" />
      {size === "lg" && (
        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1.5 text-[12px] font-bold text-ink-soft shadow-sm ring-1 ring-white/70 backdrop-blur">
          <PhotoIcon size={13} />
          사진 준비 중 · {category.label}
        </span>
      )}
    </div>
  );
}

/**
 * 공간 카드 — 사진(또는 일러스트 커버) · 이름 · 메타 · 가격.
 * 붙는 상태 배지는 최대 2개(마감 > 타임특가). '광고'는 사진 위 작은 라벨로 분리한다.
 */
export function SpaceCard({
  space,
  className,
  soldOut = false,
}: {
  space: Space;
  className?: string;
  /** 오늘 예약 가능한 시간이 하나도 없으면 true (홈에서 일괄 조회해 넘긴다) */
  soldOut?: boolean;
}) {
  const discounted = space.discountRate > 0;
  const finalPrice = Math.round((space.pricePerHour * (100 - space.discountRate)) / 100);
  const category = CATEGORY_MAP[space.category] ?? CATEGORY_MAP.party;
  const showDeal = discounted && space.timeDeal && !soldOut;

  return (
    <Link
      href={`/spaces/${space.id}`}
      className={cn(
        "group relative flex overflow-hidden rounded-[22px] border border-[#F2EAEF] bg-white shadow-[var(--sh-1)] transition duration-300 hover:-translate-y-[3px] hover:border-brand/25 hover:shadow-[var(--sh-2)] sm:block",
        className
      )}
    >
      <div className="relative h-[132px] w-[118px] shrink-0 overflow-hidden sm:aspect-[16/10] sm:h-auto sm:w-full sm:border-b sm:border-[#F2EAEF]">
        <SpaceMedia space={space} />

        {space.featured && (
          <span className="absolute left-2.5 top-2.5 rounded-full bg-ink/70 px-2 py-[3px] text-[11px] font-bold leading-4 text-white backdrop-blur-sm">
            광고
          </span>
        )}

        {(soldOut || showDeal) && (
          <div className="absolute bottom-2.5 left-2.5 flex flex-wrap gap-1">
            {soldOut && <span className="ui-badge ui-badge--closed">오늘 마감</span>}
            {showDeal && <span className="ui-badge ui-badge--deal">타임특가</span>}
          </div>
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-center gap-1 p-3.5 sm:justify-start sm:p-4">
        <p className="flex items-center gap-1 truncate text-[12px] font-semibold text-ink-mute">
          <span className="truncate">
            {space.region} {space.district}
          </span>
          <span className="h-[3px] w-[3px] shrink-0 rounded-full bg-ink-faint" aria-hidden />
          <span className="shrink-0 font-bold text-[#8A5C74]">{category.label}</span>
        </p>

        <h3 className="truncate text-[16px] font-extrabold leading-snug tracking-[-0.02em] text-ink transition group-hover:text-brand-deep sm:text-[17px]">
          {space.name}
        </h3>

        <p className="inline-flex items-center gap-1 text-[12px] text-ink-soft">
          <UsersIcon size={12} className="text-ink-faint" />
          최대 {space.capacity}명
          {soldOut ? <span className="text-ink-mute"> · 오늘 마감</span> : null}
        </p>

        <div className="mt-auto flex min-h-[30px] items-end justify-between gap-2 pt-2 sm:mt-2.5">
          <div className="flex flex-wrap items-baseline gap-x-1.5">
            <span className="ui-price-main text-[19px]">{won(finalPrice)}</span>
            <span className="text-[12px] font-semibold text-ink-mute">/시간</span>
            {discounted && (
              <span className="hidden text-[12px] text-ink-faint line-through sm:inline">
                {won(space.pricePerHour)}
              </span>
            )}
          </div>
          {discounted && (
            <span className="shrink-0 rounded-lg bg-brand-light px-1.5 py-[3px] text-[12px] font-extrabold leading-4 text-brand-strong">
              {space.discountRate}%
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}

export function SpaceGrid({
  spaces,
  soldOutIds,
  emptyTitle = "조건에 맞는 공간이 없어요",
  emptyHint = "지역이나 가격 조건을 조금 넓혀서 다시 찾아보세요.",
  onReset,
}: {
  spaces: Space[];
  soldOutIds?: Set<string>;
  emptyTitle?: string;
  emptyHint?: string;
  onReset?: () => void;
}) {
  if (!spaces.length) {
    return (
      <div className="ui-cardx flex flex-col items-center justify-center gap-2 px-6 py-14 text-center">
        <MascotAvatar size={76} className="animate-floaty" />
        <p className="mt-1 text-sm font-bold text-ink">{emptyTitle}</p>
        <p className="max-w-xs text-xs leading-relaxed text-ink-mute">{emptyHint}</p>
        {onReset && (
          <button type="button" onClick={onReset} className="btn-ghost btn-sm mt-2">
            필터 초기화
          </button>
        )}
      </div>
    );
  }
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
      {spaces.map((space) => (
        <SpaceCard key={space.id} space={space} soldOut={soldOutIds?.has(space.id)} />
      ))}
    </div>
  );
}
