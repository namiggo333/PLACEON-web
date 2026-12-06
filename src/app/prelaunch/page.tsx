import type { Metadata } from "next";
import Link from "next/link";
import {
  BoltIcon,
  CalendarIcon,
  CheckIcon,
  ChevronRightIcon,
  LinkIcon,
  SparkleIcon,
  StoreIcon,
} from "@/components/Icons";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: `사장님 무료 사전 입점 | ${SITE_NAME}`,
  description:
    "12월 프리런칭 기간, 이곳저곳에 공간을 등록하면 등록비·수수료 0원. 예약 요청·입금 확인·전용 예약 링크까지 사장님 센터에서 무료로 관리하세요.",
  alternates: { canonical: `${SITE_URL}/prelaunch` },
  openGraph: {
    title: "사장님 공간, 지금 등록하면 무료 — 이곳저곳 12월 프리런칭",
    description: "등록비 0원 · 수수료 0% · 전용 예약 링크 무료. 정식 오픈 전 사전 입점 사장님을 모집합니다.",
    url: `${SITE_URL}/prelaunch`,
  },
};

const BENEFITS = [
  {
    icon: StoreIcon,
    title: "등록비·수수료 0원",
    desc: "사전 입점 기간에는 공간 등록도, 플랫폼 예약도 무료예요.",
  },
  {
    icon: CalendarIcon,
    title: "예약·입금 확인 한곳에서",
    desc: "예약 요청, 입금 확인, 공실 차단을 사장님 센터에서 한 번에 처리해요.",
  },
  {
    icon: LinkIcon,
    title: "전용 예약 링크 · QR 무료",
    desc: "인스타·카톡 손님에게 내 공간 예약 링크를 바로 보낼 수 있어요.",
  },
  {
    icon: SparkleIcon,
    title: "지금부터 홈·검색에 노출",
    desc: "등록하면 바로 손님 화면에 소개돼요. 사진과 소개는 나중에 다듬어도 돼요.",
  },
];

const STEPS = [
  {
    title: "사장님 계정으로 가입",
    desc: "이메일과 비밀번호만 있으면 1분이면 끝나요.",
  },
  {
    title: "공간 정보 입력",
    desc: "이름·지역·요금·사진(있으면)만 넣으면 바로 공개돼요. 계좌는 등록 후에 넣어도 돼요.",
  },
  {
    title: "예약 링크 공유",
    desc: "전용 예약 링크나 QR을 손님에게 보내면 예약 요청이 들어와요.",
  },
];

const FAQ = [
  {
    q: "지금은 결제가 되나요?",
    a: "정식 카드 결제는 2027년 1월 통신판매업 등록 후 열릴 예정이에요. 그전까지는 손님이 예약을 요청하고, 안내된 사장님 계좌로 입금하면 사장님이 확인해 확정하는 방식으로 운영돼요.",
  },
  {
    q: "사진이 없어도 등록할 수 있나요?",
    a: "네. 사진 없이도 공간을 등록할 수 있어요. 사진을 올리기 전에는 카테고리 일러스트 커버로 보이고, 나중에 사장님 센터에서 언제든 사진을 추가할 수 있어요.",
  },
  {
    q: "입금 계좌는 꼭 지금 넣어야 하나요?",
    a: "아니에요. 공간을 먼저 공개하고 계좌는 나중에 넣어도 돼요. 다만 계좌가 없으면 손님 화면에 입금 안내가 나가지 않아 예약이 확정되지 않으니, 예약을 받기 전에 꼭 등록해 주세요.",
  },
  {
    q: "정식 오픈 후 수수료는 어떻게 되나요?",
    a: "정식 오픈 시점의 요금제는 아직 확정 전이에요. 사전 입점 사장님께는 먼저 안내드리고, 지금 등록해 두시면 사전 입점 혜택이 그대로 적용돼요.",
  },
];

