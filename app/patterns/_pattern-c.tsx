'use client';

import { useEffect, useRef, useState } from 'react';
import { BlobBg } from '@/app/_components/blob-bg';

const APP_BASE = 'https://agora-social-system.vercel.app';

/**
 * パターンC: スマホフレームを取り払って、画面だけをカードのように切り抜いて配置。
 * 画面の実体は iframe だが、周囲の黒いスマホフレームなし、画面の角丸クリーム
 * (アプリの画面背景色) をそのまま露出させて、サイトに馴染ませる。
 *
 * レイアウト: 右に画面1枚、左に大きめのタイトルとテキスト。
 * 下に画面を複数枚少しずつずらして重ねる / 並べる、という遊びも。
 */
export function PatternC() {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #FFE59E 0%, #FFCDB2 100%)',
        padding: '96px 0 112px',
      }}
    >
      <BlobBg variant="light" />

      <div className="relative max-w-6xl mx-auto px-5 lg:px-10 grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-16 items-center">
        {/* 左: 大きなタイトル */}
        <div>
          <p className="font-serif italic text-[80px] lg:text-[120px] leading-none mb-5" style={{ color: '#D94F4F' }}>
            02
          </p>
          <p className="text-[10.5px] font-black tracking-[0.45em] text-[color:var(--color-ink-meta)] mb-4">
            QR 読み取り
          </p>
          <h3 className="font-display text-[30px] sm:text-[40px] lg:text-[58px] leading-[1.14] tracking-[-0.02em] mb-7 lg:mb-8">
            話した人のQRを、<br />
            <span className="brush-underline">かざすだけ。</span>
          </h3>
          <p className="text-[14px] lg:text-[16px] leading-[2.1] text-[color:var(--color-ink-soft)] max-w-[32rem] mb-6">
            ID検索もフォロー申請もいりません。目の前にいる人のQRを読み取るだけで、プロフィール閲覧と「いいね」のやり取りが即スタート。
          </p>
          <ul className="space-y-2.5 text-[12.5px] lg:text-[13px] text-[color:var(--color-ink)] font-medium">
            <BulletLine>読み取り時間は約1秒</BulletLine>
            <BulletLine>プロフィールはその場で全文閲覧可能</BulletLine>
            <BulletLine>いいねの送信も同じ画面から</BulletLine>
          </ul>
        </div>

        {/* 右: 画面を切り抜いて置く (スマホフレームなし) */}
        <div className="relative">
          {/* メイン画面 */}
          <ClippedScreen route="/profile/preview?preview=1" label="相手のプロフィール" maxWidth={320} />

          {/* 奥に重ねるサブ画面 */}
          <div
            className="absolute pointer-events-none"
            style={{
              right: '-5%',
              top: '12%',
              width: '60%',
              transform: 'rotate(4deg)',
              zIndex: -1,
              opacity: 0.85,
            }}
          >
            <ClippedScreen route="/scan?preview=1" label="スキャナ" maxWidth={240} shadow="light" />
          </div>
        </div>
      </div>
    </section>
  );
}

function BulletLine({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span
        className="flex-shrink-0 inline-flex items-center justify-center w-5 h-5 rounded-full mt-0.5"
        style={{ background: '#D94F4F', color: '#fff' }}
      >
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </span>
      <span className="leading-[1.7]">{children}</span>
    </li>
  );
}

/**
 * スマホフレームなしの画面切り抜き表示。
 * iframe を角丸 + シャドウだけで浮かせる。背景はアプリのクリーム色で統一感。
 */
function ClippedScreen({
  route,
  label,
  maxWidth = 280,
  shadow = 'strong',
}: {
  route: string;
  label: string;
  maxWidth?: number;
  shadow?: 'strong' | 'light';
}) {
  const screenRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.7);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = screenRef.current;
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
    const el = screenRef.current;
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
  const boxShadow =
    shadow === 'strong'
      ? '0 40px 100px -24px rgba(28,20,14,0.4), 0 20px 50px -20px rgba(28,20,14,0.3), 0 0 0 1px rgba(28,20,14,0.06)'
      : '0 20px 60px -24px rgba(28,20,14,0.3), 0 0 0 1px rgba(28,20,14,0.06)';

  return (
    <div
      ref={screenRef}
      className="relative mx-auto overflow-hidden"
      style={{
        width: '100%',
        maxWidth,
        aspectRatio: '9 / 17',
        borderRadius: '10%/5%',
        background: 'linear-gradient(180deg, #FFE59E 0%, #FFAE9A 100%)',
        boxShadow,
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
