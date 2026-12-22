"use client";

import { useState } from "react";
import { Bookmark, BookmarkCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { useSession } from "@/store/session";
import { toggleScrap, useLibrary, SCRAP_KIND_TEXT, type ScrapContent } from "@/store/library";
import { openLoginPrompt } from "./LoginPrompt";

/**
 * 스크랩 버튼 (Lucide 북마크, 터치 영역 48px).
 * 둘러보기 사용자가 누르면 로그인을 안내한다 (FR-12).
 */
export function ScrapButton({
  content,
  className,
  label,
}: {
  content: ScrapContent;
  className?: string;
  /** 있으면 아이콘 대신 글자 버튼 (와이어프레임 v2 '저장'·'스크랩'). 담은 뒤에는 '저장됨' */
  label?: string;
}) {
  const session = useSession();
  const library = useLibrary();
  const [message, setMessage] = useState("");
  const saved = library?.scraps.some((s) => s.key === content.key) ?? false;
  const kindText = SCRAP_KIND_TEXT[content.kind];

  function onClick() {
    if (session?.mode !== "member") {
      openLoginPrompt();
      return;
    }
    const added = toggleScrap(content);
    setMessage(added ? `${kindText}을(를) 보관함에 담았어요` : `${kindText}을(를) 보관함에서 뺐어요`);
  }

  if (label)
    return (
      <>
        <button
          type="button"
          onClick={onClick}
          aria-pressed={saved}
          aria-label={saved ? `${kindText} 스크랩 취소` : `${kindText} ${label}`}
          className={cn("touch-48 shrink-0 t-small font-bold active:opacity-60", saved ? "text-ink" : "text-ink-2", className)}
        >
          {saved ? "저장됨 ✓" : label}
        </button>
        {message && (
          <span role="status" className="sr-only">
            {message}
          </span>
        )}
      </>
    );

  return (
    <>
      <button
        type="button"
        onClick={onClick}
        aria-pressed={saved}
        aria-label={saved ? `${kindText} 스크랩 취소` : `${kindText} 스크랩`}
        className={cn(
          "flex size-12 shrink-0 items-center justify-center rounded-md active:bg-neutral-200",
          saved ? "text-link" : "text-ink-2",
          className,
        )}
      >
        {saved ? <BookmarkCheck aria-hidden size={20} /> : <Bookmark aria-hidden size={20} />}
      </button>
      {message && (
        <span role="status" className="sr-only">
          {message}
        </span>
      )}
    </>
  );
}
