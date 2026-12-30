import { AgoraLogo } from './agora-logo';

const APP_URL = 'https://agora-social-system.vercel.app';

/**
 * HERO — サイトのファーストビュー。
 * - 背景はアプリ本体と同じゴールド→コーラルのアゴラグラデーション
 * - 大型ロゴ(E21) の装飾を背景にうっすら
 * - メインコピー + サブコピー + 2つのCTA
 */
export function SectionHero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden"
      style={{
        minHeight: '100svh',
        background: 'linear-gradient(180deg, #FFE59E 0%, #FFAE9A 55%, #FF9B8E 100%)',
      }}
    >
      {/* 背景の大アーチ (ロゴのシルエット) */}
      <div
        aria-hidden
        className="absolute pointer-events-none"
        style={{
          top: '8%',
          right: '-12%',
          width: 'min(900px, 85vw)',
          height: 'min(900px, 85vw)',
          opacity: 0.08,
          animation: 'drift 14s ease-in-out infinite',
        }}
      >
        <AgoraLogo color="#1C140E" />
      </div>
      {/* 左下の装飾ソフト */}
      <div
        aria-hidden
        className="absolute pointer-events-none"
        style={{
          bottom: '12%',
          left: '-6%',
          width: '320px',
          height: '320px',
          background: 'radial-gradient(circle, rgba(255,229,158,0.55), transparent 70%)',
          filter: 'blur(4px)',
        }}
      />
      <div
        aria-hidden
        className="absolute pointer-events-none"
        style={{
          top: '36%',
          left: '12%',
          width: '140px',
          height: '140px',
          background: 'radial-gradient(circle, rgba(217,79,79,0.18), transparent 70%)',
          filter: 'blur(6px)',
          animation: 'float-y 5s ease-in-out infinite',
        }}
      />

      {/* コンテンツ */}
      <div
        className="relative max-w-5xl mx-auto px-6 lg:px-10 flex flex-col"
        style={{ minHeight: '100svh', paddingTop: '22vh', paddingBottom: '12vh' }}
      >
        {/* メインコピー */}
        <h1
          className="font-display text-[40px] leading-[1.18] sm:text-[48px] sm:leading-[1.16] lg:text-[72px] lg:leading-[1.08] tracking-[-0.01em] anim-rise-slow"
          style={{ animationDelay: '0.1s' }}
        >
          友達が増える、<br className="lg:hidden" />
          <span className="brush-underline">飲み会。</span>
        </h1>

        {/* サブ */}
        <p
          className="mt-6 lg:mt-7 text-[13.5px] lg:text-[16px] leading-[2] lg:leading-[2.1] text-[color:var(--color-ink-soft)] max-w-[32rem] anim-rise-slow"
          style={{ animationDelay: '0.3s' }}
        >
          名古屋・大須の隠れ家カフェに集まって、<br />
          顔を見て話してから、気が合えばアプリで繋がる。<br />
          <span className="text-[color:var(--color-ink)] font-bold">「まず会う」ところから始まる</span>
          リアルマッチング。
        </p>

        {/* CTA 2つ */}
        <div
          className="mt-10 lg:mt-12 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 anim-rise-slow"
          style={{ animationDelay: '0.5s' }}
        >
          <a
            href="#event"
            className="relative inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-white text-[14px] font-black tracking-[0.1em] cta-shimmer"
            style={{
              background: 'linear-gradient(90deg, #E55E5E 0%, #D94F4F 50%, #E55E5E 100%)',
              boxShadow: '0 12px 30px -10px rgba(217,79,79,0.5)',
            }}
          >
            次回イベントを予約
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round">
              <path d="M5 12h14" /><path d="m13 6 6 6-6 6" />
            </svg>
          </a>
          <a
            href={APP_URL}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full text-[13.5px] font-bold text-[color:var(--color-ink)] bg-white/70 border border-[color:var(--color-ink-hair)] hover:bg-white transition"
            style={{ backdropFilter: 'blur(8px)' }}
          >
            まずアプリを触ってみる
          </a>
        </div>

        {/* スクロールヒント (PCのみ目立たせる) */}
        <div
          aria-hidden
          className="hidden lg:flex absolute left-10 bottom-10 flex-col items-center gap-2 text-[color:var(--color-ink-meta)]"
        >
          <span className="text-[9.5px] font-bold" style={{ letterSpacing: '0.45em' }}>SCROLL</span>
          <span className="w-px h-10 bg-current" style={{ animation: 'float-y 2s ease-in-out infinite' }} />
        </div>
      </div>
    </section>
  );
}
