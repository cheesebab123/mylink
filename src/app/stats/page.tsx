import { Metadata } from "next";
import StatsClient from "./StatsClient";

export const metadata: Metadata = {
  title: "통계 대시보드",
  description: "등록된 링크들의 누적 클릭수와 성과 통계를 한눈에 확인하세요.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function StatsPage() {
  return <StatsClient />;
}
