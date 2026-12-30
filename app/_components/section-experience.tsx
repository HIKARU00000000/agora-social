'use client';

import { useEffect, useRef, useState } from 'react';
import { Lottie } from './lottie-player';

/**
 * 体験の流れ — アプリのオンボスライドをサイトに移植。
 * 5枚のスライド (reality / qr / profile / match / referral) を縦積みで、
 * 各セクションはビューポートに入った時にLottieが再生される。
 * 背景グラデはアプリのオンボと同じ配色。
 */
type Slide = {
  key: string;
  eyebrow: string;
  title: React.ReactNode;
  subtitle: string;
  note?: string;
  bgGradient: string;
  lottieSrc: string;
};

const SLIDES: Slide[] = [
  {
    key: 'reality',
    eyebrow: '01 · PARTICIPATE',
    title: (
      <>
        まずは気になる会場に、<br />
        参加しよう。
      </>
    ),
    subtitle: '同世代と気軽に交流して、ゆるやかに仲良くなる。',
    bgGradient: 'linear-gradient(180deg, #FFE8CC 0%, #FFCFA8 70%, #FFB89A 100%)',
    lottieSrc: '/onboarding/lottie/reality.json',
  },
  {
    key: 'qr',
    eyebrow: '02 · CONNECT',
    title: (
      <>
        対面で話した相手と、<br />
        その場で繋がる。
      </>
    ),
    subtitle: 'QRを読み取って、プロフィールをその場で交換。',
    bgGradient: 'linear-gradient(180deg, #FFECC7 0%, #FFCDB2 70%, #FFB5A3 100%)',
    lottieSrc: '/onboarding/lottie/qr.json',
  },
  {
    key: 'profile',
    eyebrow: '03 · REMEMBER',
    title: (
      <>
        もう一度話したい人に、<br />
        いいねを送ろう。
      </>
    ),
    subtitle: '交換した人は一覧に残る。見返して仲良くなりたい人へ。',
    bgGradient: 'linear-gradient(180deg, #FFDCE4 0%, #FFCDB2 70%, #FFBFA3 100%)',
    lottieSrc: '/onboarding/lottie/profile.json',
  },
  {
    key: 'match',
    eyebrow: '04 · MATCH',
    title: <>マッチ成立で連絡先を交換。</>,
    subtitle: '1度会って話した人だから、気軽に仲良くなれる。',
    note: '※ アプリ内にチャット機能はありません。',
    bgGradient: 'linear-gradient(180deg, #FFE8D4 0%, #FFCDB2 70%, #FFB5A3 100%)',
    lottieSrc: '/onboarding/lottie/match.json',
  },
  {
    key: 'referral',
    eyebrow: '05 · ENJOY MORE',
    title: <>使うほど、楽しくなる。</>,
    subtitle: 'ミッション達成で特典。おでかけ機能で友達の輪が広がる。',
    note: '※ おでかけ機能は近日リリース予定です。',
    bgGradient: 'linear-gradient(180deg, #FFEDD4 0%, #FFD4B8 70%, #FFBFA3 100%)',
    lottieSrc: '/onboarding/lottie/referral.json',
  },
];

export function SectionExperience() {
  return (
    <section id="experience" className="relative">
      {/* セクション見出し (最初のスライドへの導入) */}
      <div
        className="relative overflow-hidden"
        style={{
          background: 'linear-gradient(180deg, #FFCDB2 0%, #FFE8CC 100%)',
          padding: '96px 0 72px',
        }}
      >
        <div className="max-w-5xl mx-auto px-6 lg:px-10 text-center reveal">
          <p className="text-[10px] font-black tracking-[0.45em] text-[color:var(--color-ink-meta)] mb-3">
            ─ アプリでできること ─
          </p>
          <h2 className="font-display text-[32px] lg:text-[48px] leading-[1.18] tracking-[-0.01em]">
            参加してから、<br />
            <span className="brush-underline">繋がるまで。</span>
          </h2>
          <p className="mt-5 text-[13px] lg:text-[14px] leading-[2] text-[color:var(--color-ink-soft)] max-w-[30rem] mx-auto">
            実際のアプリ画面を見ながら、5つのステップで体験をご紹介します。
          </p>
        </div>
      </div>

      {/* スライド5枚 */}
      {SLIDES.map((s, i) => (
        <SlideSection key={s.key} slide={s} index={i} />
      ))}
    </section>
  );
}

function SlideSection({ slide, index }: { slide: Slide; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const reverse = index % 2 === 1;

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(true);
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="relative overflow-hidden"
      style={{
        background: slide.bgGradient,
        padding: '72px 0 88px',
      }}
    >
      {/* 背景の装飾 */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(500px 240px at 0% 0%, rgba(255,255,255,0.4), transparent 60%), radial-gradient(400px 200px at 100% 100%, rgba(217,79,79,0.08), transparent 60%)',
        }}
      />

      <div
        className={`relative max-w-5xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center`}
      >
        {/* ビジュアル (Lottie) */}
        <div className={`${reverse ? 'lg:order-2' : ''} flex items-center justify-center`}>
          <div
            className="relative"
            style={{
              width: '100%',
              maxWidth: 420,
              aspectRatio: '1 / 1',
              borderRadius: 28,
              overflow: 'hidden',
              background: 'rgba(255,255,255,0.3)',
              backdropFilter: 'blur(8px)',
              boxShadow:
                '0 24px 60px -24px rgba(28,20,14,0.3), 0 0 0 1px rgba(255,255,255,0.4) inset',
              animation: active ? 'rise 0.8s 0.15s both' : 'none',
            }}
          >
            {active && (
              <Lottie
                src={slide.lottieSrc}
                loop
                autoplay
                style={{ width: '100%', height: '100%' }}
              />
            )}
          </div>
        </div>

        {/* テキスト */}
        <div className={`${reverse ? 'lg:order-1' : ''}`}>
          <p
            className="text-[10px] lg:text-[11px] font-black text-[color:var(--color-ink-meta)] mb-4"
            style={{ letterSpacing: '0.4em', animation: active ? 'rise 0.6s 0.1s both' : 'none' }}
          >
            {slide.eyebrow}
          </p>
          <h3
            className="font-display text-[26px] sm:text-[32px] lg:text-[40px] leading-[1.28] tracking-[-0.01em] mb-5 lg:mb-6"
            style={{ animation: active ? 'rise 0.7s 0.25s both' : 'none' }}
          >
            {slide.title}
          </h3>
          <p
            className="text-[13.5px] lg:text-[15px] leading-[2] text-[color:var(--color-ink-soft)] max-w-[28rem]"
            style={{ animation: active ? 'rise 0.7s 0.4s both' : 'none' }}
          >
            {slide.subtitle}
          </p>
          {slide.note && (
            <p
              className="mt-3 text-[11.5px] lg:text-[12px] text-[color:var(--color-ink-meta)]"
              style={{ animation: active ? 'rise 0.7s 0.55s both' : 'none' }}
            >
              {slide.note}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
