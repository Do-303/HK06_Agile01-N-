"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { PageLoading } from "@/components/layout/PageLoading";
import { useMemberOnly } from "@/components/ui/FlowLogin";
import { Chevron, DarkButtonLink, KeywordSearchLink, Rule, TitleRow } from "@/components/wf";
import { TrackedLink } from "@/components/analytics/Analytics";
import { track } from "@/lib/analytics";
import { newsLink } from "@/features/timeline/newsLink";
import { ScrollRestorer } from "./FlowClient";
import { useDragScroll } from "@/components/ui/useDragScroll";
import { MonthStrip } from "./MonthStrip";
import { NewsAlert, type NewsAlertItem } from "./NewsAlert";
import { cn } from "@/lib/utils";
import { CHANGE_KIND_TEXT, homeHref, shortDate, updatesSince, visitHome, type EventUpdate, type MonthEvent } from "@/lib/home";
import { readPrefs, savePrefs, usePrefs } from "@/store/prefs";
import { localToday, readVisit, saveVisit } from "@/store/visits";
import { readFlowPosition, saveFlowPosition } from "@/store/flowPosition";
import type { Industry } from "@/types/domain";

export interface IndustryHomeData {
  industry: Industry;
  industries: Industry[];
  /** 주소에 산업이 있었는지 (없으면 기기에 저장된 관심 산업으로 바꿔 연다) */
  industryFromUrl: boolean;
  months: string[];
  initialMonth: string;
  /** 주소에 달이 있었는지 */
  monthFromUrl: boolean;
  /** 더보기를 펼친 채로 돌아왔는지 (주소의 more=1) */
  initialExpanded: boolean;
  byMonth: Record<string, MonthEvent[]>;
  updates: EventUpdate[];
  /** 맨 위 알림에 띄우는 최신 기사 */
  news: NewsAlertItem[];
}

/** 놓친 소식 카드는 앞의 몇 장만 넘겨 본다. 나머지는 '전체 보기'(05) */
const CAROUSEL_MAX = 5;

/** 월별 주요 뉴스는 처음에 3건만. 나머지는 '더보기' */
const MONTH_NEWS_SHOWN = 3;

/**
 * 관심 산업 홈 (와이어프레임 v2 03·04·08·13~16). 하단 탭 '월별 뉴스'의 첫 화면.
 * 로그인한 사람만 본다. 아니면 01 전체 기사로 돌려보내고 02 로그인 안내를 띄운다.
 */
export function IndustryHome({ data }: { data: IndustryHomeData }) {
  const prefs = usePrefs();
  const router = useRouter();
  // 로그인하고 돌아와도 주소로 열었던 달과 펼친 상태를 유지한다
  const fromUrl = { month: data.monthFromUrl ? data.initialMonth : null, more: data.initialExpanded };
  const member = useMemberOnly(homeHref({ industry: data.industryFromUrl ? data.industry.id : null, ...fromUrl }));

  // 주소에 산업이 없으면 마지막으로 보던 관심 산업으로 연다 (흐름이 있는 산업만)
  // 보던 산업이 없거나 목록에서 빠졌으면 관심 산업 중 첫 번째로
  const preferred = [prefs?.currentIndustry, ...(prefs?.subscriptions.map((s) => s.industryId) ?? [])].find((id) =>
    data.industries.some((i) => i.id === id && i.hasFlow),
  );
  const redirectTo = !data.industryFromUrl && preferred && preferred !== data.industry.id ? preferred : null;
  const redirectHref = redirectTo && homeHref({ industry: redirectTo, ...fromUrl });
  useEffect(() => {
    if (member && redirectHref) router.replace(redirectHref);
  }, [member, redirectHref, router]);

  if (!member || prefs === undefined || redirectTo) return <PageLoading />;
  return <Home key={data.industry.id} data={data} />;
}

