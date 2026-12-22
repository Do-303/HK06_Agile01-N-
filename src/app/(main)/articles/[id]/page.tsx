import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageLoading } from "@/components/layout/PageLoading";
import { BackLink } from "@/components/layout/BackLink";
import { FlowEntryLink } from "@/components/FlowEntryLink";
import { ScrapButton } from "@/components/ui/ScrapButton";
import { TornEdge } from "@/components/TornEdge";
import { SearchIconLink, darkButtonClass } from "@/components/wf";
import { safeReturnPath } from "@/lib/http";
import { formatDate, monthLabel } from "@/lib/flow";
import { getArticleDetail } from "@/services/repository";
import { cn } from "@/lib/utils";
import { ArticleOpenTracker, ScreenView } from "@/components/analytics/Analytics";

export const metadata: Metadata = { title: "기사" };

/** 원문 보기: '흐름에서 보기'(파랑) 옆의 흰 보조 버튼 */
const sourceButtonClass =
  "flex h-12 flex-1 items-center justify-center gap-1 rounded-md paper-button t-item";

const PARTS = [
  { key: "fact", title: "사실" },
  { key: "context", title: "맥락" },
  { key: "impact", title: "영향" },
] as const;

/** 종이 색: 제목(바탕색) 아래로 한 장씩 찢겨 내려갈수록 진해진다. 마지막 장이 화면 끝까지 채운다 */
const PAPER = "#f5f5f3";
const LAYERS = ["#eeeeed", "#e7e7e5", "#dfdfdd"];

/**
 * 18 기사 상세 (와이어프레임 v2): 산업 / 달 / 사건 경로, 제목·매체·발행일, 사실·맥락·영향.
 * 사실·맥락·영향은 구분선 대신 찢긴 종이 경계와 점점 진해지는 종이 색으로 나눈다.
 * 원문 보기(흰색)·흐름에서 보기(파랑, 강조)는 하단 탭 바 위에 고정해 스크롤하지 않아도 보인다.
 * 기사 본문은 보여주지 않는다. 뒤로 가면 들어온 화면(기간·검색어 포함)으로 돌아간다.
 */
export default function ArticlePage({ params, searchParams }: PageProps<"/articles/[id]">) {
  return (
    <Suspense fallback={<PageLoading />}>
      <Content params={params} searchParams={searchParams} />
    </Suspense>
  );
}

