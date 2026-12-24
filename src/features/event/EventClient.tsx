"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { SectionTitle } from "@/components/ui";
import { X } from "lucide-react";

/**
 * 사건 상세 탭 2개 (Figma 10 2063:7389 · 11 2063:8081, TAB 825:7113): 타임라인 / n월 기사만 보기.
 * TAB_Item: heading/section 16 굵게 + 8px + 48×4 밑줄, 탭 사이 30px. 선택됨은 코발트, 아니면 text/tertiary.
 * 탭 줄과 내용 사이 32px. 방향키·Home·End 로 이동.
 */
export function EventTabs({
  initial,
  monthText,
  flow,
  month,
}: {
  initial: "flow" | "month";
  monthText: string;
  flow: ReactNode;
  month: ReactNode;
}) {
  const [tab, setTab] = useState(initial);
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const tabs = [
    { id: "flow" as const, label: "타임라인" },
    { id: "month" as const, label: `${monthText} 기사만 보기` },
  ];
  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const i = tabs.findIndex((t) => t.id === tab);
    let next = -1;
    if (e.key === "ArrowRight") next = (i + 1) % tabs.length;
    else if (e.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = tabs.length - 1;
    if (next < 0) return;
    e.preventDefault();
    select(tabs[next].id);
    refs.current[tabs[next].id]?.focus();
  }
  function select(id: "flow" | "month") {
    setTab(id);
    // 고른 탭을 주소에 남긴다: 기사를 보고 돌아오면 같은 탭
    const url = new URL(window.location.href);
    if (id === "month") url.searchParams.set("tab", "month");
    else url.searchParams.delete("tab");
    window.history.replaceState(null, "", url);
  }
  return (
    <>
      <div
        role="tablist"
        onKeyDown={onKeyDown}
        aria-label="사건 보기 방식"
        className="sticky top-[112px] z-10 flex justify-center gap-[30px] bg-paper px-8"
      >
        {tabs.map((t) => {
          const on = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`tab-${t.id}`}
              ref={(el) => {
                refs.current[t.id] = el;
              }}
              aria-selected={on}
              tabIndex={on ? 0 : -1}
              aria-controls={`panel-${t.id}`}
              onClick={() => select(t.id)}
              className={cn(
                // TAB_Item (825:6787): 레이블 + 8px + 48×4 밑줄. 선택됨은 코발트, 선택 안됨은 text/tertiary
                "flex flex-col items-center gap-2 t-heading-section whitespace-nowrap focus-visible:-outline-offset-4!",
                on ? "text-link" : "text-ink-3",
              )}
            >
              {t.label}
              <span aria-hidden className={cn("h-1 w-12", on ? "bg-link" : "bg-ink-3")} />
            </button>
          );
        })}
      </div>
      <div role="tabpanel" id="panel-flow" aria-labelledby="tab-flow" hidden={tab !== "flow"} className="mt-8">
        {flow}
      </div>
      <div role="tabpanel" id="panel-month" aria-labelledby="tab-month" hidden={tab !== "month"} className="mt-8">
        {month}
      </div>
    </>
  );
}

// ───────────── 09 AI 요약 (가운데 팝업) ─────────────

const OPEN_EVENT = "trandig:open-summary";

/**
 * AI 요약 팝업 (Figma AI_Summary_cardnews 1839:31600 · 'AI 요약 · 본문형' 2063:10749 / '근거형' 2063:10824).
 * 흐름(사건 상세)에 들어올 때마다 누르지 않아도 먼저 열린다 (오너 요청 2026-12-24). 차콜 80% 막 위 가운데 흰 카드(모서리 8).
 * 카드 위아래는 찢어진 종이 테, 왼쪽 위 X(닫기), 오른쪽 위 북마크(사건 스크랩), 오른쪽 아래 쪽 표시.
 * 1쪽 본문형 요약, 2쪽 근거 기사. 옆으로 밀거나 쪽 표시를 눌러 넘긴다. X·바깥·Esc 로 닫는다.
 * 오른쪽 아래 떠 있는 AI 요약 버튼(ReopenSummaryButton)으로 다시 연다.
 */
