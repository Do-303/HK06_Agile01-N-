"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { WfSheet } from "@/components/WfSheet";
import { Divider, NewsSummaryCard, SectionTitle, TitleText, buttonClass } from "@/components/ui";
import { Mole } from "@/components/ui/Mole";
import { ChevronDown, Search, X } from "lucide-react";
import { TrackedLink } from "@/components/analytics/Analytics";
import { MonthStrip } from "@/features/timeline/MonthStrip";
import { newsLink } from "@/features/timeline/newsLink";
import { shortDate } from "@/lib/home";
import { searchHref, type KeywordEvidence } from "@/lib/keyword";
import { cn } from "@/lib/utils";

/** 화면으로 내려보내는 가벼운 기사 */
export interface ArticleLite {
  id: string;
  title: string;
  publisher: string;
  publishedAt: string;
  /** 제목·사건명이 아니라 요약에만 검색어가 언급된 기사 */
  mention?: boolean;
}

export interface KeywordEventLite {
  /** 사건 id */
  id: string;
  articleId: string | null;
  title: string;
  date: string;
  summary: string;
  industryName: string;
}

export interface KeywordSummaryData {
  query: string;
  /** 검색 범위 이름 ('전체 산업' 또는 산업 이름) */
  scopeName: string;
  /** '검색 결과 전체' 또는 '최근 사건 5건' (요약에 넣은 범위) */
  scopeText: string;
  /** 요약에 넣은 사건의 기간 '2026년 9월~12월' */
  rangeText: string;
  lines: { month: string; text: string }[];
  evidence: KeywordEvidence[];
}


// ───────────── 검색칸 (07-A·07) ─────────────

/** Figma Input Search(454:68): 353×52 흰 바탕·모서리 8·기본 그림자, label/large 16, 오른쪽 24px 돋보기. 제출하면 키워드별 흐름(07)으로 */
export function KeywordForm({
  industryId,
  initial,
  scope = null,
  month,
}: {
  industryId: string;
  initial: string;
  /** 검색 범위 (null = 전체 산업). 새 검색어에도 유지 */
  scope?: string | null;
  /** 07-A 에서 다이얼로 고른 달 (고르지 않았으면 undefined → 결과의 최근 달) */
  month?: string;
}) {
  const router = useRouter();
  const [value, setValue] = useState(initial);

  function submit(e: FormEvent) {
    e.preventDefault();
    const q = value.trim().slice(0, 50);
    if (!q) return;
    router.push(searchHref(industryId, q, month, scope));
  }

  return (
    <form role="search" onSubmit={submit} className="w-full">
      <div className="flex h-[52px] items-center gap-3 rounded-md bg-card px-4 shadow-default">
        <label htmlFor="keyword-q" className="sr-only">
          키워드
        </label>
        <input
          id="keyword-q"
          name="q"
          type="search"
          enterKeyHint="search"
          maxLength={50}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="사건명 또는 키워드를 입력하세요."
          className="h-full min-w-0 flex-1 bg-transparent t-label-lg text-ink outline-none focus-visible:outline-none placeholder:text-ink-3 [&::-webkit-search-cancel-button]:hidden"
        />
        {value && (
          <button
            type="button"
            onClick={() => setValue("")}
            aria-label="지우기"
            className="touch-48 shrink-0 text-ink-2 active:text-ink"
          >
            <X aria-hidden size={20} strokeWidth={2} />
          </button>
        )}
        <button type="submit" aria-label="검색" className="touch-48 shrink-0 text-ink active:text-action-pressed">
          <Search aria-hidden size={24} strokeWidth={2} />
        </button>
      </div>
    </form>
  );
}

export interface ScopeIndustry {
  id: string;
  name: string;
  hasFlow: boolean;
}

