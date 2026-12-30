import { ArrowRightIcon } from './icons';
import { AgoraLogo } from './agora-logo';

const APP_URL = 'https://agora-social-system.vercel.app';

/**
 * 最終CTA — with/tappleの「今すぐはじめる」最終ブロックを踏襲。
 * 背景を落ち着いた暗色にして、CTAを強烈に浮かせる。
 */
export function SectionFinalCta() {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #FFE59E 0%, #FFAE9A 100%)',
        padding: '112px 0 128px',
      }}
    >
      {/* 背景の大アーチ */}
      <div
        aria-hidden
        className="absolute pointer-events-none"
        style={{
          bottom: '-20%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: 'min(820px, 95vw)',
          height: 'min(820px, 95vw)',
          opacity: 0.07,
        }}
      >
        <AgoraLogo color="#1C140E" />
      </div>

      <div className="relative max-w-3xl mx-auto px-5 lg:px-10 text-center reveal">
        <p className="text-[10px] font-black tracking-[0.5em] text-[color:var(--color-ink-meta)] mb-4">
          ─ まずは触ってみよう ─
        </p>
        <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[54px] leading-[1.18] tracking-[-0.01em] mb-6">
          <span className="brush-underline">今すぐ、</span>はじめられます。
        </h2>
        <p className="text-[13.5px] lg:text-[14.5px] leading-[2] text-[color:var(--color-ink-soft)] max-w-[30rem] mx-auto mb-10">
          LINE で1分で登録完了。参加するイベントが決まる前に、アプリの中を触っておけます。
        </p>

        <a
          href={APP_URL}
          target="_blank"
          rel="noopener"
          className="inline-flex items-center justify-center gap-2 px-10 py-5 rounded-full text-white text-[15px] font-black tracking-[0.08em] cta-shimmer"
          style={{
            background: 'linear-gradient(90deg, #E55E5E 0%, #D94F4F 50%, #E55E5E 100%)',
            boxShadow: '0 20px 50px -14px rgba(217,79,79,0.6)',
          }}
        >
          アプリを試す
          <ArrowRightIcon size={15} color="#fff" />
        </a>

        <p className="mt-10 text-[11.5px] text-[color:var(--color-ink-soft)] leading-[1.9]">
          登録は完全無料。退会もアプリ内でいつでも可能です。
        </p>
      </div>
    </section>
  );
}
