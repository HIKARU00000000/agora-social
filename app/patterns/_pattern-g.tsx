'use client';

import { useEffect, useRef, useState } from 'react';
import { BlobBg } from '@/app/_components/blob-bg';

const APP_BASE = 'https://agora-social-system.vercel.app';

/**
 * パターンG: with スタイル
 * - 3画面を横並び (フレームなし)
 * - 左→右への視線流れ
 * - ステップ番号 + ラベル
 * - シンプルで、全体を一目で把握できる
 */
const STEPS = [
  { no: '01', label: '会場を予約', route: '/venues?preview=1' },
  { no: '02', label: 'QRを交換', route: '/profile/preview?preview=1' },
  { no: '03', label: 'マッチで連絡先', route: '/mypage?preview=1&celebrate=1' },
];

export function PatternG() {
  return (
    <section
      className="relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #FFE59E 0%, #FFCDB2 100%)', padding: '96px 0 112px' }}
    >
      <BlobBg variant="default" />

      <div className="relative max-w-6xl mx-auto px-5 lg:px-10">
        <div className="reveal text-center max-w-[36rem] mx-auto mb-14 lg:mb-16">
          <p className="text-[10.5px] font-black tracking-[0.45em] text-[color:var(--color-ink-meta)] mb-4">
            使い方
          </p>
          <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[52px] leading-[1.18] tracking-[-0.015em]">
            はじめかたは、<br />
            <span className="brush-underline">3ステップ。</span>
          </h2>
        </div>

        {/* 3画面横並び */}
        <div className="reveal-stagger grid grid-cols-1 sm:grid-cols-3 gap-8 lg:gap-6">
          {STEPS.map((s) => (
            <div key={s.no} className="flex flex-col items-center text-center">
              {/* 画面 */}
              <ClippedScreen route={s.route} label={s.label} />

              {/* 下: ステップ番号 + ラベル */}
              <div className="mt-6 lg:mt-7">
                <span
                  className="inline-flex items-center justify-center w-10 h-10 lg:w-11 lg:h-11 rounded-full font-black text-[14px] mb-3"
                  style={{ background: '#D94F4F', color: '#fff' }}
                >
                  {s.no}
                </span>
                <h3 className="font-display text-[18px] lg:text-[20px] leading-[1.4]">{s.label}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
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
      className="relative overflow-hidden"
      style={{
        width: '100%',
        maxWidth: 240,
        aspectRatio: '9 / 17',
        borderRadius: '10%/5%',
        background: 'linear-gradient(180deg, #FFE59E 0%, #FFAE9A 100%)',
        boxShadow:
          '0 40px 90px -30px rgba(28,20,14,0.3), 0 20px 50px -20px rgba(28,20,14,0.25), 0 0 0 1px rgba(28,20,14,0.06)',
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
