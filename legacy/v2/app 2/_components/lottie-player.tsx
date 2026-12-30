'use client';

import dynamic from 'next/dynamic';

/**
 * アプリ側と同じ Lottie ラッパー。
 * ssr: false で初回JSから遅延読み込みする。
 */
export const Lottie = dynamic(
  () => import('lottie-react').then((m) => ({ default: m.Lottie })),
  { ssr: false },
);
