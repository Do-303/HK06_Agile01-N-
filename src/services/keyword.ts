import "server-only";
import { getDataset } from "./dataset";
import { eventMonth, searchArticles } from "@/lib/flow";
import { eventDate } from "@/lib/home";
import { articlesByMonth, keywordInitialMonth, keywordMonths, keywordSummary, matchEvents } from "@/lib/keyword";
import type { ArticleLite, KeywordEventLite, KeywordSummaryData } from "@/features/search/KeywordViews";
import type { Article } from "@/types/domain";

const lite = (a: Article): ArticleLite => ({ id: a.id, title: a.title, publisher: a.publisher, publishedAt: a.publishedAt });

/** 키워드별 흐름(07)·관련 기사 모아보기(07-F)가 함께 쓰는 검색 결과 */
export async function keywordResult(query: string, industryId: string, requestedMonth?: string | null) {
  const ds = await getDataset();
  const events = matchEvents(query, ds.events, industryId);
  const articles = searchArticles(query, ds.articles, ds.events, industryId);
  const byMonthArticles = articlesByMonth(articles);
  const eventsByMonth: Record<string, KeywordEventLite[]> = {};
  for (const e of events) {
    (eventsByMonth[eventMonth(e)] ??= []).push({ id: e.id, title: e.title, date: eventDate(e), summary: e.description });
  }
  for (const list of Object.values(eventsByMonth)) list.sort((a, b) => b.date.localeCompare(a.date) || a.id.localeCompare(b.id));
  const months = keywordMonths([...Object.keys(eventsByMonth), ...Object.keys(byMonthArticles)]);
  const initialMonth = keywordInitialMonth(months, Object.keys(eventsByMonth), requestedMonth);
  const s = keywordSummary(events, ds.articles);
  const label = (m: string) => `${m.slice(0, 4)}년 ${Number(m.slice(5, 7))}월`;
  const summary: KeywordSummaryData | null = events.length
    ? {
        query,
        rangeText:
          months.length > 1 && months[0].slice(0, 4) === months[months.length - 1].slice(0, 4)
            ? `${label(months[0])}~${Number(months[months.length - 1].slice(5, 7))}월`
            : months.length > 1
              ? `${label(months[0])}~${label(months[months.length - 1])}`
              : label(months[0]),
        lines: s.lines,
        evidence: s.evidence,
      }
    : null;
  return {
    months,
    initialMonth,
    eventsByMonth,
    articlesByMonth: Object.fromEntries(Object.entries(byMonthArticles).map(([m, list]) => [m, list.map(lite)])),
    articleCounts: Object.fromEntries(Object.entries(byMonthArticles).map(([m, list]) => [m, list.length])),
    summary,
  };
}
