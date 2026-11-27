"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMyLinkStore } from "@/store/useMyLinkStore";
import { UserProfileMenu } from "@/components/common/UserProfileMenu";
import { DynamicIcon } from "@/components/common/DynamicIcon";
import {
  MousePointerClick,
  Award,
  Link as LinkIcon,
  TrendingUp,
  ArrowLeft,
  ExternalLink,
  Loader2,
} from "lucide-react";

export default function StatsPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  const {
    user,
    isAuthLoading,
    profile,
    links,
    isLoadingLinks,
    fetchProfile,
    fetchLinks,
  } = useMyLinkStore();

  useEffect(() => {
    setMounted(true);
    fetchProfile();
    fetchLinks();
  }, [fetchProfile, fetchLinks]);

  useEffect(() => {
    if (mounted && !isAuthLoading && !user) {
      router.push("/");
    }
  }, [mounted, isAuthLoading, user, router]);

  if (!mounted || isAuthLoading || isLoadingLinks) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
          <p className="text-sm text-gray-500 font-medium">통계를 불러오는 중...</p>
        </div>
      </div>
    );
  }

  // 1. 계산된 통계 지표들
  const activeLinks = links.filter((l) => l.isActive);
  const totalClicks = links.reduce((sum, link) => sum + (link.clicks || 0), 0);
  const sortedLinks = [...links].sort((a, b) => (b.clicks || 0) - (a.clicks || 0));
  const topLink = sortedLinks.length > 0 && (sortedLinks[0].clicks || 0) > 0 ? sortedLinks[0] : null;
  const maxClicks = Math.max(...links.map((l) => l.clicks || 0), 1);

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-gray-900 pb-16">
      {/* 상단 글로벌 내비게이션 바 */}
      <header className="w-full bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold text-[#1B64DA] tracking-tight">
            MyLink
          </Link>
          <div className="flex items-center gap-3">
            <UserProfileMenu showPreviewButton={true} />
          </div>
        </div>
      </header>

      {/* 본문 컨테이너 */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 pt-8">
        {/* 뒤로가기 & 타이틀 헤더 */}
        <div className="mb-8">
          <Link
            href="/mypage"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-gray-500 hover:text-gray-900 mb-3 font-medium transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>링크 관리로 돌아가기</span>
          </Link>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1B64DA] tracking-tight">
            통계 대시보드
          </h1>
          <p className="text-sm sm:text-base text-gray-500 mt-1">
            링크들의 성과를 한눈에 확인하세요.
          </p>
        </div>

        {/* 3개 통계 요약 카드 */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {/* 1. 총 클릭수 */}
          <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-xs flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-gray-500">총 클릭수</span>
              <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
                <MousePointerClick className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-4">
              <div className="text-2xl sm:text-3xl font-bold text-gray-900">
                {totalClicks}
              </div>
              <p className="text-xs text-gray-400 mt-0.5">전체 링크 누적 클릭</p>
            </div>
          </div>

          {/* 2. 가장 인기 있는 링크 */}
          <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-xs flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-gray-500">가장 인기 있는 링크</span>
              <div className="w-8 h-8 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center">
                <Award className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-4">
              <div className="text-lg sm:text-xl font-bold text-gray-900 truncate">
                {topLink ? topLink.title : "-"}
              </div>
              <p className="text-xs text-gray-400 mt-0.5">
                {topLink ? `${topLink.clicks} 클릭` : "클릭 데이터 없음"}
              </p>
            </div>
          </div>

          {/* 3. 활성 링크 수 */}
          <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-xs flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-gray-500">활성 링크 수</span>
              <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <LinkIcon className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-4">
              <div className="text-2xl sm:text-3xl font-bold text-gray-900">
                {activeLinks.length}
              </div>
              <p className="text-xs text-gray-400 mt-0.5">현재 게시 중인 링크</p>
            </div>
          </div>
        </div>

        {/* 차트 섹션: 링크별 클릭 분석 (바 차트) */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs mb-8">
          <div className="flex items-center gap-2 mb-1">
            <TrendingUp className="w-4 h-4 text-gray-500" />
            <h2 className="text-sm sm:text-base font-bold text-gray-800">
              링크별 클릭 분석
            </h2>
          </div>
          <p className="text-xs text-gray-400 mb-6">
            어떤 링크가 가장 많은 관심을 받고 있는지 확인해보세요.
          </p>

          {links.length === 0 ? (
            <div className="py-12 text-center text-sm text-gray-400">
              등록된 링크가 없습니다.
            </div>
          ) : (
            <div className="h-56 w-full flex items-end gap-3 sm:gap-6 pt-6 pb-2 border-b border-gray-100 px-4">
              {links.map((link) => {
                const clicks = link.clicks || 0;
                // 최소 높이 4% 확보
                const heightPercent = maxClicks > 0 ? Math.max((clicks / maxClicks) * 85, 4) : 4;
                return (
                  <div
                    key={link.id}
                    className="flex-1 flex flex-col items-center h-full justify-end group"
                  >
                    <span className="text-[11px] text-gray-500 font-semibold mb-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      {clicks}
                    </span>
                    <div
                      style={{ height: `${heightPercent}%` }}
                      className="w-full max-w-[48px] bg-[#8FA7B8] hover:bg-[#688599] rounded-t-sm transition-all relative"
                      title={`${link.title}: ${clicks}회 클릭`}
                    />
                    <span className="text-[11px] text-gray-500 truncate w-full text-center mt-2" title={link.title}>
                      {link.title}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* 상세 리스트 섹션 */}
        <div>
          <h2 className="text-sm sm:text-base font-bold text-gray-800 mb-3">
            상세 리스트
          </h2>
          <div className="flex flex-col gap-3">
            {sortedLinks.length === 0 ? (
              <div className="p-8 text-center text-sm text-gray-400 bg-white rounded-xl border border-gray-100">
                등록된 링크가 없습니다.
              </div>
            ) : (
              sortedLinks.map((link, index) => (
                <div
                  key={link.id}
                  className="bg-white rounded-xl p-4 border border-gray-100 shadow-xs flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="text-xs font-semibold text-gray-400 w-4 text-center">
                      {index + 1}
                    </span>
                    <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center shrink-0 border border-gray-100">
                      <DynamicIcon name={link.icon} className="w-5 h-5 text-gray-700" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-gray-900 truncate">
                        {link.title}
                      </p>
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-gray-400 hover:text-blue-600 truncate flex items-center gap-1 mt-0.5"
                      >
                        <span className="truncate">{link.url}</span>
                        <ExternalLink className="w-3 h-3 shrink-0" />
                      </a>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="text-base sm:text-lg font-bold text-gray-900">
                      {link.clicks || 0}
                    </div>
                    <div className="text-[11px] text-gray-400">클릭</div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
