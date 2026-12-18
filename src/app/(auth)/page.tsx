import type { Metadata } from "next";
import { LoginView } from "@/features/auth/LoginView";

export const metadata: Metadata = { title: "로그인" };

/** 첫 화면(배포 주소 그대로 열었을 때)은 항상 01 로그인. 홈은 /home */
export default function RootPage() {
  return <LoginView />;
}
