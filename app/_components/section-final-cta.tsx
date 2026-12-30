import { AgoraLogo } from './agora-logo';
import { ArrowRightIcon } from './icons';
import { BlobBg } from './blob-bg';

const APP_URL = 'https://agora-social-system.vercel.app';

export function SectionFinalCta() {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #FFE59E 0%, #FFAE9A 100%)',
        padding: '112px 0 128px',
      }}
    >
      <BlobBg variant="warm" />

      {/* 背景の大アーチ */}
      <div
        aria-hidden
        className="absolute pointer-events-none"
        style={{
          bottom: '-25%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: 'min(820px, 95vw)',
          height: 'min(820px, 95vw)',
          opacity: 0.08,
        }}
      >
        <AgoraLogo color="#1C140E" />
      </div>

      <div className="relative max-w-3xl mx-auto px-5 lg:px-10 text-center reveal">
        <span className="inline-flex w-16 h-16 lg:w-20 lg:h-20 items-center justify-center mb-6">
          <AgoraLogo color="#1C140E" />
        </span>
        <p className="text-[10.5px] font-black tracking-[0.5em] text-[color:var(--color-ink-meta)] mb-4">
          まずは触ってみよう
        </p>
        <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[56px] leading-[1.18] tracking-[-0.015em] mb-6">
          <span className="brush-underline">今すぐ、</span>はじめられます。
        </h2>
        <p className="text-[13.5px] lg:text-[14.5px] leading-[2] text-[color:var(--color-ink-soft)] max-w-[30rem] mx-auto mb-10">
          登録は無料。会場に行く日が決まる前に、アプリの中を先に触っておけます。
        </p>

        {/* 黒いピル CTA */}
        <a
          href={APP_URL}
          target="_blank"
          rel="noopener"
          className="inline-flex items-center justify-between gap-3 px-6 py-[18px] rounded-full text-white text-[15px] font-black tracking-[0.04em]"
          style={{
            background: '#1C140E',
            boxShadow: '0 22px 50px -14px rgba(28,20,14,0.5)',
            minWidth: 300,
          }}
        >
          <span className="flex items-center gap-3">
            <span
              className="inline-flex items-center justify-center w-10 h-10 rounded-full"
              style={{ background: 'rgba(255,255,255,0.15)' }}
            >
              <AgoraLogo color="#fff" className="w-5 h-5" />
            </span>
            <span className="text-left">
              <span className="block leading-tight">アプリをはじめる</span>
              <span className="block text-[10.5px] font-medium opacity-70 mt-0.5">LINEで1分</span>
            </span>
          </span>
          <ArrowRightIcon size={16} color="#fff" />
        </a>

        <p className="mt-10 text-[11.5px] text-[color:var(--color-ink-soft)] leading-[1.9]">
          登録は完全無料。退会もアプリ内でいつでも可能です。
        </p>
      </div>
    </section>
  );
}
