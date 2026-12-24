"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Bookmark } from "lucide-react";
import { cn } from "@/lib/utils";
import { useSession } from "@/store/session";
import {
  moveScrap,
  readLibrary,
  removeScrap,
  toggleScrap,
  useLibrary,
  SCRAP_KIND_TEXT,
  type ScrapContent,
} from "@/store/library";
import { DEFAULT_FOLDER } from "@/features/library/LibraryView";
import { buttonClass } from "@/components/ui";
import { openScrapLogin } from "./FlowLogin";

/**
 * 스크랩 버튼. 누르면 바로 저장한다(이동준 MVP '스크랩은 기사에서 즉시 저장하고 보관함에서 확인').
 * - 로그인하지 않았으면 18-A 로그인 안내. 로그인하면 이 화면에 머문 채 바로 저장한다.
 * - 저장하면 21 스크랩 즉시 완료 시트('어느 폴더에 저장할까요?': 폴더 고르기 / 보관함으로 가서 정하기 / 실행 취소)를 띄운다.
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
  const [savedId, setSavedId] = useState<string | null>(null);
  const saved = library?.scraps.some((s) => s.key === content.key) ?? false;
  const kindText = SCRAP_KIND_TEXT[content.kind];

  function save() {
    // 이미 담겨 있으면 다시 누를 때 뺀다
    const added = toggleScrap(content);
    setMessage(added ? `${kindText}을(를) 보관함에 담았어요` : `${kindText}을(를) 보관함에서 뺐어요`);
    setSavedId(added ? (readLibrary().scraps.find((s) => s.key === content.key)?.id ?? null) : null);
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
      <SavedSheet
        savedId={savedId}
        onClose={() => setSavedId(null)}
        onUndo={(id) => {
          removeScrap(id);
          setSavedId(null);
          setMessage(`${kindText} 저장을 취소했어요`);
        }}
        onMoved={(folderName) => {
          setSavedId(null);
          setMessage(`${kindText}을(를) ${folderName}에 넣었어요`);
        }}
      />
    </>
  );
}

/**
 * 21 스크랩 즉시 완료 (Figma 2063:10709 SHEET_Bottom): 차콜 18% 딤, 종이색 시트(위 모서리 8, 안쪽 20, 간격 16).
 * 제목 heading/small 20 → 흰 폴더 줄(왼쪽 모서리 8, 안쪽 16, 가로 스크롤) → 세컨더리 '보관함으로 가서 정하기' → 텍스트 '실행 취소'.
 * 폴더를 누르면 그 폴더로 옮기고 닫는다. 저장은 이미 끝난 상태라 그냥 닫아도 기본 보관함에 남는다.
 */
function SavedSheet({
  savedId,
  onClose,
  onUndo,
  onMoved,
}: {
  savedId: string | null;
  onClose: () => void;
  onUndo: (id: string) => void;
  onMoved: (folderName: string) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const library = useLibrary();
  const open = savedId !== null;
  const current = library?.scraps.find((s) => s.id === savedId)?.folderId ?? null;
  const folders = [{ id: null as string | null, name: DEFAULT_FOLDER }, ...(library?.folders ?? [])];

  // 화면을 떠날 때(링크로 이동 등) 열린 채 사라지면 보이지 않는 모달이 남아 화면을 막는다. 떠나기 전에 닫는다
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
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={() => {
        if (skipClose.current) {
          skipClose.current = false;
          return;
        }
        if (open) onClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      aria-labelledby="scrap-saved-title"
      className="sheet-slide mx-auto mt-auto mb-0 w-full max-w-[393px] rounded-t-md bg-paper p-0 text-ink backdrop:bg-ink/18"
    >
      {savedId && (
        <div className="flex flex-col gap-4 px-5 pt-5 pb-[calc(20px+env(safe-area-inset-bottom))]">
          <h2 id="scrap-saved-title" className="t-heading-sm">
            어느 폴더에 저장할까요?
          </h2>
          <div className="flex flex-col gap-3">
            <ul aria-label="폴더" className="flex gap-[26px] overflow-x-auto rounded-l-md bg-card p-4">
              {folders.map((f) => {
                const on = current === f.id;
                return (
                  <li key={f.id ?? "none"} className="shrink-0">
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => {
                        moveScrap(savedId, f.id);
                        onMoved(f.name);
                      }}
                      className="relative block h-[52px] w-[75px] active:opacity-70"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element -- Figma FOLDER 그림(svg) 그대로 */}
                      <img
                        src={on ? "/figma/A/folder-selected.svg" : "/figma/A/folder.svg"}
                        alt=""
                        width={75}
                        height={52}
                        className="absolute inset-0 size-full"
                      />
                      <span
                        className={cn(
                          "absolute inset-x-[7%] bottom-[5px] truncate text-right text-[10px] leading-[15px] font-medium",
                          on ? "text-white" : "text-ink",
                        )}
                      >
                        {f.name}
                      </span>
                    </button>
                  </li>
                );
              })}
              <li className="shrink-0">
                <Link
                  href="/library"
                  aria-label="새 폴더 만들기 (보관함으로 이동)"
                  className="relative block h-[52px] w-[75px] active:opacity-70"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element -- Figma FOLDER 폴더 추가 그림(svg) 그대로 */}
                  <img src="/figma/A/folder-add.svg" alt="" width={75} height={52} className="absolute inset-0 size-full" />
                  <span aria-hidden className="absolute inset-x-0 bottom-[6px] text-center text-[28px] leading-[30px] font-medium text-link">
                    +
                  </span>
                </Link>
              </li>
            </ul>
            <div aria-hidden className="h-4" />
            <Link href={`/library/${savedId}/organize`} className={buttonClass("secondary")}>
              보관함으로 가서 정하기
            </Link>
            <button type="button" onClick={() => onUndo(savedId)} className={buttonClass("text")}>
              실행 취소
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
