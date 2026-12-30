'use client';

import { useEffect, useRef, useState } from 'react';

const APP_BASE = 'https://agora-social-system.vercel.app';

/**
 * 実アプリの画面を iframe で埋め込むスマホフレーム。
 * viewport 390px 相当をコンテナ幅に合わせて scale 計算して表示する。
 * - 可視範囲に入ったら iframe をロード (初期ロード重さの回避)
 * - 画面ロード前はアプリのクリーム背景を表示 (ちらつき防止)
 */
export function PhoneFrame({
  route,
  label,
  maxWidth = 300,
}: {
  route: string;
  label: string;
  maxWidth?: number;
}) {
  const screenRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.5);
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
      { threshold: 0.15, rootMargin: '0px 0px -5% 0px' },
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

  return (
    <div
      className="relative mx-auto"
      style={{
        width: '100%',
        maxWidth,
        aspectRatio: '9 / 19',
        background: '#0D0906',
        borderRadius: '14%/7%',
        padding: '2.5% 2%',
        boxShadow:
          '0 50px 100px -30px rgba(0,0,0,0.5), 0 20px 50px -20px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1)',
      }}
    >
      <div
        aria-hidden
        className="absolute left-1/2 -translate-x-1/2 rounded-full"
        style={{
          top: '2.6%',
          width: '28%',
          height: '3.2%',
          background: '#0D0906',
          zIndex: 10,
        }}
      />

      <div
        ref={screenRef}
        className="relative overflow-hidden"
        style={{
          width: '100%',
          height: '100%',
          borderRadius: '11%/5.5%',
          background: 'linear-gradient(180deg, #FFE59E 0%, #FFAE9A 100%)',
        }}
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

      <div
        aria-hidden
        className="absolute left-1/2 -translate-x-1/2 rounded-full"
        style={{
          bottom: '1.3%',
          width: '30%',
          height: '0.6%',
          background: 'rgba(255,255,255,0.35)',
        }}
      />
    </div>
  );
}
