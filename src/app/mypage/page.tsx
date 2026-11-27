import { Metadata } from "next";
import MyPageClient from "./MyPageClient";

export const metadata: Metadata = {
  title: "마이페이지 - 프로필 및 링크 관리",
  description: "프로필 정보 수정, 새로운 링크 추가 및 공개/비공개 설정을 관리하세요.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function MyPage() {
  return <MyPageClient />;
}
