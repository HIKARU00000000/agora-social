'use client';

import { useEffect, useRef, useState } from 'react';
import { PhoneFrame } from '@/app/_components/phone-frame';
import { BlobBg } from '@/app/_components/blob-bg';

const APP_BASE = 'https://agora-social-system.vercel.app';

/**
 * パターンH: ハイブリッド (本番適用候補)
 * - パターンB (2スマホ連動) の雰囲気を維持
 * - tapple の 左右交互レイアウト
 * - モンパ の 章立てナビ (CONTENTS)
 * - 複数ステップを1セクションに縦積み、見応えを出す
 *
 * フロー:
 * 01 予約 → 単一スマホ (左右交互)
 * 02 QR交換 → **2スマホ連動** (パターンBそのもの)
 * 03 マッチ → 単一スマホ + マッチ成立モーダル演出
 */
export function PatternH() {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #FBF7EC 0%, #FFE59E 50%, #FFCDB2 100%)',
        padding: '96px 0 112px',
      }}
    >
      <BlobBg variant="default" />

      <div className="relative max-w-6xl mx-auto px-5 lg:px-10">
        {/* ヘッダー */}
        <div className="reveal text-center max-w-[40rem] mx-auto mb-14 lg:mb-20">
          <p className="text-[10.5px] font-black tracking-[0.45em] text-[color:var(--color-ink-meta)] mb-4">
            使い方
          </p>
          <h2 className="font-display text-[30px] sm:text-[40px] lg:text-[56px] leading-[1.14] tracking-[-0.02em]">
            予約から、<br />
            <span className="brush-underline">繋がる瞬間</span>まで。
          </h2>
          <p className="mt-6 text-[13.5px] lg:text-[15px] leading-[2] text-[color:var(--color-ink-soft)]">
            3つのステップで、アプリの中身を順にご紹介します。
          </p>
        </div>

        <div className="space-y-24 lg:space-y-32">
          {/* STEP 01: 予約 */}
          <Step01 />

          {/* STEP 02: QR交換 (2スマホ連動) */}
          <Step02 />

          {/* STEP 03: マッチ */}
          <Step03 />
        </div>
      </div>
    </section>
  );
}

function StepHeader({ no, label }: { no: string; label: string }) {
  return (
    <div className="flex items-center gap-4 mb-6">
      <span
        className="font-serif italic text-[40px] lg:text-[48px] leading-none"
        style={{ color: '#D94F4F' }}
      >
        {no}
      </span>
      <span className="w-10 h-px bg-[color:var(--color-ink-meta)]" />
      <span className="text-[10.5px] font-black tracking-[0.3em] text-[color:var(--color-ink-meta)]">
        STEP
      </span>
      <span className="text-[11px] lg:text-[12px] font-black tracking-[0.18em] text-[color:var(--color-ink)] ml-auto lg:ml-3">
        {label}
      </span>
    </div>
  );
}

function Step01() {
  return (
    <div className="reveal grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-10 lg:gap-16 items-center">
      <div>
        <StepHeader no="01" label="参加予約" />
        <h3 className="font-display text-[26px] sm:text-[34px] lg:text-[46px] leading-[1.2] tracking-[-0.02em] mb-5 lg:mb-6">
          気になる会場を、<br />
          <span className="brush-underline">アプリから予約。</span>
        </h3>
        <p className="text-[14px] lg:text-[16px] leading-[2.1] text-[color:var(--color-ink-soft)] max-w-[30rem]">
          開催日程、参加費、現在の男女比をアプリで確認。気になる会場をタップしてそのまま予約。登録は無料、参加費は当日の現金または PayPay でお支払いいただきます。
        </p>
      </div>
      <div className="flex items-center justify-center">
        <PhoneFrame route="/venues?preview=1" label="会場一覧" maxWidth={280} />
      </div>
    </div>
  );
}

