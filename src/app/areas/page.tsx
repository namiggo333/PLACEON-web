import Link from "next/link";
import type { Metadata } from "next";
import { CATEGORIES } from "@/lib/constants";
import { fetchPublicSpaces } from "@/lib/server-data";
import { ALL_REGIONS, REGION_SLUGS, SITE_NAME, SITE_URL } from "@/lib/seo";
import { SpaceCard } from "@/components/SpaceCard";

export const revalidate = 600;

export const metadata: Metadata = {
  title: `지역별 공간대여 찾기 | ${SITE_NAME}`,
  description:
    "서울·경기·부산·경남 등 전국 지역별 파티룸·키즈룸·연습실·촬영스튜디오·회의실을 한눈에. 이곳저곳에서 시간 단위로 예약하세요.",
  alternates: { canonical: `${SITE_URL}/areas` },
};

export default async function AreasIndexPage() {
  const spaces = await fetchPublicSpaces();
  const counts = new Map<string, number>();
  for (const space of spaces) counts.set(space.region, (counts.get(space.region) ?? 0) + 1);

  const regions = ALL_REGIONS.map((region) => ({
    region,
    slug: REGION_SLUGS[region],
    count: counts.get(region) ?? 0,
  })).sort((a, b) => b.count - a.count);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <div className="ui-section-head">
        <p className="ui-eyebrow">AREA</p>
        <h1 className="text-[26px] font-extrabold tracking-[-0.03em] text-ink sm:text-[32px]">
          어느 동네에서 모일까요?
        </h1>
        <p className="ui-section-sub">
          지역을 고르면 그 동네에서 지금 예약할 수 있는 공간과 카테고리별 모음이 나옵니다.
        </p>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
        {regions.map((item) => (
          <Link
            key={item.region}
            href={`/areas/${item.slug}`}
            className="ui-cardx ui-cardx-hover flex items-center justify-between px-4 py-3.5"
          >
            <span className="text-[14.5px] font-extrabold text-ink">{item.region}</span>
            <span
              className={
                item.count > 0
                  ? "rounded-full bg-brand-light px-2 py-1 text-[12px] font-extrabold text-brand-strong"
                  : "text-[12px] font-semibold text-ink-mute"
              }
            >
              {item.count > 0 ? `${item.count}곳` : "준비 중"}
            </span>
          </Link>
        ))}
      </div>

      <h2 className="mt-10 text-[20px] font-extrabold tracking-[-0.02em] text-ink">카테고리로 찾기</h2>
      <div className="mt-3 flex flex-wrap gap-2">
        {CATEGORIES.map((category) => (
          <Link
            key={category.key}
            href={`/search?category=${category.key}`}
            className="rounded-full border border-[#EFE6DC] bg-white px-3.5 py-2 text-[13px] font-bold text-ink-soft shadow-[var(--sh-1)] transition hover:border-brand/40 hover:text-brand-dark"
          >
            {category.emoji} {category.label}
          </Link>
        ))}
      </div>

      {spaces.length > 0 && (
        <>
          <h2 className="mt-10 text-[20px] font-extrabold tracking-[-0.02em] text-ink">지금 예약할 수 있는 공간</h2>
          <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {spaces.slice(0, 6).map((space) => (
              <SpaceCard key={space.id} space={space} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
