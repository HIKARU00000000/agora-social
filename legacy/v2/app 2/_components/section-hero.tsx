'use client';

import { useEffect, useState } from 'react';
import { Lottie } from './lottie-player';
import { ArrowRightIcon } from './icons';
import { AgoraLogo } from './agora-logo';

const APP_URL = 'https://agora-social-system.vercel.app';

/**
 * HERO — with/tapple参考のファーストビュー。
 * 左: コピー+2CTA、右: 大きなLottieビジュアル (heroアニメ)。
 * モバイルは縦積み。背景はアプリと同じアゴラグラデーション。
 */
export function SectionHero() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <section
      id="top"
      className="relative overflow-hidden"
      style={{
        minHeight: '100svh',
        background: 'linear-gradient(180deg, #FFE59E 0%, #FFAE9A 55%, #FF9B8E 100%)',
      }}
    >
      {/* 背景の大アーチ */}
      <div
        aria-hidden
        className="absolute pointer-events-none"
        style={{
          top: '6%',
          right: '-14%',
          width: 'min(820px, 85vw)',
          height: 'min(820px, 85vw)',
          opacity: 0.07,
        }}
      >
        <AgoraLogo color="#1C140E" />
      </div>
      <div
        aria-hidden
        className="absolute pointer-events-none"
        style={{
          bottom: '10%',
          left: '-6%',
          width: '340px',
          height: '340px',
          background: 'radial-gradient(circle, rgba(255,229,158,0.6), transparent 70%)',
          filter: 'blur(4px)',
        }}
      />

      <div
        className="relative max-w-6xl mx-auto px-5 lg:px-10 grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-12 items-center"
        style={{ minHeight: '100svh', paddingTop: '18vh', paddingBottom: '10vh' }}
      >
        {/* 左: コピー */}
        <div>
          <p
            className="inline-flex items-center gap-2 text-[10.5px] lg:text-[11px] font-black text-[color:var(--color-ink)] px-3 py-1.5 rounded-full mb-5 lg:mb-6"
            style={{
              background: 'rgba(255,255,255,0.65)',
              backdropFilter: 'blur(6px)',
              letterSpacing: '0.18em',
              animation: 'rise 0.7s 0.1s both',
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#D94F4F' }} />
            REAL MATCHING APP
          </p>
          <h1
            className="font-display text-[42px] leading-[1.12] sm:text-[52px] sm:leading-[1.08] lg:text-[72px] lg:leading-[1.06] tracking-[-0.015em]"
            style={{ animation: 'rise 0.8s 0.25s both' }}
          >
            会ってから、<br />
            <span className="brush-underline">繋がるアプリ。</span>
          </h1>
          <p
            className="mt-6 lg:mt-8 text-[14px] lg:text-[16.5px] leading-[2.05] text-[color:var(--color-ink-soft)] max-w-[32rem]"
            style={{ animation: 'rise 0.8s 0.45s both' }}
          >
            リアルイベントで出会って、話して、気が合えばアプリで繋がる。<br />
            「まず会う」からはじまる、新しいマッチング。
          </p>
          <div
            className="mt-10 lg:mt-12 flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
            style={{ animation: 'rise 0.8s 0.65s both' }}
          >
            <a
              href={APP_URL}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 lg:py-[18px] rounded-full text-white text-[14.5px] lg:text-[15px] font-black tracking-[0.08em] cta-shimmer"
              style={{
                background: 'linear-gradient(90deg, #E55E5E 0%, #D94F4F 50%, #E55E5E 100%)',
                boxShadow: '0 14px 36px -10px rgba(217,79,79,0.55)',
              }}
            >
              アプリを試す
              <ArrowRightIcon size={15} color="#fff" />
            </a>
            <a
              href="#features"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 lg:py-[18px] rounded-full text-[14px] lg:text-[14.5px] font-bold text-[color:var(--color-ink)] bg-white/80 border border-white/60 hover:bg-white transition"
              style={{ backdropFilter: 'blur(8px)' }}
            >
              アプリの中身を見る
            </a>
          </div>
        </div>

        {/* 右: Lottie */}
        <div className="relative flex items-center justify-center min-h-[360px] lg:min-h-[480px]">
          <div
            className="relative w-[320px] lg:w-[440px] max-w-full aspect-square"
            style={{ animation: 'rise 1s 0.4s both' }}
          >
            {mounted && (
              <Lottie
                src="/onboarding/lottie/hero.json"
                loop
                autoplay
                style={{ width: '100%', height: '100%' }}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
