"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { REGIONS } from "@/lib/constants";
import { cn, midnightCountdown, won } from "@/lib/format";
import type { Space } from "@/lib/types";
import { SpaceMedia } from "./SpaceCard";
import { ChevronRightIcon, ClockIcon, PinIcon, SearchIcon, SparkleIcon, UsersIcon } from "./Icons";

/** 홈 히어로의 마스코트 배너 — 마스코트가 크게 등장하는 브랜드 카드 */
export function MascotBanner({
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
        className={`flex items-center gap-3 overflow-hidden rounded-xl2 bg-blush shadow-card ring-1 ring-white/70 transition active:scale-[0.995] ${
          className ?? ""
        }`}
        aria-label="공간 둘러보기"
      >
        <div className="min-w-0 flex-1 py-3 pl-4">
          <span className="inline-flex items-center gap-1 rounded-full bg-white/85 px-2 py-0.5 text-[12px] font-extrabold text-brand-dark shadow-sm">
            <SparkleIcon size={11} />
            이곳저곳 PICK
          </span>
          <p className="mt-1.5 text-[13.5px] font-extrabold leading-snug text-ink">
            지금, 이곳저곳에서
            <br />
            특별한 공간을 만나보세요!
          </p>
        </div>
        <div className="relative mr-3 h-[76px] w-[76px] shrink-0 overflow-hidden rounded-full ring-4 ring-white/80">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/mascot-hero.webp"
            alt="돋보기를 든 이곳저곡 마스코트"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-[50%_18%]"
          />
        </div>
      </Link>
    );
  }

  return (
    <div
      className={`relative aspect-[5/6] overflow-hidden rounded-xl3 bg-blush shadow-float ring-1 ring-white/70 ${
        className ?? ""
      }`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/mascot-hero.webp"
        alt="핫핑크 야구모자와 돋보기를 든 이곳저곳 마스코트"
        loading="eager"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-[50%_16%]"
      />
      <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/85 px-2.5 py-1 text-[12px] font-extrabold text-brand-dark shadow-sm backdrop-blur">
        <SparkleIcon size={11} />
        이곳저곳 PICK
      </span>
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-deep/40 via-brand-deep/5 to-transparent p-3 pt-14 sm:p-3.5 sm:pt-16">
        <div className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-card ring-1 ring-brand/10">
          <div className="min-w-0 flex-1">
            <p className="text-[13px] font-extrabold leading-snug text-ink sm:text-[13px]">
              지금, 이곳저곳에서
              <br />
              특별한 공간을 만나보세요!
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
      className="flex flex-col gap-2 rounded-2xl bg-white p-2.5 shadow-float md:flex-row md:items-center md:gap-1 md:rounded-full md:p-2"
    >
      <label className="flex flex-1 items-center gap-2 rounded-xl px-3 py-2 md:rounded-full">
        <SearchIcon size={18} className="shrink-0 text-brand-dark" />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="어떤 공간을 찾으시나요?"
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
      <button type="submit" className="btn-primary md:rounded-full md:px-6">
        <SearchIcon size={17} />
        검색
      </button>
    </form>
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
    <section className="overflow-hidden rounded-xl2 bg-gradient-to-br from-[#1B1624] via-[#2A1B2C] to-[#4A1F38] px-4 py-6 sm:px-6 sm:py-7">
      <div className="flex flex-col gap-4 sm:grid sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1.7fr)] sm:items-center sm:gap-6">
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
                "group shrink-0 overflow-hidden rounded-xl bg-white/95 shadow-sm transition hover:-translate-y-0.5",
                wide ? "flex w-full items-stretch" : "w-[220px] sm:w-[240px]"
              )}
            >
              <div
                className={cn(
                  "relative overflow-hidden",
                  wide ? "h-auto w-[118px] shrink-0 sm:w-[42%] sm:max-w-[360px]" : "h-28"
                )}
              >
                <SpaceMedia space={space} />
                <span className="badge absolute left-2 top-2 bg-brand text-white">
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
                <div className={cn("flex items-baseline gap-1.5", wide ? "mt-1" : "mt-1")}>
                  <span className={cn("font-extrabold text-brand-dark", wide ? "text-[17px] sm:text-[19px]" : "text-sm")}>
                    {won(finalPrice)}
                  </span>
                  <span className="text-[12px] text-ink-mute line-through">{won(space.pricePerHour)}</span>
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
