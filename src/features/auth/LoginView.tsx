"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useMemberOnly } from "@/components/ui/FlowLogin";

/** /login 주소로 바로 온 경우: 01 전체 기사 위에 02 로그인 시트를 띄운다. 이미 로그인했으면 산업 흐름으로 (오너 요청 2026-12-27) */
export function LoginView() {
  const member = useMemberOnly("/timeline");
  const router = useRouter();
  useEffect(() => {
    if (member) router.replace("/timeline");
  }, [member, router]);
  return null;
}