async function Content({ params, searchParams }: PageProps<"/articles/[id]">) {
  const [{ id }, sp] = await Promise.all([params, searchParams]);
  const detail = await getArticleDetail(id, Array.isArray(sp.event) ? sp.event[0] : sp.event);
  if (!detail) notFound();
  const { article, events, flowEventId, industryName } = detail;
  const meta = `${article.publisher} · ${formatDate(article.publishedAt)}${article.dateFromArticleKey ? " (기사 키 기준)" : ""}`;
  const parts = PARTS.filter((p) => article[p.key]);
  const flowEvent = events.find((e) => e.id === flowEventId) ?? null;
  const back = safeReturnPath(sp.from) ?? (flowEventId ? `/events/${flowEventId}` : "/articles");

  // 맨 아래 종이에 이어 붙는 내용. 종이가 진해서 보조 글자도 한 단계 진하게 쓴다
  const more = (
    <>
      {parts.length > 0 && article.aiSummary && (
        <p className="mt-4 t-tiny text-[#565b61]">AI가 기사로 정리한 요약이에요. 원문으로 확인해 주세요.</p>
      )}

      {/* 사건이 하나면 아래 '흐름에서 보기'와 같은 곳이라 여러 건일 때만 보여준다 */}
      {events.length > 1 && (
        <details className="group mt-6 border-b border-line-strong">
          <summary className="flex cursor-pointer list-none items-center justify-between pb-4 [&::-webkit-details-marker]:hidden">
            <span className="t-item">이 기사가 근거인 사건 {events.length}건</span>
            <span className="t-small font-bold text-[#565b61]">
              <span className="group-open:hidden">펼치기</span>
              <span className="hidden group-open:inline">접기</span>
              <span aria-hidden className="ml-2 text-[10px]">
                <span className="group-open:hidden">▾</span>
                <span className="hidden group-open:inline">▴</span>
              </span>
            </span>
          </summary>
          <ul className="pb-3">
            {events.map((e) => (
              <li key={e.id}>
                <Link href={`/events/${e.id}`} className="flex min-h-12 items-center gap-3 active:bg-surface">
                  <span className="w-11 shrink-0 t-small text-[#565b61]">{monthLabel(e.month)}</span>
                  <span className="min-w-0 flex-1 t-text font-bold">{e.title}</span>
                  {e.number && <span className="t-small text-[#565b61]">[{e.number}]</span>}
                </Link>
              </li>
            ))}
          </ul>
        </details>
      )}
    </>
  );

  return (
    <>
      <ScreenView type="article" industryId={article.industryId} />
      <ArticleOpenTracker articleId={article.id} linkedEventIds={events.map((e) => e.id)} />
      <header className="app-header torn-top">
        <BackLink href={back} label="기사 목록" />
        <div className="flex shrink-0 items-center gap-4">
          <ScrapButton
            label="스크랩"
            content={{
              kind: "article",
              key: `article:${article.id}`,
              title: article.title,
              body: article.fact,
              meta,
              eventId: null,
              articleId: article.id,
              url: article.url,
              basisDate: null,
              aiSummary: article.aiSummary,
              sources: [],
            }}
          />
          <SearchIconLink href={`/search?industry=${encodeURIComponent(article.industryId)}`} />
        </div>
      </header>
      <main className="flex flex-1 flex-col">
        <div className="px-5 pt-[18px] pb-[14px]">
          {/* 연결된 사건이 없으면 산업과 달만 (와이어프레임 '기사 상세 표시 기준') */}
          <p className="t-small text-ink-2">
            {industryName}
            <span aria-hidden>&nbsp;&nbsp;&nbsp;/&nbsp;&nbsp;&nbsp;</span>
            {monthLabel(article.publishedAt.slice(0, 7))}
            {flowEvent && (
              <>
                <span aria-hidden>&nbsp;&nbsp;&nbsp;/&nbsp;&nbsp;&nbsp;</span>
                {flowEvent.title}
              </>
            )}
          </p>
          <h1 className="mt-3 text-[21px] leading-[30px] font-bold tracking-[-0.02em]">{article.title}</h1>
          <p className="mt-2 t-text text-ink-2">
            {article.publisher}
            <span aria-hidden>&nbsp;&nbsp;&nbsp;·&nbsp;&nbsp;&nbsp;</span>
            {formatDate(article.publishedAt)}
            {article.dateFromArticleKey && " (기사 키 기준)"}
          </p>
        </div>

        <section aria-label="기사 요약" className="flex flex-1 flex-col">
          {parts.map((p, i) => (
            <div
              key={p.key}
              className="relative px-5 pt-[30px] pb-[14px] paper-grain last:flex-1"
              style={{ backgroundColor: LAYERS[i] }}
            >
              <TornEdge color={i === 0 ? PAPER : LAYERS[i - 1]} seed={i * 5 + 3} double={i === 0} />
              <h2 className="t-item-lg">{p.title}</h2>
              <p className="mt-[6px] t-text">{article[p.key]}</p>
              {i === parts.length - 1 && more}
            </div>
          ))}
          {parts.length === 0 && (
            <div className="relative flex-1 px-5 pt-[34px] pb-[14px] paper-grain" style={{ backgroundColor: LAYERS[0] }}>
              <TornEdge color={PAPER} seed={3} double />
              <p className="t-text">이 기사의 사실·맥락·영향 요약은 아직 준비 중이에요.</p>
              {more}
            </div>
          )}
        </section>

        {/* 탭 바 위에 고정. 화면 아래에서 덮어 올라온 종이처럼 윗변이 찢겨 있다 */}
        <div className="sticky above-tabbar z-10 flex gap-2 bg-paper px-5 pt-[10px] pb-5">
          <TornEdge color={PAPER} seed={21} double flip />
          {article.url ? (
            <a href={article.url} target="_blank" rel="noopener noreferrer" className={flowEventId ? sourceButtonClass : darkButtonClass}>
              원문 보기 <span aria-hidden>&nbsp;↗</span>
              <span className="sr-only">(새 창)</span>
            </a>
          ) : (
            <button type="button" disabled className={cn(flowEventId ? sourceButtonClass : darkButtonClass, "opacity-40")}>
              원문 링크 준비 중
            </button>
          )}
          {flowEventId && (
            <FlowEntryLink
              href={`/events/${flowEventId}`}
              select={{ kind: "event", id: flowEventId, origin: "article_detail", flowYear: article.publishedAt.slice(0, 4) }}
              className={cn(darkButtonClass, "flex-[1.6]")}
            >
              흐름에서 보기 <span aria-hidden>&nbsp;›</span>
            </FlowEntryLink>
          )}
        </div>
      </main>
    </>
  );
}
