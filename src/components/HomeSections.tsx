"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { REGIONS } from "@/lib/constants";
import { cn, midnightCountdown, won } from "@/lib/format";
import type { Space } from "@/lib/types";
import { LogoMark } from "./Logo";
import { SpaceMedia } from "./SpaceCard";
import {
  ChevronRightIcon,
  ClockIcon,
  PinIcon,
  SearchIcon,
  SparkleIcon,
  UsersIcon,
} from "./Icons";

/** 홈 히어로의 브랜드 배너 — B안 브랜드 심볼('연결된 두 공간')을 크게 보여주는 브랜드 카드 */
export function BrandBanner({
  className,
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  if (compact) {
    return (
      <Link
        href="/search"
        className={cn(
          "flex items-center gap-3 overflow-hidden rounded-[22px] bg-blush shadow-[var(--sh-1)] ring-1 ring-white/70 transition active:scale-[0.995]",
          className
        )}
        aria-label="공간 둘러보기"
      >
        <div className="min-w-0 flex-1 py-3.5 pl-4">
          <span className="inline-flex items-center gap-1 rounded-full bg-white/85 px-2 py-0.5 text-[11px] font-extrabold text-brand-dark shadow-sm">
            <SparkleIcon size={11} />
            이곳저곳 PICK
          </span>
          <p className="mt-1.5 text-[13.5px] font-extrabold leading-snug text-ink">
            지금, 이곳저곳에서
            <br />
            특별한 공간을 만나보세요!
          </p>
        </div>
        <div className="relative mr-3 grid h-[74px] w-[74px] shrink-0 place-items-center rounded-[22px] bg-white shadow-card ring-1 ring-brand/10">
          <LogoMark size={32} decorative />
        </div>
      </Link>
    );
  }

  return (
    <div
      className={cn(
        "relative aspect-[5/6] overflow-hidden rounded-[28px] bg-[linear-gradient(155deg,#FDF4EC_0%,#F5EDE3_46%,#E9DCCB_100%)] shadow-[var(--sh-3)] ring-1 ring-white/70",
        className
      )}
    >
      {/* 연결된 두 공간을 닮은 부드러운 원형 장식 */}
      <span aria-hidden className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/55 blur-2xl" />
      <span aria-hidden className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-brand/15 blur-2xl" />
      <span aria-hidden className="pointer-events-none absolute left-1/2 top-[6%] h-[330px] w-[330px] -translate-x-1/2 rounded-full border border-white/70" />
      <span aria-hidden className="pointer-events-none absolute left-1/2 top-[1%] h-[430px] w-[430px] -translate-x-1/2 rounded-full border border-white/40" />

      <span className="absolute left-3 top-3 z-10 inline-flex items-center gap-1 rounded-full bg-white/85 px-2.5 py-1 text-[12px] font-extrabold text-brand-dark shadow-sm backdrop-blur">
        <SparkleIcon size={11} />
        이곳저곳 PICK
      </span>
      <span className="absolute right-3 top-3 z-10 inline-flex items-center gap-1 rounded-full bg-ink/60 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur">
        무료 사전 입점 진행 중
      </span>

      {/* 브랜드 엠블럼 카드 */}
      <div className="absolute inset-x-0 bottom-[21%] top-[10%] flex items-center justify-center px-5">
        <div className="w-full max-w-[330px] rounded-[30px] bg-white/95 px-5 py-6 text-center shadow-float ring-1 ring-brand/10 backdrop-blur sm:py-8">
          <LogoMark size={94} className="mx-auto" />
          <p className="mt-4 text-[32px] font-extrabold leading-none tracking-[-0.03em] text-ink">
            이곳저곳
          </p>
          <p className="mt-2 text-[10px] font-bold leading-none tracking-[0.24em] text-caramel">
            IGOTJEOGOT&nbsp;&nbsp;SPACE&nbsp;PLATFORM
          </p>
          <span aria-hidden className="mx-auto mt-4 block h-px w-10 bg-brand/30" />
          <p className="mt-3 text-[12.5px] font-semibold text-ink-soft">
            이곳과 저곳, 두 공간을 잇는 예약 플랫폼
          </p>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-deep/45 via-brand-deep/5 to-transparent p-3 pt-14 sm:p-3.5 sm:pt-16">
        <div className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-card ring-1 ring-brand/10">
          <div className="min-w-0 flex-1">
            <p className="text-[13px] font-extrabold leading-snug text-ink sm:text-[13px]">
              지금, 이곳저곳에서
              <br />특별한 공간을 만나보세요!
            </p>
            <p className="mt-0.5 truncate text-[12px] font-semibold text-ink-mute sm:text-[12px]">
              찾고, 예약하고, 결제까지 한 번에
            </p>
          </div>
          <Link
            href="/search"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand text-white shadow-pop transition hover:bg-brand-dark"
            aria-label="공간 둘러보기"
          >
            <ChevronRightIcon size={17} />
          </Link>
        </div>
      </div>
    </div>
  );
}

/** 12월 프리런칭 안내 띠 — 사장님 무료 사전 입점으로 보낸다 */
export function PrelaunchBar({ className }: { className?: string }) {
  return (
    <Link
      href="/prelaunch"
      className={cn(
        "group flex items-center gap-2.5 rounded-2xl border border-brand/15 bg-white/85 px-2.5 py-2 shadow-[var(--sh-1)] backdrop-blur transition hover:border-brand/35 hover:bg-white",
        className
      )}
    >
      <span className="shrink-0 rounded-full bg-brand px-2.5 py-1 text-[11px] font-extrabold leading-none text-white">
        12월 프리런칭
      </span>
      <span className="min-w-0 flex-1 truncate text-[12.5px] font-bold text-ink">
        사장님 공간 등록 <b className="text-brand-deep">무료</b>
        <span className="hidden text-ink-mute sm:inline"> · 등록비 0원 · 수수료 0%</span>
      </span>
      <ChevronRightIcon
        size={15}
        className="shrink-0 text-ink-faint transition group-hover:translate-x-0.5 group-hover:text-brand-dark"
      />
    </Link>
  );
}

/** 이용 흐름 3단계 — 히어로 아래 한 줄 */
export function FlowStrip({ className }: { className?: string }) {
  const steps = [
    { icon: SearchIcon, title: "찾기", desc: "지역·카테고리" },
    { icon: ClockIcon, title: "고르기", desc: "날짜·시간 선택" },
    { icon: SparkleIcon, title: "확정", desc: "입금 확인 후" },
  ];
  return (
    <ol className={cn("grid grid-cols-3 gap-2 sm:gap-3", className)}>
      {steps.map((step, index) => {
        const Icon = step.icon;
        return (
          <li
            key={step.title}
            className="ui-glass flex flex-col items-start gap-1.5 px-3 py-3 sm:flex-row sm:items-center sm:gap-2.5 sm:px-4"
          >
            <span className="relative grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-brand-light text-brand-dark">
              <Icon size={16} />
              <span className="absolute -left-1 -top-1 grid h-4 w-4 place-items-center rounded-full bg-brand text-[10px] font-extrabold text-white">
                {index + 1}
              </span>
            </span>
            <span className="min-w-0">
              <span className="block text-[12.5px] font-extrabold leading-tight text-ink sm:text-[13px]">
                {step.title}
              </span>
              <span className="mt-0.5 hidden text-[12px] leading-tight text-ink-mute sm:block">
                {step.desc}
              </span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}

export function SearchPanel() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("all");
  const [guests, setGuests] = useState("0");

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (region !== "all") params.set("region", region);
    if (guests !== "0") params.set("guests", guests);
    router.push(`/search?${params.toString()}`);
  }

  return (
    <form
      onSubmit={submit}
      className="flex flex-col gap-2 rounded-[22px] bg-white p-2.5 shadow-[var(--sh-2)] ring-1 ring-brand/10 transition focus-within:ring-brand/30 md:flex-row md:items-center md:gap-1 md:rounded-full md:p-2"
    >
      <label className="flex flex-1 items-center gap-2 rounded-xl px-3 py-2 md:rounded-full">
        <SearchIcon size={18} className="shrink-0 text-brand-dark" />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="공간 이름·지역으로 검색"
          className="w-full bg-transparent text-sm font-medium text-ink outline-none placeholder:text-ink-mute"
          aria-label="공간 검색"
        />
      </label>
      <span className="hidden h-8 w-px bg-ink-line md:block" />
      <div className="grid grid-cols-2 gap-1.5 md:contents">
        <label className="flex items-center gap-1.5 rounded-xl bg-ink-line/40 px-2.5 py-2 md:rounded-full md:bg-transparent md:px-3">
          <PinIcon size={15} className="shrink-0 text-ink-mute" />
          <select
            value={region}
            onChange={(event) => setRegion(event.target.value)}
            className="w-full bg-transparent text-[13px] font-semibold text-ink outline-none md:w-24 md:text-sm"
            aria-label="지역 선택"
          >
            <option value="all">지역 전체</option>
            {REGIONS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-1.5 rounded-xl bg-ink-line/40 px-2.5 py-2 md:rounded-full md:bg-transparent md:px-3">
          <UsersIcon size={15} className="shrink-0 text-ink-mute" />
          <select
            value={guests}
            onChange={(event) => setGuests(event.target.value)}
            className="w-full bg-transparent text-[13px] font-semibold text-ink outline-none md:w-24 md:text-sm"
            aria-label="인원 선택"
          >
            <option value="0">인원 전체</option>
            {[2, 4, 6, 10, 15, 20, 25].map((count) => (
              <option key={count} value={count}>
                {count}명 이상
              </option>
            ))}
          </select>
        </label>
      </div>
      <span className="hidden h-8 w-px bg-ink-line md:block" />
      <button type="submit" className="btn-primary h-12 md:rounded-full md:px-6">
        <SearchIcon size={17} />
        검색
      </button>
    </form>
  );
}

/** 지역 바로가기 — 승인된 공간이 있는 지역만 노출 */
export function RegionShortcuts({ spaces }: { spaces: Space[] }) {
  const counts = new Map<string, number>();
  for (const space of spaces) counts.set(space.region, (counts.get(space.region) ?? 0) + 1);
  const items = [...counts.entries()].sort((a, b) => b[1] - a[1]);
  if (items.length === 0) return null;

  return (
    <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
      {items.map(([region, count]) => (
        <Link
          key={region}
          href={`/search?region=${encodeURIComponent(region)}`}
          className="group flex shrink-0 items-center gap-1.5 rounded-full border border-[#EFE6DC] bg-white px-3.5 py-2 text-[13px] font-bold text-ink-soft shadow-[var(--sh-1)] transition hover:border-brand/35 hover:text-brand-deep"
        >
          <PinIcon size={13} className="text-ink-faint group-hover:text-brand" />
          {region}
          <span className="text-[12px] font-extrabold text-brand-strong">{count}</span>
        </Link>
      ))}
      <Link
        href="/areas"
        className="flex shrink-0 items-center gap-1 rounded-full border border-dashed border-ink-line px-3.5 py-2 text-[13px] font-bold text-ink-mute transition hover:border-brand/40 hover:text-brand-deep"
      >
        전체 지역
        <ChevronRightIcon size={13} />
      </Link>
    </div>
  );
}

export function TimeDealSection({ spaces }: { spaces: Space[] }) {
  const [countdown, setCountdown] = useState("--:--:--");

  useEffect(() => {
    const tick = () => setCountdown(midnightCountdown());
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const deals = spaces.filter((space) => space.timeDeal && space.discountRate > 0);
  if (!deals.length) return null;

  return (
    <section className="relative overflow-hidden rounded-[24px] bg-[linear-gradient(135deg,#2A1F1A_0%,#3A2A20_52%,#4A3024_100%)] px-4 py-6 shadow-[var(--sh-2)] sm:px-6 sm:py-7">
      <span
        aria-hidden
        className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full bg-brand/25 blur-3xl"
      />
      <div className="relative flex flex-col gap-4 sm:grid sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1.7fr)] sm:items-center sm:gap-6">
        <div className="flex flex-wrap items-center justify-between gap-2 sm:block">
          <div className="flex items-center gap-2 text-white">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand text-white shadow-pop">
              <SparkleIcon size={17} />
            </span>
            <div>
              <h2 className="text-base font-extrabold sm:text-lg">오늘의 공실 타임특가</h2>
              <p className="text-[12px] text-white/60">비어 있는 시간대를 할인가로</p>
            </div>
          </div>
          <span className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-white/90 backdrop-blur sm:mt-3 sm:inline-flex">
            <ClockIcon size={14} />
            <span className="text-[12px] font-medium">오늘 마감까지</span>
            <span className="text-sm font-extrabold tabular-nums tracking-wider">{countdown}</span>
          </span>
        </div>

        <div className="no-scrollbar flex gap-3 overflow-x-auto pb-1 sm:pb-0">
          {deals.map((space) => {
            const finalPrice = Math.round((space.pricePerHour * (100 - space.discountRate)) / 100);
            /* 특가가 1건이면 넓은 카드로 — 어두운 띠 안에 카드 하나만 떠 있던 빈 공간을 없앤다 */
            const wide = deals.length === 1;
            return (
              <Link
                key={space.id}
                href={`/spaces/${space.id}`}
                className={cn(
                  "group shrink-0 overflow-hidden rounded-2xl bg-white/95 shadow-[var(--sh-1)] ring-1 ring-white/40 transition hover:-translate-y-0.5 hover:shadow-[var(--sh-2)]",
                  wide ? "flex w-full items-stretch" : "w-[220px] sm:w-[240px]"
                )}
              >
                <div
                  className={cn(
                    "relative overflow-hidden",
                    wide ? "h-auto w-[118px] shrink-0 sm:w-[42%] sm:max-w-[360px]" : "h-28"
                  )}
                >
                  <SpaceMedia space={space} size={wide ? "sm" : "xs"} />
                  <span className="absolute left-2 top-2 rounded-full bg-brand px-2 py-0.5 text-[11px] font-extrabold leading-4 text-white shadow-sm">
                    {space.discountRate}% OFF
                  </span>
                </div>
                <div className={cn("min-w-0 flex-1", wide ? "flex flex-col justify-center gap-1 p-4" : "p-3")}>
                  <p className="text-[12px] font-medium text-ink-mute">
                    {space.region} {space.district}
                  </p>
                  <p
                    className={cn(
                      "truncate font-bold text-ink group-hover:text-brand-dark",
                      wide ? "text-[15px] sm:text-[17px]" : "mt-0.5 text-sm"
                    )}
                  >
                    {space.name}
                  </p>
                  {wide && (
                    <p className="truncate text-[12px] text-ink-soft">
                      최대 {space.capacity}명 · 오늘 특가
                    </p>
                  )}
                  <div className="mt-1 flex items-baseline gap-1.5">
                    <span className={cn("font-extrabold text-brand-deep", wide ? "text-[17px] sm:text-[19px]" : "text-sm")}>
                      {won(finalPrice)}
                    </span>
                    <span className="text-[12px] text-ink-faint line-through">{won(space.pricePerHour)}</span>
                    <span className="text-[12px] text-ink-mute">/시간</span>
                    {wide && (
                      <span className="ml-auto hidden items-center gap-0.5 text-[12px] font-bold text-brand-dark sm:inline-flex">
                        특가 보기
                        <ChevronRightIcon size={14} />
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
