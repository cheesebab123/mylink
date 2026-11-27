import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { AuthInitializer } from "@/components/auth/AuthInitializer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mylink-omega-rosy.vercel.app"),
  title: {
    default: "MyLink - 나만의 링크 모음 & 프로필",
    template: "%s | MyLink",
  },
  description:
    "나만의 개성 있는 링크 인 바이오(Link in Bio) 페이지를 만들고, 클릭 통계 분석과 커스텀 테마로 프로필을 공유하세요.",
  keywords: [
    "MyLink",
    "마이링크",
    "링크트리",
    "링크인바이오",
    "프로필링크",
    "링크모음",
    "포트폴리오",
    "클릭통계",
  ],
  authors: [{ name: "MyLink" }],
  verification: {
    google: "googleb05adc90e199b28b",
    other: {
      "naver-site-verification": "dea27a07ab58b707bdd633e1b5a9ceeab0834787",
    },
  },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: "https://mylink-omega-rosy.vercel.app",
    title: "MyLink - 나만의 링크 모음 & 프로필",
    description:
      "나만의 개성 있는 링크 인 바이오 페이지를 만들고 클릭 통계를 확인하세요.",
    siteName: "MyLink",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "MyLink 서비스 미리보기",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MyLink - 나만의 링크 모음 & 프로필",
    description:
      "나만의 개성 있는 링크 인 바이오 페이지를 만들고 클릭 통계를 확인하세요.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AuthInitializer />
        {children}
      </body>
    </html>
  );
}
