'use client';

import { useEffect, useRef, useState } from 'react';
import { AgoraLogo } from './agora-logo';
import { ArrowRightIcon } from './icons';

const APP_URL = 'https://agora-social-system.vercel.app';
const VENUES_URL = `${APP_URL}/venues`;

/**
 * HERO — アプリ本体(agora-social-system)の起動画面と同じ構造。
 * 背景は開催の雰囲気動画 + ウォームオーバーレイ (サンセットトーン維持で本文は黒文字のまま可読)
 * - 中央寄せ縦積み
 * - 大きな n シルエット (E21 ロゴ)
 * - 小さな「A G O R A」eyebrow
 * - 大きな 2 行タイトル
 * - 薄いサブテキスト
 * - CTA ピル 2 つ (黒 + 白)
 * - 周りに星 (sparkle) 装飾
 */
export function SectionHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [heroInView, setHeroInView] = useState(true);

  /* HERO が画面外に出たら固定動画を DOM 上は残したまま display:none に近い状態にして
     引っ張られる動きゼロ + 次セクションが滑らかに被せられるようにする。 */
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setHeroInView(entry.isIntersecting),
      /* 下端を 80px 拡張して HERO を過ぎた後も少しの間、動画を見せ続ける。
         contrast 上部の透過領域で動画を視認できるようにするため。 */
      { threshold: 0, rootMargin: '0px 0px 80px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative"
      style={{ minHeight: '100svh' }}
    >
      {/* 背景動画 — position: fixed でビューポート完全固定 (commons方式の引っ張り感ゼロ) */}
      <div
        aria-hidden
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          height: '100svh',
          width: '100vw',
          overflow: 'hidden',
          zIndex: 0,
          visibility: heroInView ? 'visible' : 'hidden',
          pointerEvents: 'none',
        }}
      >
        <video
          src="/videos/event-vibes.mp4"
          poster="/videos/event-vibes-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />

        {/* ウォームオーバーレイ — 可読性を上げるために濃度アップ */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(255,229,158,0.88) 0%, rgba(255,205,178,0.85) 45%, rgba(255,174,154,0.88) 75%, rgba(255,155,142,0.92) 100%)',
          }}
        />

        {/* 星屑装飾 (アプリと同じ) — 動画と一緒にstickyする */}
        <Sparkle style={{ top: '18%', left: '12%' }} size={14} delay="0s" />
        <Sparkle style={{ top: '30%', right: '16%' }} size={11} delay="0.6s" />
        <Sparkle style={{ top: '48%', left: '18%' }} size={9} delay="1.2s" />
        <Sparkle style={{ top: '58%', right: '12%' }} size={13} delay="0.3s" />
        <Sparkle style={{ bottom: '22%', left: '24%' }} size={10} delay="1.6s" />
      </div>

      <div
        className="relative mx-auto flex flex-col items-center text-center px-6"
        style={{
          minHeight: '100svh',
          paddingTop: '16vh',
          paddingBottom: '8vh',
          maxWidth: 440,
          zIndex: 3,
        }}
      >
        {/* 大きな n */}
        <div
          style={{
            width: 'clamp(104px, 28vw, 140px)',
            height: 'clamp(104px, 28vw, 140px)',
            animation: 'rise 0.8s 0.05s both, float-y 5.5s ease-in-out infinite 0.8s',
          }}
        >
          <AgoraLogo color="#1C140E" />
        </div>

        {/* eyebrow */}
        <p
          style={{
            marginTop: 24,
            marginBottom: 14,
            fontSize: 10.5,
            fontWeight: 900,
            letterSpacing: '0.4em',
            color: 'var(--color-ink-meta)',
            animation: 'rise 0.8s 0.2s both',
          }}
        >
          A G O R A
        </p>

        {/* 大きなタイトル (アプリの「リアルマッチングアプリ」と同じ階層) */}
        <h1
          className="font-display whitespace-nowrap"
          style={{
            fontSize: 'clamp(28px, 7.6vw, 48px)',
            lineHeight: 1.1,
            letterSpacing: '-0.02em',
            color: 'var(--color-ink)',
            animation: 'rise 0.8s 0.3s both',
          }}
        >
          <span className="brush-underline">リアルマッチングアプリ</span>
        </h1>

        {/* サブタイトル (アプリの「画面越しじゃない、…」と同じ階層) */}
        <p
          style={{
            marginTop: 22,
            fontSize: 14,
            lineHeight: 1.95,
            fontWeight: 600,
            color: 'rgba(28,20,14,0.8)',
            maxWidth: '26rem',
            animation: 'rise 0.8s 0.45s both',
          }}
        >
          リアルイベントで出会って、話して、
          <br />
          気が合えばアプリで繋がる。
        </p>

        {/* CTA 2 つ (アプリの「新規登録」「ログイン」と同じ配置) */}
        <div
          style={{
            marginTop: 40,
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
            width: '100%',
            maxWidth: 340,
            animation: 'rise 0.8s 0.6s both',
          }}
        >
          <a
            href={APP_URL}
            target="_blank"
            rel="noopener"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 10,
              background: '#1C140E',
              color: '#fff',
              padding: '18px 28px',
              borderRadius: 999,
              fontSize: 15,
              fontWeight: 900,
              letterSpacing: '0.04em',
              boxShadow: '0 18px 40px -14px rgba(28,20,14,0.55)',
            }}
          >
            アプリをはじめる
            <ArrowRightIcon size={16} color="#fff" />
          </a>
          <a
            href={VENUES_URL}
            target="_blank"
            rel="noopener"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: '#fff',
              color: 'var(--color-ink)',
              padding: '16px 28px',
              borderRadius: 999,
              fontSize: 13.5,
              fontWeight: 900,
              boxShadow: '0 10px 24px -14px rgba(28,20,14,0.25)',
            }}
          >
            会場・開催情報を見る
          </a>
        </div>

        {/* フッター注記 — CTA 直下に詰めて配置、他要素と同じ rise アニメ */}
        <p
          style={{
            marginTop: 18,
            fontSize: 11,
            color: 'rgba(28,20,14,0.65)',
            fontWeight: 600,
            animation: 'rise 0.8s 0.7s both',
          }}
        >
          ※ 本サービスは 18 歳以上 (高校生を除く) のみ利用可能です。
        </p>
      </div>
    </section>
  );
}

/** アプリと同じ星屑装飾 */
function Sparkle({
  style,
  size = 10,
  delay = '0s',
}: {
  style: React.CSSProperties;
  size?: number;
  delay?: string;
}) {
  return (
    <span
      aria-hidden
      style={{
        position: 'absolute',
        width: size,
        height: size,
        animation: `fade 3s ease-in-out ${delay} infinite alternate`,
        opacity: 0.55,
        zIndex: 2,
        ...style,
      }}
    >
      <svg viewBox="0 0 24 24" fill="#1C140E" opacity="0.5">
        <path d="M12 2 L13 10 L21 11 L13 12.5 L12 21 L11 12.5 L3 11 L11 10 Z" />
      </svg>
    </span>
  );
}