function Step02() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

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
    <div ref={ref} className="reveal">
      <style>{`
        @keyframes p-h-scan-pulse { 0%,100% { opacity: 0.3; transform: scale(1);} 50% { opacity: 1; transform: scale(1.05);} }
        @keyframes p-h-check-pop { 0% { opacity: 0; transform: translate(-50%,-50%) scale(0.5);} 60% { opacity: 1; transform: translate(-50%,-50%) scale(1.15);} 100% { opacity: 1; transform: translate(-50%,-50%) scale(1);} }
        @keyframes p-h-arrow-flow { 0%,20% { opacity: 0; transform: translateX(-10px);} 40% { opacity: 1; transform: translateX(0);} 80% { opacity: 1; transform: translateX(10px);} 100% { opacity: 0; transform: translateX(20px);} }
      `}</style>

      <div className="lg:order-2">
        <div className="max-w-[40rem] mx-auto text-center mb-10 lg:mb-14">
          <StepHeader no="02" label="QR を読み取って交換" />
          <h3 className="font-display text-[26px] sm:text-[34px] lg:text-[46px] leading-[1.2] tracking-[-0.02em] mb-5 lg:mb-6">
            話した人のQRを、<br />
            <span className="brush-underline">その場で読み取り。</span>
          </h3>
          <p className="text-[14px] lg:text-[16px] leading-[2.1] text-[color:var(--color-ink-soft)]">
            IDの検索もフォロー申請もなく、プロフィール閲覧と「いいね」のやり取りが即スタート。
          </p>
        </div>

        {/* 2スマホ連動 (パターンB由来) */}
        <div className="relative grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-6 lg:gap-10 max-w-[840px] mx-auto">
          <div className="relative flex justify-center items-center">
            <div className="relative w-full max-w-[220px]">
              <PhoneFrame route="/scan?preview=1" label="QRスキャナ" maxWidth={220} />
              {active && (
                <>
                  <span aria-hidden className="absolute inset-0 pointer-events-none flex items-center justify-center">
                    <span
                      className="rounded-2xl"
                      style={{
                        width: '48%',
                        aspectRatio: '1',
                        border: '3px solid #FFE59E',
                        boxShadow: '0 0 0 2px rgba(255,229,158,0.3), 0 0 30px rgba(255,229,158,0.6)',
                        animation: 'p-h-scan-pulse 1.8s ease-in-out infinite',
                      }}
                    />
                  </span>
                  <span
                    aria-hidden
                    className="absolute top-1/2 left-1/2 inline-flex items-center justify-center w-12 h-12 rounded-full"
                    style={{
                      background: '#2E7D56',
                      color: '#fff',
                      boxShadow: '0 12px 30px -8px rgba(46,125,86,0.6)',
                      animation: 'p-h-check-pop 0.8s ease-out 1.5s infinite',
                    }}
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </span>
                </>
              )}
            </div>
          </div>

          <div className="relative flex flex-col items-center justify-center gap-1.5">
            {active &&
              [0, 1, 2].map((i) => (
                <span
                  key={i}
                  aria-hidden
                  style={{
                    animation: `p-h-arrow-flow 2.4s linear ${i * 0.3}s infinite`,
                    color: '#D94F4F',
                  }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14" />
                    <path d="m13 6 6 6-6 6" />
                  </svg>
                </span>
              ))}
          </div>

          <div className="relative flex justify-center items-center">
            <div className="relative w-full max-w-[220px]">
              <PhoneFrame route="/profile/preview?preview=1" label="相手のプロフィール (リノ)" maxWidth={220} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Step03() {
  return (
    <div className="reveal grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-10 lg:gap-16 items-center">
      <div className="flex items-center justify-center lg:order-2">
        <PhoneFrame route="/mypage?preview=1&celebrate=1" label="マッチ成立モーダル" maxWidth={280} />
      </div>
      <div className="lg:order-1">
        <StepHeader no="03" label="両想いで連絡先" />
        <h3 className="font-display text-[26px] sm:text-[34px] lg:text-[46px] leading-[1.2] tracking-[-0.02em] mb-5 lg:mb-6">
          両想いの瞬間、<br />
          <span className="brush-underline">連絡先が開く。</span>
        </h3>
        <p className="text-[14px] lg:text-[16px] leading-[2.1] text-[color:var(--color-ink-soft)] max-w-[30rem]">
          お互いに「いいね」を送ったら連絡先が開示。LINE / Instagram がその瞬間に見えて、帰り道からすぐに繋がれます。
        </p>
      </div>
    </div>
  );
}
