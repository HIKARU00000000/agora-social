'use client';

import { useEffect, useRef, useState } from 'react';

const APP_BASE = 'https://agora-social-system.vercel.app';

/**
 * 実スマホに近いサイズ比でアプリの画面を埋め込むモックフレーム。
 * 内部では実アプリ (agora-social-system) のプレビュー URL を iframe で表示し、
 * viewport 390px 相当をコンテナ幅に合わせて scale 計算してフィットさせる。
 */
export function PhoneFrame({
  route,
  label,
  autoplay = true,
}: {
  /** アプリ側のパス。例: /mypage?preview=1 */
  route: string;
  /** スクリーンリーダー向けの画面名 */
  label: string;
  autoplay?: boolean;
}) {
  const screenRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.5);
  const [visible, setVisible] = useState(false);

  // 可視範囲に入ってから iframe をロード (初回表示の重さを回避)
  useEffect(() => {
    const el = screenRef.current;
    if (!el || !autoplay) {
      setVisible(true);
      return;
    }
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
      { threshold: 0.2, rootMargin: '0px 0px -10% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [autoplay]);

  // コンテナ幅に応じて iframe の scale を調整 (viewport 390px 想定)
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
        maxWidth: 300,
        aspectRatio: '9 / 19',
        background: '#0D0906',
        borderRadius: '14%/7%',
        padding: '2.5% 2%',
        boxShadow:
          '0 40px 80px -30px rgba(0,0,0,0.55), 0 16px 40px -18px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.1)',
      }}
    >
      {/* ノッチ */}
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

      {/* 画面コンテナ */}
      <div
        ref={screenRef}
        className="relative overflow-hidden"
        style={{
          width: '100%',
          height: '100%',
          borderRadius: '11%/5.5%',
          background: '#FFE59E',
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
              background: '#FFE59E',
            }}
            // iframe内でのナビやポインタ干渉を抑える (サイト上はデモとして閲覧専用)
            sandbox="allow-scripts allow-same-origin"
          />
        )}
      </div>

      {/* ホームインジケータ */}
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