export function SummarySheet({
  eventId,
  scrap,
  evidence,
  children,
}: {
  eventId: string;
  /** 오른쪽 위 북마크 (사건 스크랩 버튼) */
  scrap?: ReactNode;
  /** 2쪽: 근거 기사 목록 */
  evidence: ReactNode;
  /** 1쪽: 요약 */
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(0);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- 모달(dialog.showModal)은 하이드레이션 뒤에만 열 수 있다
    setOpen(true);
    const show = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, show);
    return () => window.removeEventListener(OPEN_EVENT, show);
  }, [eventId]);

  // 화면을 떠날 때(링크로 이동 등) 열린 채 사라지면 보이지 않는 모달이 남아 화면을 막는다. 떠나기 전에 닫는다
  // 정리 때 닫은 것은 사용자가 닫은 게 아니다 (개발 모드 이중 실행·화면 숨김에서 close 이벤트가 늦게 온다)
  const skipClose = useRef(false);
  useEffect(() => {
    const d = ref.current;
    return () => {
      if (d?.open) {
        skipClose.current = true;
        d.close();
      }
    };
  }, []);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      // 다시 열면 늘 1쪽부터
      track.current?.scrollTo({ left: 0 });
    }
    if (!open && d.open) d.close();
  }, [open]);

  function goTo(i: number) {
    const t = track.current;
    if (!t) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    t.scrollTo({ left: i * t.clientWidth, behavior: reduce ? "auto" : "smooth" });
  }

  return (
    <dialog
      ref={ref}
      onClose={() => {
        if (skipClose.current) {
          skipClose.current = false;
          return;
        }
        setOpen(false);
        setPage(0);
      }}
      onClick={(e) => {
        if (e.target === ref.current) setOpen(false);
      }}
      aria-labelledby="summary-title"
      className="popup-pop m-auto w-[calc(100%-40px)] max-w-[353px] overflow-visible bg-transparent p-0 text-ink backdrop:bg-ink/80"
    >
      <h2 id="summary-title" className="sr-only">
        사건 AI 요약
      </h2>
      <div className="relative flex flex-col items-center overflow-hidden rounded-md bg-card shadow-default">
        <div aria-hidden className="torn-card-top shrink-0" />
        <div
          ref={track}
          tabIndex={-1}
          onScroll={(e) => {
            const t = e.currentTarget;
            setPage(Math.round(t.scrollLeft / Math.max(1, t.clientWidth)));
          }}
          className="flex w-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain focus-visible:outline-none! [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <section
            aria-label="요약 1/2"
            className="max-h-[calc(100dvh-280px)] w-full shrink-0 snap-start overflow-y-auto px-4 pt-10 pb-10"
          >
            {children}
          </section>
          <section
            aria-label="근거 기사 2/2"
            className="flex max-h-[calc(100dvh-280px)] w-full shrink-0 snap-start flex-col overflow-y-auto px-4 pt-10 pb-10"
          >
            {evidence}
          </section>
        </div>
        <div aria-hidden className="torn-card-bottom shrink-0" />
        {/* Figma: 왼쪽 위 X 24px (닫기), 오른쪽 위 북마크 */}
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="AI 요약 닫기"
          className="touch-48 absolute top-3.5 left-4 flex size-8 items-center justify-center rounded-md text-ink active:bg-surface"
        >
          <X aria-hidden size={24} strokeWidth={2} />
        </button>
        {scrap && <div className="absolute top-3.5 right-4">{scrap}</div>}
        {/* 쪽 표시: 고른 쪽은 24×4, 나머지는 4×4 */}
        <div className="absolute right-7 bottom-5 flex items-center gap-2">
          {[0, 1].map((i) => (
            <button
              key={i}
              type="button"
              aria-label={i === 0 ? "요약 보기" : "근거 기사 보기"}
              aria-current={page === i ? "true" : undefined}
              onClick={() => goTo(i)}
              className="touch-48 flex h-4 items-center"
            >
              <span aria-hidden className={cn("block h-1 rounded-full bg-ink transition-[width] duration-200", page === i ? "w-6" : "w-1")} />
            </button>
          ))}
        </div>
      </div>
    </dialog>
  );
}

/**
 * AI 요약 다시 보기 — 편지·소포를 든 우체부 두더지 버튼 (오너 요청 2026-12-24, 그림 public/figma/mole-mail.webp).
 * 하단 탭 바(찢긴 종이 가장자리 포함) 위에 온전히 보이게 그 위(z-30, 바닥에서 124px)에 둔다. 크기 68×64.
 * - 들어오면 잠깐 뒤 나타나고, 가만히 있으면 3초마다 통통 뛰어 누르라고 알린다.
 * - 글 읽기를 가리지 않게: 스크롤하는 동안은 살짝 내려가며 사라지고(누를 수 없음), 멈추고 0.7초 뒤 다시 나타난다.
 * - 움직임 줄이기 설정이면 뛰지 않고 늘 보인다.
 */
