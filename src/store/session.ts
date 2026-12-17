"use client";

import { readJSON, useStored, writeJSON, type Area } from "./storage";

/**
 * 로그인 상태 (목업).
 * 카카오·Google·이메일 버튼은 실제 인증 없이 "로그인한 사용자"로 표시만 한다.
 * 둘러보기 사용자는 설정을 브라우저를 닫으면 사라지는 sessionStorage 에 둔다 (PRD: 둘러보기는 저장하지 않음).
 */

export type Provider = "kakao" | "google" | "email";

export type Session = { mode: "member"; provider: Provider } | { mode: "guest" };

const KEY = "trandig.session";

function validate(v: unknown): Session | null {
  if (!v || typeof v !== "object") return null;
  const s = v as Record<string, unknown>;
  if (s.mode === "guest") return { mode: "guest" };
  if (s.mode === "member" && (s.provider === "kakao" || s.provider === "google" || s.provider === "email"))
    return { mode: "member", provider: s.provider };
  return null;
}

/** 로그인 상태는 두 저장소 중 먼저 찾은 쪽 (회원은 local, 둘러보기는 session) */
export function readSession(): Session | null {
  return readJSON("local", KEY, validate, null) ?? readJSON("session", KEY, validate, null);
}

export function signIn(provider: Provider) {
  writeJSON("session", KEY, null);
  writeJSON("local", KEY, { mode: "member", provider });
}

export function browseAsGuest() {
  writeJSON("local", KEY, null);
  writeJSON("session", KEY, { mode: "guest" });
}

export function signOut() {
  writeJSON("local", KEY, null);
  writeJSON("session", KEY, null);
}

/** 설정을 어느 저장소에 둘지 */
export function prefsArea(session: Session | null): Area {
  return session?.mode === "member" ? "local" : "session";
}

/** undefined = 아직 모름(첫 렌더링), null = 로그인·둘러보기 전 */
export function useSession() {
  return useStored(readSession);
}
