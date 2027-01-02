'use client';

import { useEffect } from 'react';

/**
 * スーパーリロード/通常リロードで、ブラウザのスクロール位置復元を止め、
 * ページトップから始まるようにする。
 * - history.scrollRestoration = 'manual' でブラウザの自動復元を無効化
 * - マウント時に scrollTo(0, 0) で明示的にトップへ
 * - ハッシュ付きURL (#foo) で開いた場合はそのアンカーを尊重して何もしない
 */
export function ScrollReset() {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if ('scrollRestoration' in history) {
      try {
        history.scrollRestoration = 'manual';
      } catch {
        /* セキュリティ制限等で失敗する場合は無視 */
      }
    }
    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }
  }, []);
  return null;
}
