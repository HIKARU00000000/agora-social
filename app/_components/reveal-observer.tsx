'use client';

import { useEffect } from 'react';

/**
 * .reveal / .reveal-stagger / .reveal-pop 要素をビューポート監視し、入ったら is-in を付与。
 *
 * デフォルト CSS は可視(display されている)状態なので、ここで初めて
 * html に .js-reveal-ready を付与してから初期非表示の CSS を有効化する。
 * - これにより no-JS / hydration 失敗でも content は常に見える
 * - 既にビューポート内にある要素は即座に is-in を付与
 * - ビューポート外の要素は IO で監視、スクロールで発火
 * - フォールバック: 3 秒後に未発火の要素は強制 is-in
 */
export function RevealObserver() {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const selector = '.reveal, .reveal-stagger, .reveal-pop';

    /* html に reveal 制御可能フラグを立てる (このフレームから初期非表示が有効化) */
    document.documentElement.classList.add('js-reveal-ready');

    const markIfVisible = (el: Element) => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) {
        el.classList.add('is-in');
        return true;
      }
      return false;
    };

    /* 初回: 既に画面内にある要素は即座に is-in にして ちらつき を防ぐ */
    document.querySelectorAll(selector).forEach(markIfVisible);

    if (typeof IntersectionObserver === 'undefined') {
      /* 古いブラウザは全部見せる */
      document.querySelectorAll(selector).forEach((n) => n.classList.add('is-in'));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        }
      },
      /* 要素の上端がビューポート下端から 25% 以上入ったときに発火 = "実際に到達してから表示"
         スクロール途中の事前発火を防ぐため、閾値を厳しめに。 */
      { threshold: 0.2, rootMargin: '0px 0px -25% 0px' },
    );

    const observeAll = () => {
      document.querySelectorAll(selector).forEach((n) => {
        if (!n.classList.contains('is-in')) io.observe(n);
      });
    };
    observeAll();

    /* 遅れて追加される要素にも対応 */
    const mo =
      typeof MutationObserver !== 'undefined'
        ? new MutationObserver(() => observeAll())
        : null;
    mo?.observe(document.body, { childList: true, subtree: true });

    /* 安全網: 15 秒後にビューポートに入っているのに is-in が付いてない要素だけ強制表示。
       (スクロール途中の事前発火を防ぐため、遠くの要素には適用しない) */
    const fallback = window.setTimeout(() => {
      document.querySelectorAll(selector).forEach((n) => {
        const r = n.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) n.classList.add('is-in');
      });
    }, 15000);

    return () => {
      io.disconnect();
      mo?.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);
  return null;
}
