'use client';

import dynamic from 'next/dynamic';

export const Lottie = dynamic(
  () => import('lottie-react').then((m) => ({ default: m.Lottie })),
  { ssr: false },
);
