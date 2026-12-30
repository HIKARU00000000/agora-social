'use client';

import { useEffect, useState } from 'react';
import { AgoraLogo } from './agora-logo';
import { ArrowRightIcon, MapPinIcon } from './icons';
import { Lottie } from './lottie-player';
import { BlobBg } from './blob-bg';

const APP_URL = 'https://agora-social-system.vercel.app';
const VENUES_URL = `${APP_URL}/venues`;

/**
 * HERO。アプリ本体と同じピーチグラデーション + 円形ぼかし装飾。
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
      <BlobBg variant="warm" />

      {/* 右上の大アーチシルエット */}
      <div
        aria-hidden
        className="absolute pointer-events-none"
        style={{
          top: '4%',
          right: '-18%',
          width: 'min(900px, 90vw)',
          height: 'min(900px, 90vw)',
          opacity: 0.07,
          zIndex: 1,
        }}
      >
        <AgoraLogo color="#1C140E" />
      </div>

      <div
        className="relative max-w-6xl mx-auto px-5 lg:px-10 grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-12 items-center"
        style={{ minHeight: '100svh', paddingTop: '16vh', paddingBottom: '8vh', zIndex: 2 }}
      >
        {/* 左: ロゴ・コピー・CTA */}
        <div>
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
            {/* メインCTA: 黒いピル型 (アプリの「自分のQRコードを表示」と同じ構造) */}
            <a
              href={APP_URL}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center justify-between gap-3 px-6 py-[16px] rounded-full text-white text-[14.5px] font-black tracking-[0.04em]"
              style={{
                background: '#1C140E',
                boxShadow: '0 18px 40px -14px rgba(28,20,14,0.5)',
                minWidth: 260,
              }}
            >
              <span className="flex items-center gap-3">
                <span
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full"
                  style={{ background: 'rgba(255,255,255,0.15)' }}
                >
                  <AgoraLogo color="#fff" className="w-4 h-4" />
                </span>
                <span className="text-left">
                  <span className="block leading-tight">アプリをはじめる</span>
                  <span className="block text-[10.5px] font-medium opacity-70 mt-0.5">LINEで1分</span>
                </span>
              </span>
              <ArrowRightIcon size={16} color="#fff" />
            </a>

            {/* サブCTA: 白いピル + 赤丸矢印 (アプリの「詳細を見る」と同じ) */}
            <a
              href={VENUES_URL}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center justify-between gap-3 px-6 py-[16px] rounded-full text-[14px] font-black text-[color:var(--color-ink)] bg-white"
              style={{
                boxShadow: '0 10px 28px -14px rgba(28,20,14,0.3), 0 0 0 1px rgba(28,20,14,0.04)',
              }}
            >
              <span className="flex items-center gap-2">
                <MapPinIcon size={16} />
                <span>会場を見る</span>
              </span>
              <span
                className="inline-flex items-center justify-center w-7 h-7 rounded-full"
                style={{ background: '#D94F4F', color: '#fff' }}
              >
                <ArrowRightIcon size={12} color="#fff" />
              </span>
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
