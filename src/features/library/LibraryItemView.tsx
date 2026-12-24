"use client";

import { ChevronLeft } from "lucide-react";
import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ButtonLink, Dropdown, NewsSummaryCard, SectionTitle, buttonClass } from "@/components/ui";
import { BottomSheet } from "@/components/ui/BottomSheet";
import { PageLoading } from "@/components/layout/PageLoading";
import { DarkButtonLink, Rule } from "@/components/wf";
import { formatDate } from "@/lib/flow";
import { cn } from "@/lib/utils";
import { useSession } from "@/store/session";
import { SCRAP_KIND_TEXT, folderAccepts, folderKindOf, moveScrap, removeScrap, setMemo, useLibrary, type Folder, type Scrap } from "@/store/library";
import { DEFAULT_FOLDER, type EventStates } from "./LibraryView";
import { headerTitleSlotClass } from "@/components/layout/TopBar";

/**
 * 23 저장 자료 상세 (Figma 2063:10265): 갈래·제목·저장일 → 저장한 내용 카드 → 폴더 이동 드롭다운 → 내 메모
 * → 관리하기(삭제) → 현재 사건 상세로 돌아가기. 내용물 직계 간격 64, 구역은 소제목 → 32 → 내용.
 * 저장 당시 내용은 바뀌지 않는다. 사건이 내려가거나 정정되면 안내를 함께 보여준다.
 */
export function LibraryItemView({ id, eventStates }: { id: string; eventStates: EventStates }) {
  const session = useSession();
  const library = useLibrary();
  if (session === undefined || library === undefined) return <PageLoading />;
  const scrap = session?.mode === "member" ? library.scraps.find((s) => s.id === id) : undefined;
  if (!scrap) {
    return (
      <>
        <Header />
        <main className="flex flex-1 flex-col px-5 pt-6">
          <p className="t-heading-xs">{session?.mode === "member" ? "이 자료를 찾지 못했어요." : "보관함은 로그인하면 볼 수 있어요."}</p>
          <p className="mt-3 t-body-sm text-ink-2">
            {session?.mode === "member" ? "이미 삭제했거나 다른 기기에서 저장한 자료예요." : "로그인하면 저장한 자료를 다시 볼 수 있어요."}
          </p>
          <DarkButtonLink href={session?.mode === "member" ? "/library" : "/login"} className="mt-8">
            {session?.mode === "member" ? "보관함으로" : "로그인하기"}
          </DarkButtonLink>
        </main>
      </>
    );
  }
  return <Item key={scrap.id} scrap={scrap} folders={library.folders.filter((f) => f.id === scrap.folderId || folderAccepts(f, folderKindOf(scrap.kind), library.scraps.filter((s) => s.id !== scrap.id)))} state={scrap.eventId ? eventStates[scrap.eventId] : undefined} />;
}

function Header() {
  return (
    <header className="app-header torn-top">
      <Link href="/library" aria-label="뒤로: 보관함" className="touch-48 flex shrink-0 items-center text-ink active:text-action-pressed">
        <ChevronLeft aria-hidden size={24} strokeWidth={2} />
      </Link>
      <h1 className={headerTitleSlotClass}>
          <span className="min-w-0 truncate t-page">보관함</span>
        </h1>
    </header>
  );
}

