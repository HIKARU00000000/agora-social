'use client';

import { useEffect, useRef, useState } from 'react';
import { BlobBg } from '@/app/_components/blob-bg';

const APP_BASE = 'https://agora-social-system.vercel.app';

/**
 * パターンE: tapple スタイル
 * - スマホフレームなし (画面だけを切り抜き)
 * - 左右交互レイアウト
 * - 大きな「STEP 02」番号 + タイトル + 本文 + スマホ画面
 * - 複数ステップを縦に並べる
 */
const STEPS = [
  {
    no: '01',
    key: 'venues',
    title: '気になる会場を予約',
    body: '開催日程、参加費、現在の男女比をアプリで確認。気になる会場をタップしてそのまま予約へ。',
    route: '/venues?preview=1',
  },
  {
    no: '02',
    key: 'scan',
    title: 'QRを読み取って交換',
    body: '会場で話した人のQRをスキャン。その瞬間に相手のプロフィールが表示されます。',
    route: '/scan?preview=1',
  },
  {
    no: '03',
    key: 'profile',
    title: '相手の人柄を深く知る',
    body: 'MBTI、趣味、仕事、価値観。会って話したあとに読み返して「もっと話したい人」を自分のペースで選べます。',
    route: '/profile/preview?preview=1',
  },
];

export function PatternE() {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #FBF7EC 0%, #FFE59E 100%)',
        padding: '96px 0 112px',
      }}
    >
      <BlobBg variant="light" />

      <div className="relative max-w-5xl mx-auto px-5 lg:px-10">
        <div className="text-center max-w-[36rem] mx-auto mb-14 lg:mb-20">
          <p className="text-[10.5px] font-black tracking-[0.45em] text-[color:var(--color-ink-meta)] mb-4">
            使い方
          </p>
          <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[52px] leading-[1.18] tracking-[-0.015em]">
            はじめかたは、<br />
            <span className="brush-underline">3ステップ。</span>
          </h2>
        </div>

        <div className="space-y-20 lg:space-y-28">
          {STEPS.map((s, i) => (
            <TapRow key={s.key} step={s} reverse={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TapRow({
  step,
  reverse,
}: {
  step: { no: string; title: string; body: string; route: string };
  reverse: boolean;
}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
      {/* 画面 (フレームなし) */}
      <div className={`${reverse ? 'lg:order-2' : ''} flex items-center justify-center`}>
        <ClippedScreen route={step.route} label={step.title} />
      </div>

      {/* テキスト */}
      <div className={`${reverse ? 'lg:order-1' : ''}`}>
        <p
          className="font-black text-[14px] lg:text-[16px] tracking-[0.3em] mb-3"
          style={{ color: '#D94F4F' }}
        >
          STEP {step.no}
        </p>
        <h3 className="font-display text-[28px] sm:text-[36px] lg:text-[48px] leading-[1.18] tracking-[-0.015em] mb-5 lg:mb-6">
          {step.title}
        </h3>
        <p className="text-[14px] lg:text-[16px] leading-[2.1] text-[color:var(--color-ink-soft)] max-w-[32rem]">
          {step.body}
        </p>
      </div>
    </div>
  );
}

function ClippedScreen({ route, label }: { route: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.7);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setVisible(true);
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const w = el.clientWidth;
      if (w > 0) setScale(w / 390);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const src = `${APP_BASE}${route}${route.includes('?') ? '&' : '?'}embed=1`;

  return (
    <div
      ref={ref}
      className="relative mx-auto overflow-hidden"
      style={{
        width: '100%',
        maxWidth: 300,
        aspectRatio: '9 / 17',
        borderRadius: '10%/5%',
        background: 'linear-gradient(180deg, #FFE59E 0%, #FFAE9A 100%)',
        boxShadow:
          '0 50px 100px -30px rgba(28,20,14,0.35), 0 20px 50px -20px rgba(28,20,14,0.28), 0 0 0 1px rgba(28,20,14,0.06)',
      }}
      aria-label={label}
    >
      {visible && (
        <iframe
          src={src}
          title={label}
          loading="lazy"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: 390,
            height: `${100 / scale}%`,
            border: 'none',
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
            background: 'transparent',
          }}
          sandbox="allow-scripts allow-same-origin"
        />
      )}
    </div>
  );
}
