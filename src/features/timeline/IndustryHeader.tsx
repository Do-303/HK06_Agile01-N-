"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronDown, House } from "lucide-react";
import { BottomSheet } from "@/components/ui/BottomSheet";
import { cn } from "@/lib/utils";
import type { Industry } from "@/types/domain";

/**
 * 하단 탭 '산업 흐름' 화면의 상단 바.
 * 왼쪽은 산업 선택 토글(지금 MVP 는 반도체만 흐름이 있어 나머지는 '준비 중'), 오른쪽은 홈 바로가기.
 */
export function IndustryHeader({ industries, current }: { industries: Industry[]; current: Industry }) {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  return (
    <header className="sticky top-0 z-20 flex h-14 items-center justify-between bg-paper/95 px-2 backdrop-blur">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex h-12 items-center gap-1 rounded-md px-3 t-heading-xs active:bg-neutral-200"
        aria-haspopup="dialog"
      >
        {current.name}
        <ChevronDown aria-hidden size={20} />
        <span className="sr-only">산업 바꾸기</span>
      </button>
      <Link href="/home" className="flex size-12 items-center justify-center rounded-md active:bg-neutral-200" aria-label="홈">
        <House aria-hidden size={20} />
      </Link>

      <BottomSheet open={open} onClose={() => setOpen(false)} title="산업 선택">
        <ul className="flex flex-col">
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
                    if (!active) router.push(`/timeline?industry=${encodeURIComponent(i.id)}`);
                  }}
                  className={cn(
                    "flex h-12 w-full items-center justify-between rounded-md px-3 t-label-lg active:bg-neutral-200 disabled:text-ink-3",
                    active && "bg-neutral-200",
                  )}
                >
                  <span>
                    {active && <span aria-hidden>✓ </span>}
                    {i.name}
                  </span>
                  {!i.hasFlow && <span className="t-label-sm text-ink-3">준비 중</span>}
                </button>
              </li>
            );
          })}
        </ul>
      </BottomSheet>
    </header>
  );
}