function Item({ scrap, folders, state }: { scrap: Scrap; folders: Folder[]; state: EventStates[string] | undefined }) {
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const [memo, setMemoText] = useState(scrap.memo);
  const [sheet, setSheet] = useState<null | "folder" | "delete">(null);
  const memoRef = useRef<HTMLElement>(null);
  const folderName = folders.find((f) => f.id === scrap.folderId)?.name ?? DEFAULT_FOLDER;
  const eventGone = scrap.eventId !== null && (state === undefined || state.status === "withdrawn");
  const sources = scrap.sources.map((n) => `[${n}]`).join("");
  const kind = SCRAP_KIND_TEXT[scrap.kind];
  // 맨 위 갈래 줄 (Figma '모빌리티 / 12월 / 자율주행 셔틀 유료화'): 종류와 저장 당시 보조 정보
  const trail = [kind, ...(scrap.meta ?? "").split(" · ").filter(Boolean)].join(" / ");
  const notice = eventGone
    ? "저장한 사건이 흐름에서 내려갔어요. 저장한 내용은 그대로 남아 있어요."
    : state?.status === "corrected"
      ? `저장한 뒤 사건이 정정되었어요. ${state.correctionNote ?? ""}`
      : "정정된 자료는 안내와 함께 표시해요.";

  function saveMemo() {
    if (memo !== scrap.memo) setMemo(scrap.id, memo);
    setEditing(false);
  }

  function startEdit() {
    setEditing(true);
    memoRef.current?.scrollIntoView({ block: "start", behavior: "smooth" });
  }

  return (
    <>
      <Header />
      <main className="flex flex-1 flex-col gap-16 px-5 pt-6 pb-[84px]">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-4">
            <p className="t-meta text-ink-2">{trail}</p>
            <h1 className="t-heading-md">{scrap.title}</h1>
            <p className="t-meta text-ink-2">저장 {formatDate(scrap.savedAt.slice(0, 10))}</p>
          </div>
          <Rule />
        </div>

        <section aria-labelledby="saved-title" className="flex flex-col gap-8">
          <SectionTitle id="saved-title">저장한 {kind}</SectionTitle>
          {/* NEWS_SummaryCard white: 매체·날짜 + 오른쪽 '원문', 제목 18, 저장 당시 내용 */}
          <NewsSummaryCard
            tone="white"
            meta={scrap.meta ?? undefined}
            right={
              scrap.url ? (
                <a href={scrap.url} target="_blank" rel="noopener noreferrer" className="touch-48 active:text-link-pressed">
                  원문<span className="sr-only"> 보기 (새 창)</span>
                </a>
              ) : undefined
            }
            title={scrap.title}
            titleAs="h3"
            descriptionClamp={0}
            description={
              scrap.body || sources || scrap.aiSummary ? (
                <>
                  {scrap.body}
                  {sources && <span className="whitespace-nowrap text-link">&nbsp;&nbsp;{sources}</span>}
                  {scrap.aiSummary && <span className="mt-2 block t-meta text-ink-2">AI가 정리한 요약을 저장했어요.</span>}
                </>
              ) : undefined
            }
          />
        </section>

        {/* Figma 21-A 의 사과 든 두더지는 오너 요청으로 뺐다 (2026-12-24) */}
        <section aria-labelledby="folder-title" className="flex flex-col gap-8">
          <SectionTitle id="folder-title">폴더 이동</SectionTitle>
          <Dropdown label="폴더" value={folderName} onClick={() => setSheet("folder")} />
        </section>

        <section ref={memoRef} aria-labelledby="memo-title" className="flex scroll-mt-32 flex-col gap-8">
          <SectionTitle id="memo-title">내 메모</SectionTitle>
          {editing ? (
            <div className="flex flex-col gap-4">
              <label htmlFor="memo" className="sr-only">
                내 메모
              </label>
              <textarea
                id="memo"
                autoFocus
                value={memo}
                maxLength={1000}
                rows={4}
                onChange={(e) => setMemoText(e.target.value)}
                placeholder="면접에서 쓸 포인트를 적어 두세요"
                className="paper-well p-4 t-body-sm outline-none"
              />
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setMemoText(scrap.memo);
                    setEditing(false);
                  }}
                  className={buttonClass("outline")}
                >
                  취소
                </button>
                <button type="button" onClick={saveMemo} className={buttonClass("primary")}>
                  저장
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              <div className="t-body-sm text-ink-2">
                <p className={cn("whitespace-pre-line", scrap.memo.trim() && "text-ink")}>{scrap.memo.trim() || "아직 메모가 없어요."}</p>
                <p>{notice}</p>
              </div>
              <button type="button" onClick={startEdit} className={buttonClass("outline")}>
                {scrap.memo.trim() ? "메모 수정" : "메모 추가"}
              </button>
            </div>
          )}
        </section>

        <section aria-labelledby="manage-title" className="flex flex-col gap-8">
          <SectionTitle id="manage-title">{kind} 관리하기</SectionTitle>
          <button type="button" onClick={() => setSheet("delete")} className={buttonClass("danger")}>
            삭제하기
          </button>
        </section>

        {(scrap.eventId && !eventGone) || scrap.articleId ? (
          <div className="flex flex-col gap-4">
            <Rule />
            {scrap.eventId && !eventGone ? (
              <ButtonLink href={`/events/${scrap.eventId}`}>현재 사건 상세 보기</ButtonLink>
            ) : (
              <ButtonLink href={`/articles/${scrap.articleId}?from=${encodeURIComponent(`/library/${scrap.id}`)}`}>
                기사 다시 보기
              </ButtonLink>
            )}
          </div>
        ) : null}
      </main>

      <BottomSheet open={sheet === "folder"} onClose={() => setSheet(null)} title="폴더 이동">
        <ul className="flex flex-col">
          {[{ id: null as string | null, name: DEFAULT_FOLDER }, ...folders].map((f) => {
            const on = (scrap.folderId ?? null) === f.id;
            return (
              <li key={f.id ?? "default"}>
                <button
                  type="button"
                  aria-current={on}
                  onClick={() => {
                    moveScrap(scrap.id, f.id);
                    setSheet(null);
                  }}
                  className={cn("flex h-12 w-full items-center rounded-md px-3 t-body-md active:bg-surface", on && "bg-paper font-medium")}
                >
                  {on && <span aria-hidden>✓&nbsp;</span>}
                  {f.name}
                </button>
              </li>
            );
          })}
        </ul>
        {folders.length === 0 && <p className="mt-3 t-body-sm text-ink-2">보관함 폴더 격자의 ‘＋’로 폴더를 만들 수 있어요.</p>}
      </BottomSheet>

      <BottomSheet open={sheet === "delete"} onClose={() => setSheet(null)} title="이 자료를 삭제할까요?">
        <p className="-mt-1 t-body-sm text-ink-2">메모도 함께 지워져요.</p>
        <div className="mt-4 flex flex-col gap-3">
          <button
            type="button"
            onClick={() => {
              removeScrap(scrap.id);
              setSheet(null);
              router.replace("/library");
            }}
            className={buttonClass("danger")}
          >
            삭제
          </button>
          <button type="button" onClick={() => setSheet(null)} className={buttonClass("text")}>
            취소
          </button>
        </div>
      </BottomSheet>
    </>
  );
}
