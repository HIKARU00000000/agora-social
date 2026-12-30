'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { AgoraLogo, AgoraTypeLogo } from './agora-logo';

const APP_URL = 'https://agora-social-system.vercel.app';
const RESERVE_URL = '#event';

/**
 * 画面上部の固定ナビ。
 * スクロールで上がったら背景に半透明バックドロップ+ボーダーを出す。
 * モバイルは中央にロゴ、右に小さな「予約」ボタン。
 * PC は左ロゴ、中央メニュー、右に小CTA。
 */
export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      aria-label="サイトナビゲーション"
      className="fixed top-0 inset-x-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? 'rgba(251,247,236,0.92)' : 'rgba(251,247,236,0)',
        backdropFilter: scrolled ? 'blur(12px) saturate(1.2)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(12px) saturate(1.2)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(28,20,14,0.08)' : '1px solid transparent',
      }}
    >
      <div className="max-w-6xl mx-auto px-5 lg:px-10 flex items-center justify-between h-14 lg:h-16">
        {/* ロゴ */}
        <Link href="/" className="flex items-center gap-2 group">
          <span className="inline-flex items-center justify-center w-7 h-7 lg:w-8 lg:h-8">
            <AgoraLogo color="#1C140E" />
          </span>
          <AgoraTypeLogo className="text-[13px] lg:text-[15px]" />
        </Link>

        {/* PC: メニュー */}
        <ul className="hidden lg:flex items-center gap-8 text-[11px] font-medium text-[color:var(--color-ink-soft)]">
          <li><a href="#experience" className="hover:text-[color:var(--color-ink)] transition tracking-[0.1em]">体験の流れ</a></li>
          <li><a href="#record" className="hover:text-[color:var(--color-ink)] transition tracking-[0.1em]">これまでの実績</a></li>
          <li><a href="#event" className="hover:text-[color:var(--color-ink)] transition tracking-[0.1em]">次回イベント</a></li>
          <li><a href="#faq" className="hover:text-[color:var(--color-ink)] transition tracking-[0.1em]">よくある質問</a></li>
        </ul>

        {/* 右端CTA */}
        <div className="flex items-center gap-2">
          <a
            href={APP_URL}
            target="_blank"
            rel="noopener"
            className="hidden lg:inline-flex items-center gap-1.5 text-[11px] font-bold text-[color:var(--color-ink-soft)] px-3 py-2 rounded-full border border-[color:var(--color-ink-hair)] hover:text-[color:var(--color-ink)] hover:border-[color:var(--color-ink)]/25 transition"
          >
            アプリを試す
          </a>
          <a
            href={RESERVE_URL}
            className="inline-flex items-center gap-1 text-[11.5px] lg:text-[12px] font-black text-white px-3.5 lg:px-4 py-2 rounded-full cta-shimmer"
            style={{
              background: 'linear-gradient(90deg, #E55E5E 0%, #D94F4F 50%, #E55E5E 100%)',
              boxShadow: '0 6px 18px -8px rgba(217,79,79,0.6)',
            }}
          >
            予約する
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
              <path d="M5 12h14" /><path d="m13 6 6 6-6 6" />
            </svg>
          </a>
        </div>
      </div>
    </nav>
  );
}
