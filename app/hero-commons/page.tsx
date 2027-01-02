'use client';

/**
 * 参考プレビュー: COMMONS (commons.onelike.jp) 風 HERO。
 * 本番 HERO は触らず、/hero-commons URL でのみ見られる。
 *
 * 差分は「背景だけ」:
 * - 元のサンセットグラデ → 開催の雰囲気動画 (event-vibes.mp4)
 * - 可読性のためにウォームなオーバーレイを重ねる
 * テキスト・CTA・装飾は本番 HERO (section-hero.tsx) 完全踏襲。
 */

import { AgoraLogo } from '@/app/_components/agora-logo';
import { ArrowRightIcon } from '@/app/_components/icons';

const APP_URL = 'https://agora-social-system.vercel.app';
const VENUES_URL = `${APP_URL}/venues`;

export default function HeroCommonsPage() {
  return (
    <section
      id="top"
      className="relative overflow-hidden"
      style={{
        minHeight: '100svh',
        background: '#1C140E',
      }}
    >
      {/* 背景動画 */}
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
          zIndex: 0,
        }}
      />

      {/* ウォームオーバーレイ — サンセットトーンを保ちつつ、本番 HERO の黒文字が読めるようにする */}
      <div
        aria-hidden
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(255,229,158,0.78) 0%, rgba(255,205,178,0.72) 45%, rgba(255,174,154,0.75) 75%, rgba(255,155,142,0.82) 100%)',
          zIndex: 1,
        }}
      />

      {/* 星屑装飾 */}
      <Sparkle style={{ top: '18%', left: '12%' }} size={14} delay="0s" />
      <Sparkle style={{ top: '30%', right: '16%' }} size={11} delay="0.6s" />
      <Sparkle style={{ top: '48%', left: '18%' }} size={9} delay="1.2s" />
      <Sparkle style={{ top: '58%', right: '12%' }} size={13} delay="0.3s" />
      <Sparkle style={{ bottom: '22%', left: '24%' }} size={10} delay="1.6s" />

      <div
        className="relative mx-auto flex flex-col items-center text-center px-6"
        style={{
          minHeight: '100svh',
          paddingTop: '16vh',
          paddingBottom: '8vh',
          maxWidth: 440,
          zIndex: 2,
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

        {/* 大きなタイトル */}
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

        {/* サブタイトル */}
        <p
          style={{
            marginTop: 22,
            fontSize: 14,
            lineHeight: 1.95,
            fontWeight: 500,
            color: 'var(--color-ink-soft)',
            maxWidth: '26rem',
            animation: 'rise 0.8s 0.45s both',
          }}
        >
          リアルイベントで出会って、話して、
          <br />
          気が合えばアプリで繋がる。
        </p>

        {/* CTA 2 つ */}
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

        {/* フッター注記 */}
        <p
          style={{
            marginTop: 'auto',
            paddingTop: 36,
            fontSize: 11,
            color: 'var(--color-ink-meta)',
            fontWeight: 500,
          }}
        >
          本サービスは 18 歳以上 (高校生を除く) のみ利用可能です。
        </p>
      </div>
    </section>
  );
}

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
