"use client";

import { useEffect, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { STORAGE_FAILED } from "@/store/storage";
import { markInAppNavigation } from "./navHistory";

/** 앱 안에서 화면을 옮겨 다닌 횟수를 센다. BackLink 가 브라우저 뒤로 가기를 쓸지 정할 때 쓴다 */
export function NavTracker() {
  const pathname = usePathname();
  const search = useSearchParams().toString();
  useEffect(() => {
    markInAppNavigation(`${pathname}?${search}`);
  }, [pathname, search]);
  return null;
}

/** 브라우저 저장이 실패하면(용량 초과·차단) 변경이 이 탭에만 남는다고 알린다 */
export function StorageWarning() {
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const show = () => setFailed(true);
    window.addEventListener(STORAGE_FAILED, show);
    return () => window.removeEventListener(STORAGE_FAILED, show);
  }, []);
  if (!failed) return null;
  return (
    <div role="alert" className="fixed inset-x-0 bottom-0 z-50 mx-auto flex max-w-[390px] items-start gap-2 bg-inverse px-5 py-3 text-white">
      <p className="flex-1 t-body-sm">
        이 기기에 저장하지 못했어요. 이 탭을 닫으면 방금 바꾼 내용이 사라질 수 있어요.
      </p>
      <button type="button" onClick={() => setFailed(false)} className="touch-48 shrink-0 t-label-md underline">
        닫기
      </button>
    </div>
  );
}
