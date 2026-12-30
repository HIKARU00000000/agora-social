'use client';

import { useEffect } from 'react';

/**
 * ページ内の .reveal / .reveal-stagger 要素を監視し、ビューポートに入ったら is-in を付与。
 * スクロール連動のフェードイン演出を一括で有効化する。
 */
export function RevealObserver() {
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    );
    const nodes = document.querySelectorAll('.reveal, .reveal-stagger');
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);
  return null;
}
