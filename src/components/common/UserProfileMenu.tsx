"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMyLinkStore } from "@/store/useMyLinkStore";
import { logout } from "@/services/authService";
import { ThemeType } from "@/types";
import { Eye, Copy, BarChart2, LogOut, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

interface UserProfileMenuProps {
  theme?: ThemeType;
  onShareLink?: () => void;
  showPreviewButton?: boolean;
}

export function UserProfileMenu({
  theme = "toss",
  onShareLink,
  showPreviewButton = true,
}: UserProfileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const { user, profile } = useMyLinkStore();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (!user) return null;

  const displayName = profile?.name || user.displayName || "사용자";
  const displayEmail = profile?.email || user.email || "";
  const photoURL = profile?.avatarUrl || user.photoURL;
  const username =
    profile?.username ||
    profile?.handle?.replace(/^@/, "").toLowerCase() ||
    "";

  const handleCopyLink = () => {
    if (onShareLink) {
      onShareLink();
    } else if (typeof window !== "undefined") {
      const baseUrl = window.location.origin;
      const shareUrl = username ? `${baseUrl}/?u=${encodeURIComponent(username)}` : baseUrl;
      navigator.clipboard.writeText(shareUrl);
      alert("프로필 링크를 복사했어요");
    }
    setIsOpen(false);
  };

  const handlePreview = () => {
    setIsOpen(false);
    if (typeof window !== "undefined") {
      const previewUrl = username ? `/?u=${encodeURIComponent(username)}` : "/";
      window.open(previewUrl, "_blank");
    }
  };

  const handleLogout = async () => {
    setIsOpen(false);
    try {
      await logout();
      router.push("/");
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="relative flex items-center gap-2" ref={menuRef}>
      {/* '내 페이지' 파란색 직사각형 버튼 (강의 화면과 동일) */}
      {showPreviewButton && (
        <button
          type="button"
          onClick={handlePreview}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#1B64DA] hover:bg-[#1551B5] text-white text-xs sm:text-sm font-semibold transition-colors shadow-xs"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          <span>내 페이지</span>
        </button>
      )}

      {/* 프로필 아바타 버튼 */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="사용자 메뉴 열기"
        className="w-9 h-9 rounded-full overflow-hidden border border-gray-200 hover:ring-2 hover:ring-blue-400 transition-all flex items-center justify-center bg-gray-100"
      >
        {photoURL ? (
          <img
            src={photoURL}
            alt={displayName}
            className="w-full h-full object-cover"
          />
        ) : (
          <span className="text-xs font-bold text-gray-700">
            {displayName.slice(0, 2)}
          </span>
        )}
      </button>

      {/* 드롭다운 카드 메뉴 */}
      {isOpen && (
        <div className="absolute right-0 top-12 w-56 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150 text-left">
          {/* 유저 이름 & 이메일 */}
          <div className="px-4 py-2 border-b border-gray-100">
            <p className="text-sm font-bold text-gray-900 truncate">
              {displayName}
            </p>
            <p className="text-xs text-gray-500 truncate mt-0.5">
              {displayEmail}
            </p>
          </div>

          {/* 메뉴 아이템들 */}
          <div className="py-1">
            <button
              type="button"
              onClick={handlePreview}
              className="w-full px-4 py-2 text-xs sm:text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2.5 transition-colors"
            >
              <Eye className="w-4 h-4 text-gray-500" />
              <span>내 페이지 미리보기</span>
            </button>

            <button
              type="button"
              onClick={handleCopyLink}
              className="w-full px-4 py-2 text-xs sm:text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2.5 transition-colors"
            >
              <Copy className="w-4 h-4 text-gray-500" />
              <span>링크 복사</span>
            </button>

            <Link
              href="/stats"
              onClick={() => setIsOpen(false)}
              className="w-full px-4 py-2 text-xs sm:text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2.5 transition-colors"
            >
              <BarChart2 className="w-4 h-4 text-gray-500" />
              <span>통계 확인하기</span>
            </Link>

            <Link
              href="/mypage"
              onClick={() => setIsOpen(false)}
              className="w-full px-4 py-2 text-xs sm:text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2.5 transition-colors"
            >
              <span className="w-4 h-4 text-xs font-bold text-gray-400 flex items-center justify-center">⚙</span>
              <span>링크 및 프로필 관리</span>
            </Link>
          </div>

          {/* 로그아웃 */}
          <div className="pt-1 border-t border-gray-100">
            <button
              type="button"
              onClick={handleLogout}
              className="w-full px-4 py-2 text-xs sm:text-sm text-red-600 hover:bg-red-50 flex items-center gap-2.5 transition-colors font-medium"
            >
              <LogOut className="w-4 h-4 text-red-500" />
              <span>로그아웃</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