function Home({ data }: { data: IndustryHomeData }) {
  const { industry } = data;
  const [month, setMonth] = useState(data.initialMonth);
  const [expanded, setExpanded] = useState(data.initialExpanded);
  // 방문 기록: undefined = 아직 안 읽음, null = 첫 방문(08)
  const [since, setSince] = useState<string | null | undefined>(undefined);

  useEffect(() => {
    const { since: s, next } = visitHome(readVisit(industry.id), localToday());
    saveVisit(industry.id, next);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- 기기 저장소는 하이드레이션 뒤에만 읽을 수 있다
    setSince(s);
  }, [industry.id]);

  function selectMonth(m: string) {
    if (m === month) return; // 보던 달을 다시 눌러도 펼친 목록을 접지 않는다
    setMonth(m);
    setExpanded(false);
    // 고른 달을 주소에 남긴다: 사건을 보고 돌아오면 같은 달·위치로 (15 '복귀 시 월과 위치 유지')
    const url = new URL(window.location.href);
    url.searchParams.set("month", m);
    url.searchParams.delete("more");
    window.history.replaceState(null, "", url);
  }

  function toggleMore() {
    const open = !expanded;
    if (open)
      track("month_events_expand", {
        industry_id: industry.id,
        flow_year: year,
        event_month: month,
        hidden_count: hidden,
        hidden_individual_count: hidden,
      });
    setExpanded(open);
    // 주소가 바뀌면 저장해 둔 위치로 스크롤되므로 비운다
    saveFlowPosition({ ...readFlowPosition(), path: "", scrollY: 0 });
    // 펼친 상태도 주소에 남긴다: 기사를 보고 돌아와도 펼친 채로
    const url = new URL(window.location.href);
    url.searchParams.set("month", month);
    if (open) url.searchParams.set("more", "1");
    else url.searchParams.delete("more");
    window.history.replaceState(null, "", url);
  }

  const events = data.byMonth[month] ?? [];
  const hidden = Math.max(0, events.length - MONTH_NEWS_SHOWN);
  const shown = expanded ? events : events.slice(0, MONTH_NEWS_SHOWN);
  const n = Number(month.slice(5, 7));
  const year = month.slice(0, 4);
  // 기사·사건을 보고 돌아올 주소 (15 '복귀 시 월과 위치 유지')
  const here = `/timeline?${new URLSearchParams({ industry: industry.id, month, ...(expanded ? { more: "1" } : {}) }).toString()}`;

  return (
    <>
      <header className="app-header torn-top">
        <IndustrySwitcher industries={data.industries} current={industry} />
      </header>
      <main className="flex flex-1 flex-col px-5 pt-5">
        <ScrollRestorer />
        <NewsAlert industryId={industry.id} items={data.news} />
        <KeywordSearchLink href={`/search?industry=${encodeURIComponent(industry.id)}`} />

        {since === undefined ? (
          <div className="h-[100px]" />
        ) : since === null ? (
          <FirstVisit />
        ) : (
          <Missed industryId={industry.id} since={since} updates={updatesSince(data.updates, since, localToday())} />
        )}

        <Rule />

        <section aria-labelledby="monthly-title" className="pt-[19px]">
          <TitleRow id="monthly-title" title="월별 주요 뉴스" aside={`${year}년`} />
          <div className="mt-[18px]">
            <MonthStrip months={data.months} selected={month} onSelect={selectMonth} />
          </div>
          <TitleRow
            as="h3"
            className="mt-6 pb-[17px]"
            titleClass="t-item-md"
            title={
              <>
                {n}월 주요 뉴스&nbsp;&nbsp;{events.length}건
              </>
            }
            aside="최신순"
          />
          {events.length === 0 && <Rule />}
          {events.length === 0 ? (
            <div className="flex flex-col items-center pt-12">
              <p className="t-item-md">{n}월에 선정된 주요 뉴스가 없어요.</p>
              <DarkButtonLink
                href={`/timeline/month?industry=${encodeURIComponent(industry.id)}&month=${month}`}
                className="mt-[38px]"
              >
                {n}월 기사 모아보기 <span aria-hidden>&nbsp;›</span>
              </DarkButtonLink>
            </div>
          ) : (
            <ol id="monthly-news" className="flex flex-col gap-2" onClickCapture={() => saveFlowPosition({ ...readFlowPosition(), path: here, scrollY: window.scrollY })}>
              {shown.map((e, i) => (
                <li key={e.id}>
                  {/* 한 줄 (이동준 MVP 관심 산업 홈): 날짜 12 · 제목 14 굵게 · 아래 설명 11 · › */}
                  <TrackedLink
                    {...newsLink(e, here, i, year)}
                    className="flex min-h-16 items-start gap-2 px-3 py-[9px] paper-card"
                  >
                    <span className="w-[35px] shrink-0 pt-[3px] t-tiny text-ink-2">{shortDate(e.date)}</span>
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className="t-text font-bold">{e.title}</span>
                      {e.summary && <span className="mt-[3px] line-clamp-1 text-[11px] leading-4 tracking-[-0.02em] text-ink-2">{e.summary}</span>}
                    </span>
                    <span aria-hidden className="shrink-0 t-item-md">
                      ›
                    </span>
                  </TrackedLink>
                </li>
              ))}
            </ol>
          )}
          {hidden > 0 && (
            <div className="flex justify-center pt-3">
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls="monthly-news"
                onClick={toggleMore}
                className="touch-48 flex h-8 items-center gap-1 rounded-full border border-line-strong bg-card px-4 t-small font-bold text-ink-2 active:bg-surface"
              >
                {expanded ? "접기" : "더보기"}
                <span aria-hidden>{expanded ? "−" : "+"}</span>
              </button>
            </div>
          )}
        </section>
        <div className="h-6" />
      </main>
    </>
  );
}

