"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { Button, Chip } from "@/components/ui";
import { cn } from "@/lib/utils";
import { PERIOD_END, PERIOD_START } from "@/lib/flow";

export const PICKER_YEARS = Array.from(
  { length: Number(PERIOD_END.slice(0, 4)) - Number(PERIOD_START.slice(0, 4)) + 1 },
  (_, i) => String(Number(PERIOD_START.slice(0, 4)) + i),
);
const MONTHS = Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, "0"));

export interface MonthSelection {
  /** YYYY. null 이면 기간을 고르지 않음 */
  year: string | null;
  /** 고른 달(MM). 비어 있으면 그 해 전체 */
  months: string[];
}

/** 선택을 YYYY-MM 목록으로. 기간을 안 골랐으면 null */
export function selectionToMonths(sel: MonthSelection): string[] | null {
  if (!sel.year) return null;
  const ms = sel.months.length ? sel.months : MONTHS;
  return ms.map((m) => `${sel.year}-${m}`).filter((ym) => ym >= PERIOD_START && ym <= PERIOD_END);
}

export function selectionLabel(sel: MonthSelection): string {
  if (!sel.year) return "";
  if (sel.months.length === 0) return `${sel.year}년 전체`;
  return `${sel.year}년 · ${[...sel.months].sort().map((m) => `${Number(m)}월`).join(", ")}`;
}

/**
 * 기간 선택 드롭다운: 연도 1개 + 월 여러 개 (디자인 시스템: 칩 46px·차콜 선택·✓, 기능성 패널 radius 12).
 * 누르면 아래로 패널이 열리고, '적용'을 눌러야 바뀐 선택이 반영된다.
 */
export function MonthPicker({
  value,
  onApply,
  placeholder = "기간 선택 (연도·월)",
  invalid = false,
}: {
  value: MonthSelection;
  onApply: (next: MonthSelection) => void;
  placeholder?: string;
  /** 필수인데 비어 있을 때 강조 */
  invalid?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<MonthSelection>(value);
  const rootRef = useRef<HTMLDivElement>(null);
  const panelId = useId();

  // 바깥을 누르거나 Esc 를 누르면 닫는다 (적용하지 않은 선택은 버림)
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const label = selectionLabel(value);

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => {
          setDraft(value);
          setOpen((o) => !o);
        }}
        className={cn(
          "flex h-[52px] w-full items-center justify-between gap-2 rounded-md border bg-surface px-4 shadow-default",
          invalid ? "border-action" : "border-line",
        )}
      >
        <span className={cn("truncate t-label-md", label ? "text-ink" : "text-ink-3")}>{label || placeholder}</span>
        <ChevronDown aria-hidden size={20} className={cn("shrink-0 text-ink-2 transition-transform", open && "rotate-180")} />
      </button>

      {open && (
        <div
          id={panelId}
          role="dialog"
          aria-label="기간 선택"
          className="absolute inset-x-0 top-full z-30 mt-2 rounded-lg bg-surface p-4 shadow-[0_8px_24px_rgba(41,45,50,0.12)]"
        >
          <div className="mb-3 flex items-center justify-between">
            <h2 className="t-heading-section">보고 싶은 기간을 선택하세요</h2>
            <button
              type="button"
              onClick={() => setDraft({ year: null, months: [] })}
              className="touch-48 t-label-sm text-ink-2"
            >
              초기화
            </button>
          </div>

          <p className="mb-2 t-label-md text-ink-2">연도</p>
          <div className="mb-4 grid grid-cols-2 gap-2" role="group" aria-label="연도">
            {PICKER_YEARS.map((y) => (
              <Chip
                key={y}
                selected={draft.year === y}
                onClick={() => setDraft((d) => (d.year === y ? d : { year: y, months: d.months }))}
                className="h-11 px-0"
              >
                {y}년
              </Chip>
            ))}
          </div>

          <p className="mb-2 t-label-md text-ink-2">
            월 <span className="t-caption text-ink-3">여러 개 고를 수 있어요. 고르지 않으면 그 해 전체예요.</span>
          </p>
          <div className="grid grid-cols-4 gap-2" role="group" aria-label="월">
            {MONTHS.map((m) => (
              <Chip
                key={m}
                selected={draft.months.includes(m)}
                disabled={!draft.year}
                onClick={() =>
                  setDraft((d) => ({
                    year: d.year,
                    months: d.months.includes(m) ? d.months.filter((x) => x !== m) : [...d.months, m].sort(),
                  }))
                }
                className="h-11 px-0 disabled:opacity-40"
              >
                {Number(m)}월
              </Chip>
            ))}
          </div>
          {!draft.year && <p className="mt-2 t-caption text-ink-3">연도를 먼저 골라 주세요.</p>}

          <div className="mt-4 grid grid-cols-2 gap-2">
            <Button variant="secondary" size="md" onClick={() => setOpen(false)}>
              취소
            </Button>
            <Button
              size="md"
              onClick={() => {
                onApply(draft);
                setOpen(false);
              }}
            >
              적용
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
