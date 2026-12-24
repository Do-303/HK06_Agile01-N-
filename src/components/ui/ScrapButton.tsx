"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Bookmark } from "lucide-react";
import { cn } from "@/lib/utils";
import { useSession } from "@/store/session";
import {
  readLibrary,
  removeScrap,
  toggleScrap,
  useLibrary,
  SCRAP_KIND_TEXT,
  type ScrapContent,
} from "@/store/library";
import { openScrapLogin } from "./FlowLogin";

/**
 * 스크랩 버튼. 누르면 바로 저장한다(이동준 MVP '스크랩은 기사에서 즉시 저장하고 보관함에서 확인').
 * - 로그인하지 않았으면 18-A 로그인 안내. 로그인하면 이 화면에 머문 채 바로 저장한다.
 * - 저장하면 화면 위에 토스트로 무엇을 저장했는지 보여 주고 '취소'(저장 되돌리기)·'폴더'(21-A 선택 정리)를 준다
 *   (오너 요청 2026-12-24: 21 폴더 선택 시트 대신 상단 토스트).
 * 모양은 루시드 북마크 아이콘(저장하면 코발트로 채움). label('스크랩'·'저장')은 스크린 리더 이름과 툴팁에 쓴다.
 */
export function ScrapButton({
  content,
  className,
  label,
}: {
  content: ScrapContent;
  className?: string;
  label?: string;
}) {
  const session = useSession();
  const library = useLibrary();
  const [message, setMessage] = useState("");
  /** 방금 저장한 항목: 화면 위 토스트로 무엇을 저장했는지 보여 주고 취소할 수 있게 한다 */
  const [toast, setToast] = useState<{ id: string; title: string } | null>(null);
  const saved = library?.scraps.some((s) => s.key === content.key) ?? false;
  const kindText = SCRAP_KIND_TEXT[content.kind];

  function save() {
    // 이미 담겨 있으면 다시 누를 때 뺀다
    const added = toggleScrap(content);
    setMessage(added ? `${kindText}을(를) 보관함에 담았어요` : `${kindText}을(를) 보관함에서 뺐어요`);
    const id = added ? (readLibrary().scraps.find((s) => s.key === content.key)?.id ?? null) : null;
    setToast(id ? { id, title: content.title } : null);
  }

  function onClick() {
    if (session?.mode !== "member") {
      openScrapLogin(() => {
        // 로그인한 뒤 같은 대상이 이미 보관함에 있으면 그대로 둔다
        if (!readLibrary().scraps.some((s) => s.key === content.key)) save();
      });
      return;
    }
    save();
  }

  // v1.15 아이콘: 루시드 북마크 24px. 저장하면 코발트로 채운 북마크. label 은 스크린 리더 이름에 쓴다
  const name = saved ? `${kindText} 스크랩 취소` : `${kindText} ${label ?? "스크랩"}`;

  return (
    <>
      <button
        type="button"
        onClick={onClick}
        aria-pressed={saved}
        aria-label={name}
        title={saved ? "저장됨" : (label ?? "스크랩")}
        className={cn(
          "touch-48 flex size-8 shrink-0 items-center justify-center rounded-md active:bg-surface",
          saved ? "text-link" : "text-ink",
          className,
        )}
      >
        {saved ? (
          <Bookmark aria-hidden size={24} strokeWidth={2} fill="currentColor" />
        ) : (
          <Bookmark aria-hidden size={24} strokeWidth={2} />
        )}
      </button>
      {message && (
        <span role="status" className="sr-only">
          {message}
        </span>
      )}
      {toast && (
        <SavedToast
          key={toast.id}
          title={toast.title}
          savedId={toast.id}
          onClose={() => setToast(null)}
          onUndo={() => {
            removeScrap(toast.id);
            setToast(null);
            setMessage(`${kindText} 저장을 취소했어요`);
          }}
        />
      )}
    </>
  );
}

const TOAST_MS = 5000;

/**
 * 저장 완료 토스트: 앱 폭(393) 위쪽에 차콜 막대(모서리 8, 그림자). 코발트 북마크 + '‘제목’ 보관함에 저장했어요'
 * 오른쪽 '취소'(노랑, 저장 되돌리기) · '폴더'(21-A 선택 정리로). 5초 뒤 사라지고, 키보드 포커스가 토스트 안에 있는 동안은 기다린다.
 * (마우스 올림으로는 기다리지 않는다: 헤더 북마크를 누른 커서가 바로 토스트 밑에 있어 사라지지 않게 되기 때문)
 */
function SavedToast({
  title,
  savedId,
  onClose,
  onUndo,
}: {
  title: string;
  savedId: string;
  onClose: () => void;
  onUndo: () => void;
}) {
  const [hold, setHold] = useState(false);
  const close = useRef(onClose);
  useEffect(() => {
    close.current = onClose;
  });
  useEffect(() => {
    if (hold) return;
    const t = window.setTimeout(() => close.current(), TOAST_MS);
    return () => window.clearTimeout(t);
  }, [hold]);

  return (
    <div
      role="status"
      aria-live="polite"
      onFocus={() => setHold(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setHold(false);
      }}
      className="toast-drop fixed inset-x-0 top-[calc(12px+env(safe-area-inset-top))] z-[95] mx-auto flex w-[calc(100%-40px)] max-w-[353px] items-center gap-3 rounded-md bg-inverse py-3 pr-2 pl-4 text-white shadow-[0_4px_16px_0_#292d3240]"
    >
      <Bookmark aria-hidden size={20} strokeWidth={2} fill="currentColor" className="shrink-0 text-highlight" />
      <p className="min-w-0 flex-1 t-label-md">
        <span className="line-clamp-1">‘{title}’</span>
        <span className="t-meta text-white/80">보관함에 저장했어요</span>
      </p>
      <button type="button" onClick={onUndo} aria-label="저장 취소" className="touch-48 shrink-0 rounded-sm px-2 py-1 t-label-md text-highlight active:bg-white/10">
        취소
      </button>
      <Link
        href={`/library/${savedId}/organize`}
        onClick={onClose}
        aria-label="저장할 폴더 정하기"
        className="touch-48 shrink-0 rounded-sm px-2 py-1 t-label-md text-white active:bg-white/10"
      >
        폴더
      </Link>
    </div>
  );
}
