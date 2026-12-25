"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { SectionTitle, Tag } from "@/components/ui";
import { Check, X } from "lucide-react";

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
        className="flex justify-center gap-8 px-8"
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
/** 요약 카드가 두더지에게 빨려 들어가기 시작할 때 (두더지가 꿀꺽 움찔한다) */
const SUCK_EVENT = "trandig:summary-suck";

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
  const card = useRef<HTMLDivElement>(null);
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

  // 닫을 때 카드 한 장이 오른쪽 아래 우체부 두더지(.mole-fab)의 편지 봉투로 빨려 들어간다 (오너 요청 2026-12-24).
  // 카드를 쪼개지 않고 통째로: 두더지가 든 편지 봉투를 중심으로 줄어들고(그 점이 화면 안이라 화면 밖으로 나가지 않음),
  // 윤곽(clip-path)은 두더지 쪽으로 깔때기처럼 오므라들며, 원근으로 구멍 안쪽으로 기울어 들어간다.
  // 움직임 줄이기거나 두더지가 없으면 바로 닫는다.
  const closing = useRef(false);
  function requestClose() {
    const d = ref.current;
    const el = card.current;
    if (!d || !d.open || !el || closing.current) return;
    const fab = document.querySelector<HTMLElement>(".mole-fab");
    if (!fab || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOpen(false);
      return;
    }
    closing.current = true;
    const c = el.getBoundingClientRect();
    const f = fab.getBoundingClientRect();
    // 두더지가 들고 있는 편지 봉투(그림 왼쪽 22%·위 32%)를 흡입 중심으로, 카드 기준 좌표로
    const ox = f.left + f.width * 0.22 - c.left;
    const oy = f.top + f.height * 0.32 - c.top;
    el.style.transformOrigin = `${ox}px ${oy}px`;
    const DURATION = 620;
    const suck = el.animate(
      [
        {
          transform: "perspective(700px) rotateX(0deg) rotateY(0deg) scale(1, 1)",
          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          opacity: 1,
        },
        // 버티기: 살짝 부풀었다가
        {
          transform: "perspective(700px) rotateX(0deg) rotateY(0deg) scale(1.02, 1.02)",
          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          opacity: 1,
          offset: 0.12,
        },
        // 끌려감: 두더지 쪽(아래·오른쪽) 모서리부터 오므라든다
        {
          transform: "perspective(700px) rotateX(14deg) rotateY(-10deg) scale(0.78, 0.86)",
          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 34% 100%)",
          opacity: 1,
          offset: 0.45,
        },
        {
          transform: "perspective(700px) rotateX(26deg) rotateY(-18deg) scale(0.36, 0.5)",
          clipPath: "polygon(22% 0%, 100% 0%, 100% 100%, 74% 100%)",
          opacity: 1,
          offset: 0.78,
        },
        // 삼킴
        {
          transform: "perspective(700px) rotateX(34deg) rotateY(-24deg) scale(0.02, 0.06)",
          clipPath: "polygon(70% 0%, 100% 0%, 100% 100%, 96% 100%)",
          opacity: 0,
        },
      ],
      { duration: DURATION, easing: "cubic-bezier(0.5, 0, 0.8, 0.35)", fill: "forwards" },
    );
    try {
      d.animate([{ opacity: 1 }, { opacity: 1, offset: 0.3 }, { opacity: 0 }], {
        duration: DURATION,
        easing: "ease-in",
        pseudoElement: "::backdrop",
        fill: "forwards",
      });
    } catch {
      // ::backdrop 애니메이션을 못 하는 브라우저는 막이 그냥 사라진다
    }
    window.dispatchEvent(new Event(SUCK_EVENT));
    suck.finished
      .catch(() => undefined)
      .then(() => {
        closing.current = false;
        d.close(); // onClose 가 open 을 false 로 바꾼다
        d.getAnimations({ subtree: true }).forEach((a) => a.cancel()); // 다시 열 때 원래 모양으로 (막 포함)
        el.style.transformOrigin = "";
      });
  }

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
      onCancel={(e) => {
        // Esc: 바로 닫지 않고 빨려 들어가는 효과 뒤에 닫는다
        e.preventDefault();
        requestClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) requestClose();
      }}
      aria-labelledby="summary-title"
      className="popup-pop m-auto w-[calc(100%-40px)] max-w-[353px] overflow-visible bg-transparent p-0 text-ink backdrop:bg-ink/80"
    >
      <h2 id="summary-title" className="sr-only">
        사건 AI 요약
      </h2>
      <div ref={card} className="relative flex flex-col items-center overflow-hidden rounded-md bg-card shadow-default">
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
        {/* 왼쪽 위 북마크, 오른쪽 위 X 24px (닫기) — 오너 요청(2026-12-25)으로 Figma 와 좌우를 바꿈 */}
        {scrap && <div className="absolute top-4 left-4">{scrap}</div>}
        <button
          type="button"
          onClick={requestClose}
          aria-label="AI 요약 닫기"
          className="touch-48 absolute top-4 right-4 flex size-8 items-center justify-center rounded-md text-ink active:bg-surface"
        >
          <X aria-hidden size={24} strokeWidth={2} />
        </button>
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
 * 하단 탭 바(찢긴 종이 가장자리 포함) 위에 온전히 보이게 그 위(z-30, 바닥에서 124px)에 늘 떠 있다. 크기 68×64.
 * 움직임만 준다: 3초마다 통통 뛰어 누르라고 알린다 (움직임 줄이기 설정이면 멈춤).
 * 요약 팝업을 닫으면 카드가 이 두더지에게 빨려 들어가고, 두더지가 꿀꺽 움찔한다.
 */
