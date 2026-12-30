'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { AgoraLogo, AgoraTypeLogo } from './agora-logo';
import { ArrowRightIcon } from './icons';

const APP_URL = 'https://agora-social-system.vercel.app';

/** 上部固定ナビ。スクロール時にバックドロップをかける。 */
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
        <Link href="/" className="flex items-center gap-2">
          <span className="inline-flex items-center justify-center w-7 h-7 lg:w-8 lg:h-8">
            <AgoraLogo color="#1C140E" />
          </span>
          <AgoraTypeLogo className="text-[13px] lg:text-[15px]" />
        </Link>

        <ul className="hidden lg:flex items-center gap-7 text-[11px] font-medium text-[color:var(--color-ink-soft)]">
          <li><a href="#reasons" className="hover:text-[color:var(--color-ink)] transition tracking-[0.1em]">選ばれる理由</a></li>
          <li><a href="#features" className="hover:text-[color:var(--color-ink)] transition tracking-[0.1em]">機能</a></li>
          <li><a href="#steps" className="hover:text-[color:var(--color-ink)] transition tracking-[0.1em]">使い方</a></li>
          <li><a href="#safety" className="hover:text-[color:var(--color-ink)] transition tracking-[0.1em]">安心・安全</a></li>
          <li><a href="#faq" className="hover:text-[color:var(--color-ink)] transition tracking-[0.1em]">よくある質問</a></li>
        </ul>

        <a
          href={APP_URL}
          target="_blank"
          rel="noopener"
          className="inline-flex items-center gap-1 text-[11.5px] lg:text-[12px] font-black text-white px-3.5 lg:px-4 py-2 rounded-full cta-shimmer"
          style={{
            background: 'linear-gradient(90deg, #E55E5E 0%, #D94F4F 50%, #E55E5E 100%)',
            boxShadow: '0 6px 18px -8px rgba(217,79,79,0.6)',
          }}
        >
          アプリを試す
          <ArrowRightIcon size={11} color="#fff" />
        </a>
      </div>
    </nav>
  );
}
