"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useApp } from "@/components/AppProvider";
import { CategoryChips } from "@/components/Bits";
import { SpaceGrid } from "@/components/SpaceCard";
import { CloseIcon, SearchIcon } from "@/components/Icons";
import { PRICE_RANGES, REGIONS } from "@/lib/constants";
import { filterSpaces, type SortKey } from "@/lib/filter";
import type { Category } from "@/lib/types";

const SORTS: { key: SortKey; label: string }[] = [
  { key: "recommend", label: "추천순" },
  { key: "price", label: "가격 낮은순" },
];

const SELECT_CLASS =
  "h-11 w-full min-w-0 rounded-full border border-[#EFE6DC] bg-white pl-3.5 pr-1.5 text-[13px] font-bold text-ink shadow-[var(--sh-1)] transition focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/10 sm:w-auto sm:pr-3 sm:text-[13.5px]";

function SearchContent() {
  const params = useSearchParams();
  const { visibleSpaces, ready } = useApp();

  const initialCategory = (params.get("category") ?? "all") as Category | "all";
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [category, setCategory] = useState<Category | "all">(initialCategory);
  const [region, setRegion] = useState(params.get("region") ?? "all");
  const [price, setPrice] = useState(params.get("price") ?? "all");
  const [guests, setGuests] = useState(Number(params.get("guests") ?? 0));
  const [sort, setSort] = useState<SortKey>(
    (params.get("sort") as SortKey) === "price" ? "price" : "recommend"
  );

  const results = useMemo(
    () => filterSpaces(visibleSpaces, { query, category, region, price, guests, sort }),
    [visibleSpaces, query, category, region, price, guests, sort]
  );

  function reset() {
    setQuery("");
    setCategory("all");
    setRegion("all");
    setPrice("all");
    setGuests(0);
    setSort("recommend");
  }

  const priceLabel = PRICE_RANGES.find((range) => range.key === price)?.label ?? "전체 가격";
  const activeCount =
    (region !== "all" ? 1 : 0) + (price !== "all" ? 1 : 0) + (guests > 0 ? 1 : 0) + (sort !== "recommend" ? 1 : 0);

  return (
    <div className="container-page py-6 sm:py-10">
      <div className="ui-section-head">
        <p className="ui-eyebrow">SEARCH</p>
        <h1 className="text-[26px] font-extrabold tracking-[-0.03em] text-ink sm:text-[32px]">공간 찾기</h1>
        <p className="ui-section-sub">지역·키워드·카테고리로 원하는 공간을 골라보세요.</p>
      </div>

      <form
        onSubmit={(event) => event.preventDefault()}
        className="mt-5 flex items-center gap-2 rounded-[22px] border border-[#EFE6DC] bg-white p-2 shadow-[var(--sh-2)] ring-1 ring-brand/5 transition focus-within:border-brand/40 focus-within:ring-brand/15 sm:rounded-full"
      >
        <SearchIcon size={19} className="ml-2 shrink-0 text-brand-dark" />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="성수 루프탑, 파티룸, 촬영 스튜디오…"
          className="w-full bg-transparent px-1 py-2 text-[15px] font-medium outline-none placeholder:text-ink-mute"
          aria-label="검색어"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            className="shrink-0 rounded-full px-2.5 py-1 text-xs font-bold text-ink-mute hover:text-brand-dark"
          >
            지우기
          </button>
        )}
      </form>

      <div className="mt-5">
        <CategoryChips active={category} onSelect={setCategory} />
      </div>

      {/* 스크롤해도 필터가 따라오도록 상단 고정 (모바일 390px에서도 4칸이 한 줄에 들어간다) */}
      <div className="sticky top-14 z-20 -mx-4 mt-4 border-y border-[#EFE6DC] bg-[#FBF7F2]/95 px-4 py-2.5 backdrop-blur md:top-16">
        <div className="grid grid-cols-4 gap-1.5 sm:flex sm:items-center sm:gap-2">
          <select
            value={region}
            onChange={(event) => setRegion(event.target.value)}
            className={SELECT_CLASS}
            aria-label="지역"
          >
            <option value="all">지역 전체</option>
            {REGIONS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          <select
            value={price}
            onChange={(event) => setPrice(event.target.value)}
            className={SELECT_CLASS}
            aria-label="가격대"
          >
            {PRICE_RANGES.map((range) => (
              <option key={range.key} value={range.key}>
                {range.label}
              </option>
            ))}
          </select>
          <select
            value={guests}
            onChange={(event) => setGuests(Number(event.target.value))}
            className={SELECT_CLASS}
            aria-label="인원"
          >
            <option value={0}>인원 전체</option>
            {[2, 4, 6, 10, 15, 20, 25].map((count) => (
              <option key={count} value={count}>
                {count}명 이상
              </option>
            ))}
          </select>
          <select
            value={sort}
            onChange={(event) => setSort(event.target.value as SortKey)}
            className={SELECT_CLASS}
            aria-label="정렬"
          >
            {SORTS.map((item) => (
              <option key={item.key} value={item.key}>
                {item.label}
              </option>
            ))}
          </select>
        </div>
        {activeCount > 0 && (
          <div className="mt-2 flex items-center justify-between gap-2">
            <p className="min-w-0 truncate text-[12px] font-semibold text-ink-mute">
              {[
                region !== "all" ? region : null,
                price !== "all" ? priceLabel : null,
                guests > 0 ? `${guests}명 이상` : null,
                sort !== "recommend" ? "가격 낮은순" : null,
              ]
                .filter(Boolean)
                .join(" · ")}
            </p>
            <button
              type="button"
              onClick={reset}
              className="inline-flex shrink-0 items-center gap-1 rounded-full border border-ink-line px-2.5 py-1 text-[12px] font-bold text-ink-soft"
            >
              <CloseIcon size={12} />
              초기화
            </button>
          </div>
        )}
      </div>

      <div className="mt-5 flex flex-wrap items-end justify-between gap-2">
        <p className="text-[15px] font-bold text-ink">
          {query ? `‘${query}’ ` : ""}검색 결과{" "}
          {ready ? (
            <span className="text-[18px] font-extrabold text-brand-deep">{results.length}</span>
          ) : (
            <span className="skeleton ml-1 inline-block h-4 w-6 align-middle" />
          )}
          개
        </p>
        <p className="text-[12px] font-medium text-ink-mute">시간당 요금 · 실시간 예약</p>
      </div>

      <div className="mt-3">
        {ready ? (
          <SpaceGrid spaces={results} onReset={reset} />
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="ui-cardx overflow-hidden">
                <div className="skeleton aspect-[4/3] rounded-none" />
                <div className="space-y-2 p-4">
                  <div className="skeleton h-3 w-1/3" />
                  <div className="skeleton h-4 w-3/4" />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="container-page py-10">
          <div className="skeleton h-8 w-40" />
          <div className="mt-4 skeleton h-12 w-full" />
        </div>
      }
    >
      <SearchContent />
    </Suspense>
  );
}
