'use client';

import { useEffect, useRef, useState } from 'react';
import { PhoneFrame } from '@/app/_components/phone-frame';
import { BlobBg } from '@/app/_components/blob-bg';

/**
 * パターンB: 2スマホ並列 (QR読み取り → プロフィール表示)
 *
 * 左スマホ: /scan (QRスキャン画面)
 * 右スマホ: /profile/preview (リノのプロフィール)
 * 中央に矢印とチェックマーク装飾、連動アニメーション。
 *
 * フロー:
 * 1. 左スマホの画面にスキャナ枠が光る
 * 2. チェックマークがポップ
 * 3. 矢印が左→右に流れる
 * 4. 右スマホにプロフィールがスライドイン
 * 無限ループで繰り返し。
 */
export function PatternB() {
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
    <section
      ref={ref}
      className="relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #FFCDB2 0%, #FFD3DE 100%)',
        padding: '80px 0 96px',
      }}
    >
      <style>{`
        @keyframes p-b-scan-pulse {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50%      { opacity: 1;   transform: scale(1.05); }
        }
        @keyframes p-b-check-pop {
          0%   { opacity: 0; transform: translate(-50%, -50%) scale(0.5); }
          60%  { opacity: 1; transform: translate(-50%, -50%) scale(1.15); }
          100% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
        }
        @keyframes p-b-arrow-flow {
          0%, 20% { opacity: 0; transform: translateX(-10px); }
          40%     { opacity: 1; transform: translateX(0); }
          80%     { opacity: 1; transform: translateX(10px); }
          100%    { opacity: 0; transform: translateX(20px); }
        }
      `}</style>

      <BlobBg variant="default" />

      <div className="relative max-w-6xl mx-auto px-5 lg:px-10">
        <div className="text-center max-w-[36rem] mx-auto mb-10 lg:mb-14">
          <p className="font-serif italic text-[60px] lg:text-[80px] leading-none mb-3" style={{ color: '#D94F4F' }}>
            02
          </p>
          <h3 className="font-display text-[28px] sm:text-[34px] lg:text-[44px] leading-[1.25] tracking-[-0.01em] mb-5">
            QRを読み取った瞬間に、<br />
            相手のプロフィールが開く。
          </h3>
          <p className="text-[13.5px] lg:text-[15px] leading-[2.1] text-[color:var(--color-ink-soft)]">
            話した人のQRをスキャンするだけ。IDの検索もフォロー申請もなく、プロフィール閲覧と「いいね」のやり取りが即スタートします。
          </p>
        </div>

        {/* 2スマホ + 連動演出 */}
        <div className="relative grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-6 lg:gap-10 max-w-[900px] mx-auto">
          {/* 左: スキャナ */}
          <div className="relative flex justify-center items-center">
            <div className="relative w-full max-w-[240px]">
              <PhoneFrame route="/scan?preview=1" label="QRスキャナ" maxWidth={240} />

              {/* スキャナ枠の光 (スマホ画面の上に重ねる) */}
              {active && (
                <>
                  <span
                    aria-hidden
                    className="absolute inset-0 pointer-events-none flex items-center justify-center"
                  >
                    <span
                      className="rounded-2xl"
                      style={{
                        width: '48%',
                        aspectRatio: '1',
                        border: '3px solid #FFE59E',
                        boxShadow: '0 0 0 2px rgba(255,229,158,0.3), 0 0 30px rgba(255,229,158,0.6)',
                        animation: 'p-b-scan-pulse 1.8s ease-in-out infinite',
                      }}
                    />
                  </span>
                  {/* 中央のチェックマーク */}
                  <span
                    aria-hidden
                    className="absolute top-1/2 left-1/2 inline-flex items-center justify-center w-14 h-14 rounded-full"
                    style={{
                      background: '#2E7D56',
                      color: '#fff',
                      boxShadow: '0 12px 30px -8px rgba(46,125,86,0.6)',
                      animation: 'p-b-check-pop 0.8s ease-out 1.5s infinite',
                    }}
                  >
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </span>
                </>
              )}
            </div>
          </div>

          {/* 中央: 矢印が流れるアニメ */}
          <div className="relative flex flex-col items-center justify-center gap-1.5">
            {active &&
              [0, 1, 2].map((i) => (
                <span
                  key={i}
                  aria-hidden
                  className="block"
                  style={{
                    animation: `p-b-arrow-flow 2.4s linear ${i * 0.3}s infinite`,
                    color: '#D94F4F',
                  }}
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14" />
                    <path d="m13 6 6 6-6 6" />
                  </svg>
                </span>
              ))}
          </div>

          {/* 右: プロフィール (/profile/preview はリノなど) */}
          <div className="relative flex justify-center items-center">
            <div className="relative w-full max-w-[240px]">
              <PhoneFrame route="/profile/preview?preview=1" label="相手のプロフィール (リノ)" maxWidth={240} />
            </div>
          </div>
        </div>

        {/* 下部ラベル */}
        <div className="grid grid-cols-[1fr_auto_1fr] gap-3 sm:gap-6 lg:gap-10 mt-6 max-w-[900px] mx-auto text-center">
          <p className="text-[11px] lg:text-[12px] font-black tracking-[0.2em] text-[color:var(--color-ink-soft)]">QR読み取り</p>
          <span />
          <p className="text-[11px] lg:text-[12px] font-black tracking-[0.2em]" style={{ color: '#D94F4F' }}>プロフィール表示</p>
        </div>
      </div>
    </section>
  );
}
