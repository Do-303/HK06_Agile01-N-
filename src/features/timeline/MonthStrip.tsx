"use client";

import { useRef, type KeyboardEvent, type PointerEvent } from "react";
import { cn } from "@/lib/utils";
import { monthWindow } from "@/lib/home";

const SWIPE = 40;

/**
 * 월 선택 (와이어프레임 v2 03·13~16): 휘어진 흰 종이 띠(328×70)에 다섯 칸.
 * 가운데가 고른 달(22px 굵은 남색, 띠에 끼운 74×64 파란 반투명 종이), 나머지 달은 14px 회색.
 * 좌우로 밀거나 달을 눌러 고른다. 가장 최근 달을 골랐으면 오른쪽 빈칸에 '← 이전 달' 안내를 둔다.
 */
export function MonthStrip({
  months,
  selected,
  onSelect,
  variant = "home",
}: {
  months: string[];
  selected: string;
  onSelect: (month: string) => void;
  /** home = 03·13~16 ('← 이전 달' 안내) / keyword = 07 (안내 없음) */
  variant?: "home" | "keyword";
}) {
  const slots = monthWindow(months, selected);
  const index = months.indexOf(selected);
  const start = useRef<number | null>(null);
  // 민 직후 손을 뗀 칸의 click 이 고른 달을 덮어쓰지 않게 한다
  const swiped = useRef(false);

  const go = (d: number) => {
    const next = months[index + d];
    if (next) onSelect(next);
  };

  function onKeyDown(e: KeyboardEvent) {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      go(1);
    }
  }

  function onPointerDown(e: PointerEvent) {
    start.current = e.clientX;
    swiped.current = false;
  }
  function onPointerUp(e: PointerEvent) {
    if (start.current === null) return;
    const dx = e.clientX - start.current;
    start.current = null;
    // 왼쪽으로 밀면 다음 달, 오른쪽으로 밀면 이전 달
    if (Math.abs(dx) >= SWIPE) swiped.current = true;
    if (dx <= -SWIPE) go(1);
    else if (dx >= SWIPE) go(-1);
  }

  const latest = index === months.length - 1 && variant === "home";

  return (
    <div
      role="group"
      aria-label={`월 선택, ${label(selected)} 선택됨. 좌우 화살표로 바꿀 수 있어요`}
      tabIndex={0}
      onKeyDown={onKeyDown}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerCancel={() => (start.current = null)}
      className="relative -mx-1 grid h-[70px] touch-pan-y grid-cols-5 px-1 pb-1.5 select-none"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/wf/month-ribbon.svg" alt="" aria-hidden draggable={false} className="pointer-events-none absolute inset-0 block size-full max-w-none" />
      {slots.map((m, i) => {
        const d = i - 2;
        if (!m) {
          // 가장 최근 달이면 오른쪽 첫 빈칸에 '← 이전 달' 안내 (와이어프레임 03)
          if (latest && d === 1)
            return (
              <span key={i} aria-hidden className="relative col-span-2 flex items-center justify-center t-tiny text-ink-2">
                ← 이전 달
              </span>
            );
          if (latest && d === 2) return null;
          return <span key={i} aria-hidden />;
        }
        const on = d === 0;
        return (
          <button
            key={m}
            type="button"
            tabIndex={-1}
            aria-pressed={on}
            aria-label={label(m)}
            onClick={() => {
              if (swiped.current) {
                swiped.current = false;
                return;
              }
              onSelect(m);
            }}
            className={cn(
              "relative flex items-center justify-center tracking-[-0.02em]",
              on
                ? "z-10 w-[74px] justify-self-center text-[22px] leading-[32px] font-bold text-link-strong"
                : "text-[14px] leading-[20px] text-ink-2",
            )}
          >
            {on && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src="/wf/month-tab.svg" alt="" aria-hidden draggable={false} width={74} height={64} className="pointer-events-none absolute inset-0 block max-w-none" />
            )}
            <span className="relative">{Number(m.slice(5, 7))}월</span>
          </button>
        );
      })}
    </div>
  );
}

function label(m: string) {
  return `${m.slice(0, 4)}년 ${Number(m.slice(5, 7))}월`;
}
