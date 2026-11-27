import { Metadata } from "next";
import HomeClient from "./HomeClient";

export const metadata: Metadata = {
  title: "MyLink - 나만의 링크 모음 & 프로필",
  description:
    "한 곳에서 만나는 나의 모든 링크. 커스텀 테마와 클릭 통계 분석을 지원하는 나만의 링크인바이오 페이지를 만들어보세요.",
  openGraph: {
    title: "MyLink - 나만의 링크 모음 & 프로필",
    description:
      "한 곳에서 만나는 나의 모든 링크. 커스텀 테마와 클릭 통계 분석을 지원하는 나만의 링크인바이오 페이지를 만들어보세요.",
  },
};

export default function HomePage() {
  return <HomeClient />;
}
