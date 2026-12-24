import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { ChevronDown, ChevronRight } from "lucide-react";
import { PageLoading } from "@/components/layout/PageLoading";
import { FlowEntryLink } from "@/components/FlowEntryLink";
import { grayButtonClass } from "@/components/wf";
import { NewsSummaryCard, Notice, SectionTitle, TitleText, flowLinkClass } from "@/components/ui";
import { shortDate } from "@/lib/home";
import { getArticleList, getIndustryOrDefault } from "@/services/repository";
import { ScreenView } from "@/components/analytics/Analytics";
import { Mole } from "@/components/ui/Mole";

export const metadata: Metadata = { title: "전체 기사" };

const PAGE = 30;

/**
 * 01 전체 기사 (Figma 2063:6145): 로그인 없이 읽는 첫 화면. 편집자 검토 전 최신 기사를 최신순으로.
 * 헤더 '관심 산업 선택 ⌄'·'산업 흐름 보기'는 로그인을 확인한다(02). 기사 카드 → 18 기사 상세.
 */
export default function ArticlesPage({ searchParams }: PageProps<"/articles">) {
  return (
    <>
      <ScreenView type="articles" />
      <Suspense fallback={<PageLoading />}>
        <Content searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function Content({ searchParams }: Pick<PageProps<"/articles">, "searchParams">) {
  const sp = await searchParams;
  const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";
  const industry = await getIndustryOrDefault(one(sp.industry));
  if (!industry) return <Notice>산업 정보를 불러오지 못했어요.</Notice>;
  const n = Math.min(Math.max(Number(one(sp.n)) || PAGE, PAGE), 3000);
  const { articles, total } = await getArticleList(industry.id, n);
  function listHref(count: number) {
    const params = new URLSearchParams();
    if (one(sp.industry)) params.set("industry", industry!.id);
    if (count > PAGE) params.set("n", String(count));
    return params.size ? `/articles?${params}` : "/articles";
  }
  const here = listHref(n);
  const flowHref = `/timeline?industry=${encodeURIComponent(industry.id)}`;

  return (
    <>
      {/* Figma 01 상단 제목: '관심 산업 선택 ⌄'. 누르면 관심 산업 설정(비로그인은 02 로그인 안내) */}
      <header className="app-header torn-top">
        <h1 className="min-w-0 flex-1">
          <FlowEntryLink
            href="/onboarding"
            className="touch-48 flex w-full items-center justify-between gap-3 t-screen active:text-action-pressed"
          >
            <span className="min-w-0 truncate">관심 산업 선택</span>
            <ChevronDown aria-hidden size={24} strokeWidth={2} className="shrink-0" />
          </FlowEntryLink>
        </h1>
      </header>
      {/* Figma 01 내용물 슬롯(직계 간격 64): 최신 기사 TITLE_Text + 안내 → 산업 SLOT_Section(소제목 + 흐름 보기, NEWS_SummaryCard White 목록) */}
      <main className="flex flex-1 flex-col gap-16 px-5 pt-6">
        <div className="flex flex-col gap-4">
          <TitleText
            aside={
              <span className="flex shrink-0 items-center gap-2 t-label-sm text-link">
                최신순
                <ChevronDown aria-hidden size={24} strokeWidth={2} />
              </span>
            }
          >
            최신 기사
          </TitleText>
          <p className="t-body-sm text-ink-2">
            편집자 검토 전 기사예요.
            <br />
            월별 흐름은 검토 후 한 달에 한 번 정리해요.
          </p>
        </div>

        <section aria-labelledby="industry-title" className="flex flex-col gap-8">
          <SectionTitle
            as="h3"
            id="industry-title"
            aside={
              <FlowEntryLink href={flowHref} className={flowLinkClass}>
                {industry.name} 산업 흐름 보기
                <ChevronRight aria-hidden size={24} strokeWidth={2} />
              </FlowEntryLink>
            }
          >
            {industry.name}
          </SectionTitle>
          <div>
            {articles.length === 0 ? (
              <p className="py-6 t-body-sm text-ink-2">아직 기사가 없어요.</p>
            ) : (
              <ul className="flex flex-col gap-4">
                {articles.map((a) => (
                  <li key={a.id}>
                    <Link
                      href={`/articles/${a.id}?from=${encodeURIComponent(here)}`}
                      className="block rounded-md active:opacity-70"
                    >
                      <NewsSummaryCard
                        tone="white"
                        meta={`${a.publisher} · ${shortDate(a.publishedAt)}`}
                        title={a.title}
                        description={a.fact ?? undefined}
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            {/* Figma 01: 목록 끝 오른쪽, 마지막 카드 모서리에 걸친 돋보기 든 두더지 (Figma 에서 좌우 뒤집힘: 돋보기가 왼쪽) */}
            <div className="relative z-[1] -mt-8 flex justify-end">
              <Mole pose="magnifier" height={94} className="-scale-x-100" />
            </div>
            {total > n && (
              <Link href={listHref(n + PAGE)} scroll={false} className={`${grayButtonClass} mt-6`}>
                기사 더보기 ({(total - n).toLocaleString()}건 남음) <span aria-hidden>+</span>
              </Link>
            )}
          </div>
        </section>
      </main>
    </>
  );
}
