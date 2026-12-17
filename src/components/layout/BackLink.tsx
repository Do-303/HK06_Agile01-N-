"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";

/**
 * 뒤로 가기. 앱 안에서 들어왔으면 브라우저 뒤로 가기로 돌아가
 * 흐름 화면의 위치·선택 상태가 그대로 남게 한다. 주소로 바로 들어왔으면 fallback 으로 간다.
 */
export function BackLink({ fallback, label }: { fallback: string; label: string }) {
  const router = useRouter();
  return (
    <Link
      href={fallback}
      onClick={(e) => {
        const cameFromApp = typeof document !== "undefined" && document.referrer.startsWith(window.location.origin);
        if (cameFromApp && window.history.length > 1) {
          e.preventDefault();
          router.back();
        }
      }}
      className="flex h-12 items-center gap-0.5 rounded-md pr-3 pl-1 t-label-lg active:bg-neutral-200"
    >
      <ChevronLeft aria-hidden size={24} />
      {label}
    </Link>
  );
}
