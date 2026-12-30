'use client';

import { useEffect, useRef, useState } from 'react';
import { Lottie } from './lottie-player';
import { PhoneFrame } from './phone-frame';

/**
 * アプリで何ができるか — with/tappleの「詳細機能解説」を踏襲。
 * 1機能につき 1セクション ×4 で縦積み。
 * ビジュアル: 2つは実アプリiframe (PhoneFrame)、2つは Lottieで動きを見せる。
 * アプリの自作イラストは一切使わず、素材は全てアプリ由来。
 */
type Feature = {
  key: string;
  eyebrow: string;
  title: React.ReactNode;
  body: string;
  bg: string;
  visual: 'phone' | 'lottie';
  phoneRoute?: string;
  phoneLabel?: string;
  lottieSrc?: string;
};

const FEATURES: Feature[] = [
  {
    key: 'mypage',
    eyebrow: '機能 01',
    title: <>すべての活動が、<br />ひと画面に。</>,
    body: 'QR、交換した人、マッチした人、これまでの実績まで。アプリを開けばすぐに全部が見えて、迷うポイントがありません。',
    bg: 'linear-gradient(180deg, #FFE8CC 0%, #FFCFA8 100%)',
    visual: 'phone',
    phoneRoute: '/mypage?preview=1',
    phoneLabel: 'ホーム画面 (マイページ)',
  },
  {
    key: 'profile',
    eyebrow: '機能 02',
    title: <>お互いの人柄を、<br />深く知れる。</>,
    body: 'MBTI、趣味、仕事、出身地、価値観。会って話したあとに読み返して、「もっと話したい人」を自分のペースで選べます。',
    bg: 'linear-gradient(180deg, #FFCDB2 0%, #FFD3DE 100%)',
    visual: 'phone',
    phoneRoute: '/profile/preview-other?preview=1',
    phoneLabel: '相手のプロフィール詳細',
  },
  {
    key: 'qr',
    eyebrow: '機能 03',
    title: <>QRかざすだけで、<br />交換が完了。</>,
    body: 'ID検索もフォロー申請も不要。目の前の人のQRを読み取ると、プロフィール閲覧と「いいね」のやり取りが即座にはじまります。',
    bg: 'linear-gradient(180deg, #FFECC7 0%, #FFCDB2 100%)',
    visual: 'lottie',
    lottieSrc: '/onboarding/lottie/qr.json',
  },
  {
    key: 'match',
    eyebrow: '機能 04',
    title: <>両想いの瞬間だけ、<br />連絡先が開く。</>,
    body: 'お互いにいいねを送ったときだけマッチ成立。LINE や Instagram の ID はそこで初めてお互いに公開されます。',
    bg: 'linear-gradient(180deg, #FFE8D4 0%, #FFCDB2 100%)',
    visual: 'lottie',
    lottieSrc: '/onboarding/lottie/match.json',
  },
];

export function SectionFeatures() {
  return (
    <section id="features" className="relative">
      <div
        className="relative overflow-hidden"
        style={{
          background: 'linear-gradient(180deg, #FFF3E0 0%, #FFE8CC 100%)',
          padding: '96px 0 72px',
        }}
      >
        <div className="relative max-w-5xl mx-auto px-5 lg:px-10 text-center reveal">
          <p className="text-[10px] font-black tracking-[0.45em] text-[color:var(--color-ink-meta)] mb-3">
            ─ アプリで何ができるか ─
          </p>
          <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[46px] leading-[1.22] tracking-[-0.01em]">
            触る前に、<br />
            <span className="brush-underline">中身をお見せします。</span>
          </h2>
          <p className="mt-5 text-[13px] lg:text-[14px] leading-[2] text-[color:var(--color-ink-soft)] max-w-[30rem] mx-auto">
            4つの主要機能を、実際のアプリ画面そのままで。
          </p>
        </div>
      </div>

      {FEATURES.map((f, i) => (
        <FeatureRow key={f.key} feature={f} index={i} />
      ))}
    </section>
  );
}

function FeatureRow({ feature, index }: { feature: Feature; index: number }) {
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
          if (e.isIntersecting) {
            setActive(true);
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="relative overflow-hidden"
      style={{ background: feature.bg, padding: '72px 0 88px' }}
    >
      <div
        className="relative max-w-5xl mx-auto px-5 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center"
      >
        {/* ビジュアル */}
        <div className={`flex items-center justify-center ${reverse ? 'lg:order-2' : ''}`}>
          {feature.visual === 'phone' && feature.phoneRoute && (
            <PhoneFrame route={feature.phoneRoute} label={feature.phoneLabel || ''} />
          )}
          {feature.visual === 'lottie' && feature.lottieSrc && (
            <div
              className="relative w-[85%] max-w-[380px] aspect-square rounded-[28px] overflow-hidden"
              style={{
                background: 'rgba(255,255,255,0.35)',
                backdropFilter: 'blur(8px)',
                boxShadow:
                  '0 24px 60px -24px rgba(28,20,14,0.3), 0 0 0 1px rgba(255,255,255,0.45) inset',
              }}
            >
              {active && (
                <Lottie
                  src={feature.lottieSrc}
                  loop
                  autoplay
                  style={{ width: '100%', height: '100%' }}
                />
              )}
            </div>
          )}
        </div>

        {/* テキスト */}
        <div className={`${reverse ? 'lg:order-1' : ''}`}>
          <p className="text-[10px] lg:text-[11px] font-black tracking-[0.4em] text-[color:var(--color-ink-meta)] mb-4">
            {feature.eyebrow}
          </p>
          <h3 className="font-display text-[26px] sm:text-[32px] lg:text-[40px] leading-[1.28] tracking-[-0.01em] mb-5 lg:mb-6">
            {feature.title}
          </h3>
          <p className="text-[13.5px] lg:text-[15px] leading-[2] text-[color:var(--color-ink-soft)] max-w-[30rem]">
            {feature.body}
          </p>
        </div>
      </div>
    </div>
  );
}
