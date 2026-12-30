'use client';

import { useEffect, useState } from 'react';
import { AgoraLogo } from './agora-logo';
import { ArrowRightIcon, MapPinIcon } from './icons';
import { Lottie } from './lottie-player';

const APP_URL = 'https://agora-social-system.vercel.app';
const VENUES_URL = `${APP_URL}/venues`;

/**
 * HERO。アプリ本体と同じ配色・ロゴ。装飾は E21 アーチの大型シルエットのみ。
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
      {/* 大アーチ背景 */}
      <div
        aria-hidden
        className="absolute pointer-events-none"
        style={{
          top: '4%',
          right: '-18%',
          width: 'min(900px, 90vw)',
          height: 'min(900px, 90vw)',
          opacity: 0.09,
        }}
      >
        <AgoraLogo color="#1C140E" />
      </div>
      <div
        aria-hidden
        className="absolute pointer-events-none"
        style={{
          bottom: '-6%',
          left: '-8%',
          width: '380px',
          height: '380px',
          background: 'radial-gradient(circle, rgba(255,229,158,0.6), transparent 70%)',
          filter: 'blur(4px)',
        }}
      />

      <div
        className="relative max-w-6xl mx-auto px-5 lg:px-10 grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-12 items-center"
        style={{ minHeight: '100svh', paddingTop: '16vh', paddingBottom: '8vh' }}
      >
        {/* 左: コピー + CTA */}
        <div>
          {/* アプリロゴ (アプリと同じE21) */}
          <div
            className="inline-flex items-center gap-3 mb-6 lg:mb-8"
            style={{ animation: 'rise 0.7s 0.05s both' }}
          >
            <span className="inline-flex w-14 h-14 lg:w-16 lg:h-16 items-center justify-center">
              <AgoraLogo color="#1C140E" />
            </span>
            <span
              className="font-serif font-semibold text-[32px] lg:text-[42px] leading-none"
              style={{ letterSpacing: '0.18em' }}
            >
              AGORA
            </span>
          </div>

          <h1
            className="font-display text-[38px] leading-[1.18] sm:text-[46px] sm:leading-[1.14] lg:text-[64px] lg:leading-[1.08] tracking-[-0.015em]"
            style={{ animation: 'rise 0.8s 0.2s both' }}
          >
            会ってから、<br />
            <span className="brush-underline">繋がるアプリ。</span>
          </h1>
          <p
            className="mt-6 lg:mt-7 text-[14px] lg:text-[16.5px] leading-[2.05] text-[color:var(--color-ink-soft)] max-w-[32rem]"
            style={{ animation: 'rise 0.8s 0.4s both' }}
          >
            リアルイベントで出会って、話して、気が合えばアプリで繋がる。<br />
            「まず会う」からはじまる、新しいマッチング。
          </p>

          <div
            className="mt-10 lg:mt-12 flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
            style={{ animation: 'rise 0.8s 0.6s both' }}
          >
            <a
              href={APP_URL}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center justify-center gap-2 px-8 py-[18px] rounded-full text-white text-[15px] font-black tracking-[0.08em] cta-shimmer"
              style={{
                background: 'linear-gradient(90deg, #E55E5E 0%, #D94F4F 50%, #E55E5E 100%)',
                boxShadow: '0 16px 40px -10px rgba(217,79,79,0.55)',
              }}
            >
              アプリをはじめる
              <ArrowRightIcon size={15} color="#fff" />
            </a>
            <a
              href={VENUES_URL}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center justify-center gap-2 px-7 py-[18px] rounded-full text-[14.5px] font-bold text-[color:var(--color-ink)] bg-white/80 border border-white/60 hover:bg-white transition"
              style={{ backdropFilter: 'blur(8px)' }}
            >
              <MapPinIcon size={16} />
              会場を見る
            </a>
          </div>
        </div>

        {/* 右: Lottie ヒーロー */}
        <div className="relative flex items-center justify-center min-h-[320px] lg:min-h-[480px]">
          <div
            className="relative w-[320px] lg:w-[440px] max-w-full aspect-square"
            style={{ animation: 'rise 1.1s 0.3s both' }}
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
