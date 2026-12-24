"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { PageLoading } from "@/components/layout/PageLoading";
import { TopBar } from "@/components/layout/TopBar";
import { ButtonLink, Chip, SectionTitle, buttonClass } from "@/components/ui";
import { Mole } from "@/components/ui/Mole";
import { readPrefs, savePrefs, usePrefs, type Prefs } from "@/store/prefs";
import { signOut, useSession, type Provider } from "@/store/session";
import type { Industry } from "@/types/domain";

const PROVIDER_TEXT: Record<Provider, string> = { kakao: "카카오", google: "Google", email: "이메일" };

/**
 * 19 내 설정 (Figma 2063:9531): 로그아웃(세컨더리) → 구독 산업(선택 칩 패널, 칩을 누르면 구독 해제·다시 구독)
 * → 수정하기(아웃라인, 20 관심 산업 설정) → 계정(아웃라인 상자). 내용물 직계 간격 16.
 * 아래 서비스 안내는 Figma 에 없지만 데이터 출처·측정 고지라 남긴다.
 */
export function MyView({ industries, analytics }: { industries: Industry[]; analytics: boolean }) {
  const session = useSession();
  const prefs = usePrefs();

  if (session === undefined || prefs === undefined) return <PageLoading />;

  if (session?.mode !== "member") {
    return (
      <>
        <TopBar title="내 설정" />
        <main className="flex flex-1 flex-col px-5 pt-6">
          <SectionTitle as="p">로그인하면 관심 산업을 저장할 수 있어요.</SectionTitle>
          <p className="mt-3 t-body-sm text-ink-2">관심 산업과 보관함을 이어서 볼 수 있어요.</p>
          <ButtonLink href="/login" className="mt-8">
            로그인하기
          </ButtonLink>
        </main>
      </>
    );
  }

  return <MemberSettings industries={industries} analytics={analytics} prefs={prefs} provider={session.provider} />;
}

function MemberSettings({
  industries,
  analytics,
  prefs,
  provider,
}: {
  industries: Industry[];
  analytics: boolean;
  prefs: Prefs;
  provider: Provider;
}) {
  const router = useRouter();
  // 처음 연 때의 구독 산업을 칩으로 늘어놓는다. 칩을 눌러 해제해도 그 자리에 남아 다시 누르면 구독된다 (Figma 칩 토글)
  const [shownIds] = useState(() =>
    prefs.subscriptions.map((s) => s.industryId).filter((id) => industries.some((i) => i.id === id)),
  );
  const shown = shownIds.flatMap((id) => industries.filter((i) => i.id === id));
  const subscribed = (id: string) => prefs.subscriptions.some((s) => s.industryId === id);

  function toggle(id: string) {
    const now = readPrefs();
    if (now.subscriptions.some((s) => s.industryId === id)) {
      const subscriptions = now.subscriptions.filter((s) => s.industryId !== id);
      // 보고 있던 산업을 지우면 남은 산업 중 흐름이 있는 곳으로 바꾼다
      const next = subscriptions.find((s) => industries.some((i) => i.id === s.industryId && i.hasFlow));
      savePrefs({
        subscriptions,
        currentIndustry: now.currentIndustry === id ? (next?.industryId ?? null) : now.currentIndustry,
      });
    } else {
      const hasFlow = industries.some((i) => i.id === id && i.hasFlow);
      savePrefs({
        subscriptions: [...now.subscriptions, { industryId: id, notifyEnabled: true }],
        currentIndustry: now.currentIndustry ?? (hasFlow ? id : null),
      });
    }
  }

  return (
    <>
      <TopBar title="내 설정" />
      <main className="flex flex-1 flex-col px-5 pt-6 pb-8">
        <div className="flex flex-col gap-4">
          <button
            type="button"
            onClick={() => {
              signOut();
              router.replace("/articles");
            }}
            className={buttonClass("secondary")}
          >
            로그아웃
          </button>

          {/* SLOT_Section: 소제목 → 32 → 흰 패널(안쪽 16) 안 선택 칩 */}
          <section aria-labelledby="my-interest" className="relative flex flex-col gap-8">
            <SectionTitle id="my-interest">구독 산업</SectionTitle>
            {/* Figma 19: 소제목 오른쪽에서 사과 든 두더지가 패널 위로 고개를 내민다 (좌우 반전, 41×55) */}
            <Mole pose="apple" height={55} className="absolute top-[19px] right-4 z-[1] -scale-x-100" />
            {shown.length === 0 ? (
              <p className="rounded-md bg-card p-4 t-body-sm text-ink-2 shadow-default">아직 고른 산업이 없어요.</p>
            ) : (
              <ul className="grid grid-cols-3 gap-x-[10px] gap-y-3 rounded-md bg-card p-4 shadow-default" aria-label="구독 산업">
                {shown.map((i) => {
                  const on = subscribed(i.id);
                  return (
                    <li key={i.id}>
                      <Chip
                        selected={on}
                        onClick={() => toggle(i.id)}
                        aria-label={on ? `${i.name} 구독 중, 누르면 해제` : `${i.name} 다시 구독`}
                        className="w-full px-1"
                      >
                        {i.name}
                      </Chip>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>

          <Link href="/onboarding" className={buttonClass("outline")}>
            수정하기
          </Link>

          <section aria-labelledby="my-account" className="flex flex-col gap-8">
            <SectionTitle id="my-account">계정</SectionTitle>
            {/* Figma '개인 정보 관리' 아웃라인 상자 자리. 관리 화면이 없어 로그인 방법을 보여준다 */}
            <p className="flex h-[52px] items-center justify-center gap-2 rounded-md border-2 border-ink px-4 t-label-lg text-ink">
              로그인 방법 · {PROVIDER_TEXT[provider]}
            </p>
          </section>
        </div>

        <section aria-labelledby="my-about" className="mt-16 flex flex-col gap-4">
          <SectionTitle id="my-about" marker={false}>
            서비스 안내
          </SectionTitle>
          <ul className="flex flex-col gap-2 t-body-sm text-ink-2">
            <li>기사: 한국경제(한경닷컴) AI·자율주행 기사</li>
            <li>기간: 2026년 1월 – 12월</li>
            <li>사건 요약과 기사 요약은 AI가 근거 기사로 만든 초안이에요. 번호로 근거 기사를 확인할 수 있어요.</li>
            <li>관심 산업과 보관함은 이 기기에 저장돼요.</li>
            {analytics && <li>이용 통계를 위해 Google 애널리틱스를 사용해요. 검색어·메모·기사 내용은 보내지 않아요.</li>}
          </ul>
        </section>
      </main>
    </>
  );
}