export function ReopenSummaryButton({ label }: { label: string }) {
  const [up, setUp] = useState(false);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timer = window.setTimeout(() => setUp(true), reduce ? 0 : 500);
    function onScroll() {
      if (reduce) return;
      setUp(false);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setUp(true), 700);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
      aria-haspopup="dialog"
      aria-label={label}
      title={label}
      className={cn(
        "mole-fab fixed right-[max(12px,calc(50%-184.5px))] bottom-[calc(124px+env(safe-area-inset-bottom))] z-30 block h-[64px] w-[68px] transition-[opacity,translate] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none",
        up ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- 68×64 고정 크기 꾸밈 그림 */}
      <img src="/figma/mole-mail.webp" alt="" width={68} height={64} className={cn("block h-full w-full drop-shadow-[0_4px_6px_#292d3226]", up && "mole-fab-hop")} />
    </button>
  );
}

// ───────────── 10 사건 타임라인 ─────────────

export interface TimelineStepView {
  label: string;
  date: string;
  /** 큰 줄(기사 제목). 없으면 text 만 큰 줄로 */
  headline: string | null;
  text: string;
  articleCount: number;
  /** 이 단계의 근거 기사만 보는 12 관련 기사 주소 */
  href: string;
  /** '현재' 단계: 단계 이름과 날짜에 노란 형광펜 */
  current?: boolean;
}

/**
 * 타임라인 (Figma 10 'SLOT_Section' + NEWS_TimelinePanel 446:784):
 * 소제목(GUIDE_Action '타임라인' + 오른쪽 북마크) 16px 아래 흰 패널(안쪽 16, 줄 간격 16).
 * 단계마다 왼쪽 18px 칸(왼쪽 6 띄우고 12px 차콜 네모 표식 + 4px + 2px 세로선)과 16px 띄운 종이색 패널(안쪽 12):
 * '단계 날짜'(12) · 오른쪽 코발트 '뉴스 n', 4px 아래 label/medium 제목과 보조색 설명.
 */
export function EventTimeline({ steps, aside }: { steps: TimelineStepView[]; aside?: ReactNode }) {
  return (
    <section aria-labelledby="timeline-title" className="flex flex-col gap-4">
      <SectionTitle id="timeline-title" aside={aside}>
        타임라인
      </SectionTitle>
      {steps.length === 0 ? (
        <p className="rounded-md bg-card p-4 t-body-sm text-ink-2 shadow-default">아직 확인된 후속 기사가 없어요.</p>
      ) : (
        <ol className="flex flex-col gap-4 rounded-md bg-card p-4 shadow-default">
          {steps.map((s, i) => (
            <li key={i} className="flex gap-4">
              <span aria-hidden className="flex w-[18px] shrink-0 flex-col items-center gap-1 self-stretch pl-1.5">
                <span className="aspect-square w-full shrink-0 rounded-sm bg-inverse" />
                <span className="w-[2px] flex-1 rounded-full bg-inverse" />
              </span>
              <div className="flex min-w-0 flex-1 flex-col gap-1 rounded-md bg-paper p-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="flex items-center gap-2 text-ink">
                    {/* '현재' 단계는 단계 이름과 날짜를 노란 형광펜으로 (v1.15 highlight, 오너 요청 2026-12-24) */}
                    <span className={cn("t-label-sm", s.current && "bg-[linear-gradient(transparent_45%,var(--color-highlight)_45%)] px-0.5")}>{s.label}</span>
                    <span className="sr-only">, </span>
                    <span className={cn("t-meta", s.current && "bg-[linear-gradient(transparent_45%,var(--color-highlight)_45%)] px-0.5")}>{s.date}</span>
                  </p>
                  <Link href={s.href} className="touch-48 shrink-0 t-label-sm text-link active:text-link-pressed">
                    뉴스 {s.articleCount}
                    <span className="sr-only">건, 관련 기사 보기</span>
                  </Link>
                </div>
                <p className="t-label-md text-ink">{s.headline ?? s.text}</p>
                {s.headline && <p className="t-label-md text-ink-2">{s.text}</p>}
              </div>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
