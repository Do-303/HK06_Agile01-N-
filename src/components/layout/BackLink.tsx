"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { canGoBackInApp } from "./navHistory";
import { readFlowPosition } from "@/store/flowPosition";

/**
 * 뒤로 가기.
 * - 앱 안에서 들어왔으면 브라우저 뒤로 가기로 돌아가, 흐름 화면의 기간·스크롤·선택이 그대로 남게 한다.
 * - 주소로 바로 들어왔으면 fallback 으로 간다. toFlow 면 마지막으로 본 흐름 화면(기간 포함)을 우선한다.
 */
export function BackLink({ fallback, label, toFlow = false }: { fallback: string; label: string; toFlow?: boolean }) {
  const router = useRouter();
  return (
    <Link
      href={fallback}
      onClick={(e) => {
        if (canGoBackInApp()) {
          e.preventDefault();
          router.back();
          return;
        }
        if (toFlow) {
          const saved = readFlowPosition().path;
          if (saved.startsWith("/timeline")) {
            e.preventDefault();
            router.push(saved);
          }
        }
      }}
      className="flex h-12 items-center gap-0.5 rounded-md pr-3 pl-1 t-label-lg active:bg-neutral-200"
    >
      <ChevronLeft aria-hidden size={24} />
      {label}
    </Link>
  );
}