/** 검색 범위 태그 (Figma TAG 흰색, 간격 16): '전체 산업' + 산업들. 고른 범위는 차콜 바탕 */
function ScopeTags({
  industryId,
  query,
  scope,
  industries,
}: {
  industryId: string;
  query: string;
  scope: string | null;
  industries: ScopeIndustry[];
}) {
  // Figma 07: '전체 산업' + 흐름이 있는 산업만 (지금 고른 범위는 항상 보인다)
  const items = [
    { id: null as string | null, name: "전체 산업" },
    ...industries.filter((i) => i.hasFlow || i.id === scope).map((i) => ({ id: i.id as string | null, name: i.name })),
  ];
  return (
    <ul aria-label="검색 범위" className="flex flex-wrap gap-4">
      {items.map((it) => {
        const on = it.id === scope;
        return (
          <li key={it.id ?? "all"}>
            <Link
              href={searchHref(industryId, query || undefined, undefined, it.id)}
              replace
              aria-current={on ? "true" : undefined}
              className={cn(
                "touch-48 flex items-start whitespace-nowrap rounded-sm px-1.5 py-0.5 t-label-sm",
                on ? "bg-inverse text-white" : "bg-card text-ink active:bg-surface",
              )}
            >
              {it.name}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/**
 * 연도 다이얼 (Figma 1839:27616): 흰 패널(안쪽 16·모서리 8) 안 100×46 칩 3칸.
 * 고른 해는 차콜 바탕·종이색 14 Medium, 나머지는 종이색 바탕·차콜 14 Regular. 결과가 없는 해는 누를 수 없다.
 */
function YearDial({ months, selected, onSelect }: { months: string[]; selected: string; onSelect: (month: string) => void }) {
  const y = Number(selected.slice(0, 4));
  const years = [y - 2, y - 1, y];
  return (
    <ul aria-label="연도" className="flex items-center justify-between rounded-md bg-card p-4">
      {years.map((n) => {
        const on = n === y;
        const last = months.filter((m) => m.startsWith(`${n}-`)).pop();
        return (
          <li key={n}>
            <button
              type="button"
              disabled={!on && !last}
              aria-pressed={on}
              onClick={() => last && !on && onSelect(last)}
              className={cn(
                "flex h-[46px] w-[100px] items-center justify-center rounded-sm",
                on ? "bg-inverse t-label-md text-paper" : "bg-paper t-body-sm text-ink disabled:text-ink-3",
              )}
            >
              {n}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

/**
 * 07·07-A 위쪽 묶음 (Figma 07 '내용물 슬롯' 첫 칸, 간격 36):
 * [검색칸 + 범위 태그(간격 18)] · 구분선 · [연도 다이얼 + 월 다이얼(간격 18)]
 */
function KeywordTop({
  industryId,
  query,
  scope,
  industries,
  months,
  month,
  onSelectMonth,
  formMonth,
  mole,
}: {
  industryId: string;
  query: string;
  scope: string | null;
  industries: ScopeIndustry[];
  months: string[];
  month: string | null;
  onSelectMonth?: (m: string) => void;
  formMonth?: string;
  /** Figma 07-A: 태그 오른쪽 아래에서 손 흔드는 두더지 */
  mole?: boolean;
}) {
  return (
    <div className="relative flex flex-col gap-9">
      <div className="flex flex-col gap-[18px]">
        <KeywordForm key={query} industryId={industryId} initial={query} scope={scope} month={formMonth} />
        <ScopeTags industryId={industryId} query={query} scope={scope} industries={industries} />
      </div>
      {mole && <Mole pose="wave" height={77} className="absolute top-[64.67px] left-[238px]" />}
      {month && onSelectMonth && months.length > 0 && (
        <>
          <Divider />
          <div className="flex flex-col gap-[18px]">
          <YearDial months={months} selected={month} onSelect={onSelectMonth} />
            <MonthStrip months={months} selected={month} onSelect={onSelectMonth} variant="keyword" />
          </div>
        </>
      )}
    </div>
  );
}

/** 07-A 키워드 입력: 검색칸·범위 태그·연도/월 다이얼. 다이얼로 달을 고르면 검색할 때 그달로 연다 */
export function KeywordInput({
  industryId,
  scope,
  industries,
  months,
}: {
  industryId: string;
  scope: string | null;
  industries: ScopeIndustry[];
  months: string[];
}) {
  const [month, setMonth] = useState(months[months.length - 1] ?? null);
  const [picked, setPicked] = useState(false);
  return (
    <KeywordTop
      industryId={industryId}
      query=""
      scope={scope}
      industries={industries}
      months={months}
      month={month}
      onSelectMonth={(m) => {
        setMonth(m);
        setPicked(true);
      }}
      formMonth={picked && month ? month : undefined}
      mole
    />
  );
}

/** 07-G 검색 결과 없음 위쪽: 검색칸·범위 태그·구분선 (고를 달이 없어 다이얼은 없다) */
export function KeywordEmptyTop({ industryId, query, scope, industries }: { industryId: string; query: string; scope: string | null; industries: ScopeIndustry[] }) {
  return <KeywordTop industryId={industryId} query={query} scope={scope} industries={industries} months={[]} month={null} />;
}

// ───────────── 키워드별 흐름 (07·07-C·D·E) ─────────────

export interface KeywordFlowData {
  industryId: string;
  /** 검색 범위 (null = 전체 산업) */
  scope: string | null;
  /** 범위 칩에 쓸 산업 목록 */
  industries: ScopeIndustry[];
  query: string;
  months: string[];
  initialMonth: string;
  eventsByMonth: Record<string, KeywordEventLite[]>;
  articleCounts: Record<string, number>;
  summary: KeywordSummaryData | null;
}

/** '최신순 ⌄' (Figma BTN_MonthlyFlow 모양, 코발트 12 + 24px chevron-down). 정렬은 최신순 고정이라 표시만 한다 */
export function LatestFirst() {
  return (
    <span className="flex shrink-0 items-center justify-end gap-2 t-label-sm text-link">
      최신순
      <ChevronDown aria-hidden size={24} strokeWidth={2} />
    </span>
  );
}

export function KeywordFlow({ data }: { data: KeywordFlowData }) {
  const [month, setMonth] = useState(data.initialMonth);
  const events = data.eventsByMonth[month] ?? [];
  const articleCount = data.articleCounts[month] ?? 0;
  const n = Number(month.slice(5, 7));
  const year = month.slice(0, 4);
  const here = searchHref(data.industryId, data.query, month, data.scope);
  const monthHref = `/search/month?${new URLSearchParams({
    q: data.query,
    industry: data.industryId,
    ...(data.scope ? { scope: data.scope } : {}),
    month,
  }).toString()}`;
  // 결과가 여러 해에 걸치면 달 앞에 연도를 붙인다 (월 선택 칸에는 연도가 없다)
  const multiYear = data.months[0]?.slice(0, 4) !== data.months[data.months.length - 1]?.slice(0, 4);
  const monthTitle = multiYear ? `${year}년 ${n}월` : `${n}월`;

  function selectMonth(m: string) {
    setMonth(m);
    // 고른 달을 주소에 남긴다: 기사를 보고 돌아오면 같은 달 (18 '뒤로 가면 선택한 기간과 검색어 유지')
    const url = new URL(window.location.href);
    url.searchParams.set("month", m);
    window.history.replaceState(null, "", url);
  }

  return (
    <div className="flex flex-col gap-16">
      <section aria-label="키워드 흐름">
        <KeywordTop
          industryId={data.industryId}
          query={data.query}
          scope={data.scope}
          industries={data.industries}
          months={data.months}
          month={month}
          onSelectMonth={selectMonth}
        />
      </section>

      <section aria-labelledby="keyword-events-title" className="relative flex flex-col gap-4">
        <Divider />
        {events.length === 0 ? (
          /* 07-D: 그달 주요 뉴스가 없을 때 heading/small 두 줄 */
          <h3 id="keyword-events-title" className="t-heading-sm text-ink">
            {monthTitle}에 선정된 주요 뉴스가 없어요!
            <br />
            {articleCount > 0 ? `‘${data.query}’ 관련 기사는 ${articleCount}건 있어요.` : `‘${data.query}’ 관련 기사도 없어요.`}
          </h3>
        ) : (
          <>
            {/* Figma 07: 구분선 왼쪽 위에 걸터앉은 물음표 두더지 */}
            <Mole pose="question" height={56} className="absolute top-[-35.33px] left-[-10px]" />
            <TitleText as="h3" id="keyword-events-title" aside={events.length > 1 && <LatestFirst />}>
              <span className="sr-only">{monthTitle} </span>
              {events.length}건의 뉴스가 발견되었어요
            </TitleText>
            <ol className="flex flex-col gap-4">
              {events.map((e, i) => (
                <li key={e.id}>
                  <TrackedLink {...newsLink(e, here, i, year)} className="block rounded-md active:opacity-80">
                    <NewsSummaryCard
                      tag="주요 뉴스"
                      meta={shortDate(e.date)}
                      title={e.title}
                      titleAs="span"
                      description={e.summary ? <span className="t-caption">{e.summary}</span> : undefined}
                      descriptionClamp={2}
                    />
                  </TrackedLink>
                </li>
              ))}
            </ol>
          </>
        )}
      </section>

      {(data.summary || articleCount > 0) && (
        <div className="flex flex-col gap-4">
          {data.summary && <KeywordSummary data={data.summary} placement="inline" />}
          {/* Figma 07 에는 없고 07-D(주요 뉴스 없는 달)에만 있다 */}
          {articleCount > 0 && events.length === 0 && (
            <Link href={monthHref} className={buttonClass("primary")}>
              {n}월 관련 기사 모아보기
            </Link>
          )}
        </div>
      )}
    </div>
  );
}

/** 기사 줄: Figma NEWS_Card (흰 바탕·안쪽 16·간격 12, 제목 heading/xsmall 18, 오른쪽 정렬 '매체 · 날짜' 12 보조색) */
export function ArticleRows({ articles, from }: { articles: ArticleLite[]; from: string }) {
  return (
    <ul className="flex flex-col gap-4">
      {articles.map((a) => (
        <li key={a.id}>
          <Link
            href={`/articles/${a.id}?from=${encodeURIComponent(from)}`}
            className="flex flex-col gap-3 bg-card p-4 shadow-default active:bg-surface"
          >
            <span className="t-heading-xs text-ink">{a.title}</span>
            <span className="self-end t-meta text-ink-2">
              {a.publisher} · {shortDate(a.publishedAt)}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

// ───────────── 07-B 키워드 AI 요약 ─────────────

/** 바닥의 '↑ 키워드 전체 흐름 AI 요약' 버튼과 시트 (07-B). 닫으면 보던 달 그대로 */
export function KeywordSummary({ data, placement = "bottom" }: { data: KeywordSummaryData; placement?: "inline" | "bottom" }) {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  // 근거 기사로 갈 때: 시트를 먼저 닫고, 지금 주소(고른 달 포함)를 돌아올 곳으로 넘긴다
  function openArticle(articleId: string) {
    setOpen(false);
    const from = `${window.location.pathname}${window.location.search}`;
    router.push(`/articles/${articleId}?from=${encodeURIComponent(from)}`);
  }
  return (
    <>
      {/* Figma 07·07-D·07-F: 코발트 CTA '키워드 전체 흐름 AI 요약'. inline 은 내용 흐름 안, bottom 은 탭 바 위에 붙는다 */}
      {placement === "inline" ? (
        <button type="button" onClick={() => setOpen(true)} className={buttonClass("cta")}>
          키워드 전체 흐름 AI 요약
        </button>
      ) : (
        <div className="sticky above-tabbar z-10 mt-auto bg-paper px-5 pt-2 pb-5">
          <button type="button" onClick={() => setOpen(true)} className={buttonClass("cta")}>
            키워드 전체 흐름 AI 요약
          </button>
        </div>
      )}
      <WfSheet open={open} onClose={() => setOpen(false)} title={`${data.query} 전체 요약`} closeText="닫고 검색 결과로 돌아가기">
        <p className="mt-3 t-meta text-ink-2">
          {data.scopeName} · {data.rangeText} · {data.scopeText}
        </p>
        <div className="mt-4 flex flex-col gap-1 rounded-md bg-paper p-3 t-body-sm">
          {data.lines.map((l, i) => (
            <p key={i}>{l.text}</p>
          ))}
        </div>
        <p className="mt-2 t-tiny text-ink-2">사건마다 정리된 요약을 시간순으로 모았어요. 근거 기사로 확인해 주세요.</p>
        {data.evidence.length > 0 && (
          <>
            <SectionTitle as="h3" className="mt-6">
              근거 기사 {data.evidence.length}건
            </SectionTitle>
            <ul className="mt-4 flex flex-col gap-3">
              {data.evidence.map((e) => (
                <li key={e.articleId} className="flex flex-col gap-1 rounded-md bg-paper p-3">
                  <span className="flex items-center justify-between gap-3">
                    <span className="t-caption text-ink-2">{shortDate(e.date)}</span>
                    <button
                      type="button"
                      onClick={() => openArticle(e.articleId)}
                      aria-label={`${e.title} 기사 보기`}
                      className="touch-48 shrink-0 t-caption text-link active:text-link-pressed"
                    >
                      기사 보러 가기
                    </button>
                  </span>
                  <span className="line-clamp-2 t-label-md">{e.title}</span>
                </li>
              ))}
            </ul>
          </>
        )}
      </WfSheet>
    </>
  );
}