/** 헤더: 'AI 산업 흐름 ▾'. 누르면 제목 바로 아래로 산업 목록이 펼쳐진다. 바깥을 누르거나 Esc 로 닫는다 */
function IndustrySwitcher({ industries, current }: { industries: Industry[]; current: Industry }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      trigger.current?.focus();
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      ref={box}
      className="relative"
      onBlur={(e) => {
        // Tab 으로 목록을 벗어나면 닫는다
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <h1>
        <button
          ref={trigger}
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="industry-menu"
          className="touch-48 flex items-center gap-3 t-screen active:opacity-60"
        >
          {current.name} 산업 흐름
          <span aria-hidden className="text-[11px]">
            {open ? "▴" : "▾"}
          </span>
        </button>
      </h1>
      <ul
        id="industry-menu"
        hidden={!open}
        aria-label="산업 바꾸기"
        className="absolute top-full left-0 mt-2 max-h-[calc(100dvh-160px)] w-[220px] overflow-y-auto rounded-md border-[0.5px] border-card-line bg-card p-1 shadow-[0_6px_16px_#38362e33]"
      >
        {industries.map((i) => {
          const active = i.id === current.id;
          return (
            <li key={i.id}>
              <button
                type="button"
                disabled={!i.hasFlow}
                aria-current={active}
                onClick={() => {
                  setOpen(false);
                  trigger.current?.focus();
                  if (active) return;
                  savePrefs({ ...readPrefs(), currentIndustry: i.id });
                  router.push(`/timeline?industry=${encodeURIComponent(i.id)}`);
                }}
                className={cn(
                  "flex h-12 w-full items-center justify-between rounded-sm px-3 t-item focus-visible:-outline-offset-2! active:bg-surface disabled:font-normal disabled:text-ink-3",
                  active && "bg-surface",
                )}
              >
                {i.name}
                {active && <span aria-hidden>✓</span>}
                {!i.hasFlow && <span className="t-tiny text-ink-3">준비 중</span>}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** 08 첫 방문: 다음 방문부터 놓친 소식이 이 자리에 */
function FirstVisit() {
  return (
    <section className="pt-[21px] pb-[34px]">
      <h2 className="t-card">관심 산업 소식을 모아 볼게요</h2>
      <p className="mt-[13px] t-text text-ink-2">다음 방문부터 놓친 소식이 여기에 표시돼요.</p>
    </section>
  );
}

/** 03 펼침 / 04 접힘: 놓친 소식 요약과 카드 넘겨 보기 */
function Missed({ industryId, since, updates }: { industryId: string; since: string; updates: EventUpdate[] }) {
  const [open, setOpen] = useState(true);
  const count = updates.length;
  const fresh = updates.filter((u) => u.kind === "new").length;
  const changed = count - fresh;
  const cards = updates.slice(0, CAROUSEL_MAX);
  const showCards = open && count > 0;

  return (
    <section aria-labelledby="missed-title" className={cn("pt-[23px]", showCards ? "pb-[14px]" : "pb-[27px]")}>
      <div className="flex items-center justify-between gap-3">
        <h2 id="missed-title" className="t-screen">
          {count > 0 ? (
            <button
              type="button"
              aria-expanded={open}
              aria-controls="missed-cards"
              onClick={() => setOpen((v) => !v)}
              className="touch-48 flex items-center gap-3 active:opacity-60"
            >
              놓친 소식&nbsp;&nbsp;{count}건
              <Chevron up={open} />
              <span className="sr-only">{open ? "접기" : "펼치기"}</span>
            </button>
          ) : (
            <>놓친 소식&nbsp;&nbsp;0건</>
          )}
        </h2>
        <Link
          href={`/missed?industry=${encodeURIComponent(industryId)}`}
          className="touch-48 shrink-0 t-small font-bold text-link active:opacity-60"
        >
          전체 보기 <span aria-hidden>&nbsp;›</span>
        </Link>
      </div>
      <p className="mt-3 t-small text-ink-2">
        {shortDate(since)} 이후
        <Dot />
        {count > 0 ? (
          <>
            새 사건 {fresh}건
            <Dot />
            사건 변화 {changed}건
          </>
        ) : (
          "달라진 사건 없음"
        )}
      </p>
      {showCards && <MissedCarousel id="missed-cards" cards={cards} />}
    </section>
  );
}

function Dot() {
  return <span aria-hidden>&nbsp;&nbsp;&nbsp;·&nbsp;&nbsp;&nbsp;</span>;
}

/** 놓친 소식 카드 (264×151, 겹친 흰 종이). 옆 카드가 살짝 보이게 넘겨 본다. 아래에 점과 'n / 전체' */
function MissedCarousel({ id, cards }: { id: string; cards: EventUpdate[] }) {
  const ref = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const drag = useDragScroll<HTMLUListElement>();

  function onScroll() {
    const el = ref.current;
    if (!el) return;
    const step = 264 + 14;
    setIndex(Math.min(cards.length - 1, Math.round(el.scrollLeft / step)));
  }

  return (
    <div id={id} className="mt-[21px]">
      <ul
        ref={ref}
        onScroll={onScroll}
        {...drag}
        aria-label="놓친 소식"
        className="-mr-5 flex snap-x snap-mandatory gap-[14px] overflow-x-auto pr-5 pb-2 select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {cards.map((c, i) => (
          <li
            key={c.id}
            aria-label={`${i + 1} / ${cards.length}`}
            className="flex w-[264px] shrink-0 snap-start flex-col rounded-[2px] paper-stack px-[15px] pt-[15px] pb-[13px]"
          >
            <span className="t-small font-bold">
              {CHANGE_KIND_TEXT[c.kind]}
              <Dot />
              {shortDate(c.changedAt)}
            </span>
            <TrackedTitle card={c} />
            <span className="mt-[9px] line-clamp-1 t-text">{c.summary}</span>
            <Link href={`/events/${c.id}/related`} className="touch-48 mt-[15px] self-start t-small font-bold text-link active:opacity-60">
              근거 기사 {c.articleCount}건 <span aria-hidden>&nbsp;›</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-[6px] flex items-center justify-between">
        <span className="w-12" />
        <span aria-hidden className="flex gap-[9px]">
          {cards.map((c, i) => (
            <span key={c.id} className={cn("size-[9px] rounded-full border border-ink", i === index && "bg-ink")} />
          ))}
        </span>
        <span className="w-12 text-right t-small font-bold text-ink-2">
          {index + 1} / {cards.length}
        </span>
      </div>
    </div>
  );
}

function TrackedTitle({ card }: { card: EventUpdate }) {
  return (
    <Link href={`/events/${card.id}`} className="mt-[11px] line-clamp-1 t-card active:opacity-60">
      {card.title}
    </Link>
  );
}

