"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { MonthPicker } from "./MonthPicker";

/** 주소(year·m)에 연결된 기간 선택. 적용하면 주소가 바뀌고 서버 화면이 다시 그려진다 */
export function MonthPickerUrl({ year, months }: { year: string | null; months: string[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  return (
    <MonthPicker
      value={{ year, months }}
      placeholder="전체 기간 (연도·월 선택)"
      onApply={(next) => {
        const p = new URLSearchParams(params.toString());
        p.delete("from");
        p.delete("to");
        if (next.year) p.set("year", next.year);
        else p.delete("year");
        if (next.year && next.months.length) p.set("m", next.months.join(","));
        else p.delete("m");
        const qs = p.toString();
        router.replace(qs ? `${pathname}?${qs}` : pathname);
      }}
    />
  );
}