export default function PrelaunchPage() {
  return (
    <div className="bg-[linear-gradient(180deg,#FFF2F8_0%,#FFFCFD_38%,#FFFFFF_100%)]">
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand/15 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -left-28 top-52 h-72 w-72 rounded-full bg-[#FFD9E9]/70 blur-3xl"
          aria-hidden
        />
        <div className="container-page relative pb-12 pt-10 sm:pb-16 sm:pt-16">
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <span className="ui-ribbon">
                <span className="rounded-full bg-brand px-2 py-0.5 text-[11px] font-extrabold text-white">
                  12월 프리런칭
                </span>
                <b>사장님 무료 사전 입점</b>
              </span>

              <h1 className="mt-5 heading-1 text-ink sm:text-[46px]">
                사장님 공간,
                <br />
                <span className="text-brand-dark">지금 등록하면 무료</span>
              </h1>
              <p className="mt-4 max-w-lg text-[14.5px] leading-relaxed text-ink-soft sm:text-base">
                정식 오픈 전 사전 입점 기간에는 <b className="text-ink">등록비·수수료 0원</b>. 예약 요청부터
                입금 확인, 전용 예약 링크까지 이곳저곳 사장님 센터에서 그대로 관리하세요.
              </p>

              <div className="mt-6 flex flex-col gap-2 sm:flex-row">
                <Link
                  href="/auth?mode=signup&role=host"
                  className="btn-primary h-[52px] rounded-xl px-6 text-[16px]"
                >
                  무료로 공간 등록하기
                  <ChevronRightIcon size={17} />
                </Link>
                <Link href="/host" className="btn-ghost h-[52px] rounded-xl px-5 text-[15px]">
                  사장님 센터 미리 보기
                </Link>
              </div>

              <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-[12.5px] font-semibold text-ink-soft">
                {["가입 1분", "사진 없이도 등록", "계좌·수수료 부담 없음"].map((item) => (
                  <li key={item} className="inline-flex items-center gap-1">
                    <CheckIcon size={13} className="text-brand" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative">
              <div className="ui-cardx overflow-hidden p-5 sm:p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[12px] font-bold text-ink-mute">사장님 센터 미리보기</p>
                    <p className="mt-1 text-[19px] font-extrabold tracking-[-0.02em] text-ink">
                      오늘 처리할 일
                    </p>
                  </div>
                  <span className="ui-badge ui-badge--pay">
                    <BoltIcon size={13} />
                    입금 확인 1건
                  </span>
                </div>

                <div className="mt-4 space-y-2.5">
                  <div className="flex items-center gap-3 rounded-2xl bg-brand-light/70 p-3.5">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-brand-dark shadow-sm">
                      <CalendarIcon size={18} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[13px] font-bold text-ink">성수 루프탑 라운지</p>
                      <p className="text-[12px] text-ink-mute">12월 12일 18:00 · 2시간 · 4명</p>
                    </div>
                    <span className="text-[15px] font-extrabold text-brand-deep">60,800원</span>
                  </div>
                  <div className="flex items-center gap-3 rounded-2xl border border-[#F2EAEF] p-3.5">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-ink-line/40 text-ink-soft">
                      <LinkIcon size={18} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[13px] font-bold text-ink">전용 예약 링크</p>
                      <p className="truncate text-[12px] text-ink-mute">igotjeogot.com/pay/내공간</p>
                    </div>
                    <span className="rounded-lg bg-ink px-2.5 py-1.5 text-[12px] font-bold text-white">
                      복사
                    </span>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2">
                  {[
                    { label: "이번 달 예약", value: "3건" },
                    { label: "노출 중", value: "1곳" },
                    { label: "수수료", value: "0%" },
                  ].map((item) => (
                    <div key={item.label} className="rounded-xl bg-[#FBFAFC] px-3 py-2.5 text-center">
                      <p className="text-[16px] font-extrabold text-ink">{item.value}</p>
                      <p className="mt-0.5 text-[11px] font-semibold text-ink-mute">{item.label}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-center text-[11px] text-ink-faint">
                  실제 화면과 다를 수 있는 예시예요.
                </p>
              </div>

              <div className="absolute -bottom-5 -left-3 hidden items-center gap-2 rounded-2xl bg-white px-3.5 py-2.5 shadow-[var(--sh-2)] ring-1 ring-brand/10 sm:flex">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-brand text-white">
                  <CheckIcon size={16} />
                </span>
                <div>
                  <p className="text-[12px] font-extrabold text-ink">등록비 0원</p>
                  <p className="text-[11px] text-ink-mute">사전 입점 기간</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container-page space-y-14 pb-16">
        <section>
          <div className="ui-section-head mb-4">
            <p className="ui-eyebrow">BENEFITS</p>
            <h2 className="ui-section-title">사전 입점 사장님이 받는 것</h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {BENEFITS.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <div key={benefit.title} className="ui-cardx ui-cardx-hover p-5">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-light text-brand-dark">
                    <Icon size={21} />
                  </span>
                  <h3 className="mt-3.5 text-[15.5px] font-extrabold tracking-[-0.02em] text-ink">
                    {benefit.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-ink-soft">{benefit.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section>
          <div className="ui-section-head mb-4">
            <p className="ui-eyebrow">HOW IT WORKS</p>
            <h2 className="ui-section-title">등록은 3단계, 3분이면 끝</h2>
          </div>
          <ol className="grid gap-3 sm:grid-cols-3">
            {STEPS.map((step, index) => (
              <li key={step.title} className="ui-cardx relative p-5">
                <span className="absolute right-4 top-4 text-[28px] font-extrabold leading-none text-brand-light">
                  0{index + 1}
                </span>
                <span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-[13px] font-extrabold text-white">
                  {index + 1}
                </span>
                <h3 className="mt-3 text-[15px] font-extrabold text-ink">{step.title}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-ink-soft">{step.desc}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="overflow-hidden rounded-[28px] bg-[linear-gradient(135deg,#1B1624_0%,#2A1B2C_50%,#4A1F38_100%)] p-6 text-white sm:p-9">
          <div className="grid gap-6 sm:grid-cols-[1.2fr_0.8fr] sm:items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand/25 px-2.5 py-1 text-[12px] font-bold text-[#FFB0CE]">
                <StoreIcon size={13} /> 이곳저곳 파트너스
              </span>
              <h2 className="mt-3 text-xl font-extrabold leading-snug sm:text-[26px]">
                지금 등록해 두면,
                <br />
                정식 오픈 전부터 손님이 찾아옵니다
              </h2>
              <p className="mt-2 text-[13px] leading-relaxed text-white/70 sm:text-sm">
                지금 등록하면 바로 홈·검색에 소개되고, 정식 오픈 전까지 사진과 소개를 천천히 다듬을 수 있어요.
                예약 요청과 입금 확인도 그대로 받을 수 있습니다.
              </p>
              <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                <Link href="/auth?mode=signup&role=host" className="btn bg-brand text-white hover:bg-brand-dark sm:w-auto">
                  <SparkleIcon size={16} />
                  무료로 공간 등록하기
                </Link>
                <a
                  href="mailto:namiggo333@gmail.com?subject=%EC%9D%B4%EA%B3%B3%EC%A0%80%EA%B3%B3%20%EB%AC%B4%EB%A3%8C%20%EC%82%AC%EC%A0%84%20%EC%9E%85%EC%A0%90%20%EB%AC%B8%EC%9D%98"
                  className="btn border border-white/30 text-white hover:bg-white/10 sm:w-auto"
                >
                  입점 문의 메일 보내기
                </a>
              </div>
            </div>
            <div className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/15">
              <p className="text-[12px] font-bold text-white/60">사전 입점 안내</p>
              <ul className="mt-2 space-y-2 text-[12.5px] leading-relaxed text-white/85">
                <li className="flex gap-2">
                  <CheckIcon size={14} className="mt-0.5 shrink-0 text-[#FF8FBB]" />
                  공간 여러 개도 무료로 등록
                </li>
                <li className="flex gap-2">
                  <CheckIcon size={14} className="mt-0.5 shrink-0 text-[#FF8FBB]" />
                  사진·소개는 나중에 수정 가능
                </li>
                <li className="flex gap-2">
                  <CheckIcon size={14} className="mt-0.5 shrink-0 text-[#FF8FBB]" />
                  예약·입금 관리는 사장님 센터에서
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section>
          <div className="ui-section-head mb-4">
            <p className="ui-eyebrow">FAQ</p>
            <h2 className="ui-section-title">사전 입점, 자주 묻는 것</h2>
          </div>
          <div className="space-y-2">
            {FAQ.map((item) => (
              <details key={item.q} className="group ui-cardx px-5 py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-[14.5px] font-extrabold text-ink [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <ChevronRightIcon
                    size={16}
                    className="shrink-0 text-ink-faint transition group-open:rotate-90"
                  />
                </summary>
                <p className="mt-2.5 text-[13px] leading-relaxed text-ink-soft">{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="ui-cardx flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-[18px] font-extrabold tracking-[-0.02em] text-ink">
              공간 등록이 어렵게 느껴지시나요?
            </h2>
            <p className="mt-1 text-[13px] leading-relaxed text-ink-soft">
              공간 이름·지역·요금만 알려주시면 등록과 소개 문구까지 도와드려요. 아래로 메일 주세요.
            </p>
          </div>
          <a
            href="mailto:namiggo333@gmail.com?subject=%EC%9D%B4%EA%B3%B3%EC%A0%80%EA%B3%B3%20%EC%82%AC%EC%A0%84%20%EC%9E%85%EC%A0%90%20%EB%AC%B8%EC%9D%98"
            className="btn-primary shrink-0 rounded-xl px-5"
          >
            입점 문의하기
          </a>
        </section>

        <p className="rounded-2xl bg-[#FBFAFC] px-4 py-3.5 text-[12px] leading-relaxed text-ink-mute">
          이곳저곳은 현재 <b className="text-ink-soft">통신판매업 등록 전 사전 입점 기간</b>입니다. 카드 결제는 정식
          오픈 후 열리며, 그전까지는 예약 요청 → 사장님 계좌 입금 확인 방식으로 운영됩니다. 요금·수수료 정책은 정식
          오픈 전에 다시 안내드립니다.
        </p>
      </div>
    </div>
  );
}