export function ReopenSummaryButton({ label }: { label: string }) {
  const ref = useRef<HTMLButtonElement>(null);
  // 요약 카드를 삼키는 순간 꿀꺽: 카드가 거의 다 들어간 0.56초 뒤 몸을 움찔
  useEffect(() => {
    function gulp() {
      ref.current?.animate(
        [
          { transform: "scale(1, 1)" },
          { transform: "scale(1.18, 0.86)", offset: 0.35 },
          { transform: "scale(0.94, 1.08)", offset: 0.7 },
          { transform: "scale(1, 1)" },
        ],
        { duration: 440, delay: 560, easing: "ease-out" },
      );
    }
    window.addEventListener(SUCK_EVENT, gulp);
    return () => window.removeEventListener(SUCK_EVENT, gulp);
  }, []);
  return (
    <button
      ref={ref}
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
      aria-haspopup="dialog"
      aria-label={label}
      title={label}
      className="mole-fab fixed origin-bottom right-[max(12px,calc(50%-184.5px))] bottom-[calc(80px+env(safe-area-inset-bottom))] z-30 block h-[64px] w-[68px]"
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- 68×64 고정 크기 꾸밈 그림 */}
      <img src="/figma/mole-mail.webp" alt="" width={68} height={64} className="mole-fab-hop block h-full w-full drop-shadow-[0_4px_6px_#292d3226]" />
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
              <span aria-hidden className="flex w-[18px] shrink-0 flex-col items-center gap-1 self-stretch pl-1">
                {/* Figma 10 TIMELINE_Line: '현재' 단계는 차콜 네모 대신 노란 체크 */}
                {s.current ? (
                  <Check size={20} strokeWidth={3.5} className="-mx-1 -mt-1 shrink-0 text-highlight [filter:drop-shadow(0_1px_0_#292d32)_drop-shadow(0_-1px_0_#292d32)]" />
                ) : (
                  <span className="aspect-square w-full shrink-0 rounded-sm bg-inverse" />
                )}
                <span className="w-[2px] flex-1 rounded-full bg-inverse" />
              </span>
              <div className="flex min-w-0 flex-1 flex-col gap-1 rounded-md bg-paper p-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="flex items-center gap-2 text-ink">
                    {/* Figma 10 TAG: 단계 이름은 흰 태그, '현재' 단계만 노란 태그(Highlight). 날짜는 그대로 (오너 요청 2026-12-25) */}
                    <Tag tone={s.current ? "highlight" : "default"}>{s.label}</Tag>
                    <span className="sr-only">, </span>
                    <span className="t-meta">{s.date}</span>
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
