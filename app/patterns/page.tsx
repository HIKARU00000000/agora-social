import { PatternA } from './_pattern-a';
import { PatternB } from './_pattern-b';
import { PatternC } from './_pattern-c';
import { PatternD } from './_pattern-d';
import { PatternE } from './_pattern-e';
import { PatternF } from './_pattern-f';
import { PatternG } from './_pattern-g';
import { PatternH } from './_pattern-h';

export const metadata = { title: 'パターン試作 | AGORA' };

/**
 * アプリ使い方セクションのデザインパターン試作ページ。
 * 本番トップには表示されず、/patterns URL でのみアクセス可能。
 * 4パターンを順に並べて、どれを本番適用するか選べるようにする。
 */
export default function PatternsPage() {
  return (
    <>
      <style>{`
        .pattern-label {
          position: sticky;
          top: 0;
          z-index: 20;
          background: rgba(28,20,14,0.92);
          backdrop-filter: blur(12px);
          color: #FFE59E;
          padding: 10px 24px;
          font-size: 11px;
          font-weight: 900;
          letter-spacing: 0.25em;
          display: flex;
          align-items: center;
          gap: 16px;
        }
        .pattern-label small {
          font-size: 10.5px;
          font-weight: 500;
          opacity: 0.7;
          letter-spacing: 0.05em;
          margin-left: auto;
        }
      `}</style>

      <div style={{ paddingTop: 56 }}>
        <PatternBanner no="A" title="単一スマホフレーム + 横テキスト (現状ベース)" />
        <PatternA />

        <PatternBanner no="B" title="2スマホ並列 — QR読み取り → プロフィール表示 (ユーザー明示)" />
        <PatternB />

        <PatternBanner no="C" title="画面切り抜き — スマホフレームなし、画面だけ浮かせる (ユーザー明示)" />
        <PatternC />

        <PatternBanner no="D" title="斜め配置 + 奥行き — デザイン性重視の浮遊パターン" />
        <PatternD />

        <PatternBanner no="E" title="tapple スタイル — 左右交互 + 画面切り抜き + STEP番号" />
        <PatternE />

        <PatternBanner no="F" title="モンパdeコンパ スタイル — 極大テキスト + CONTENTS章立て" />
        <PatternF />

        <PatternBanner no="G" title="with スタイル — 3画面横並び + ステップ番号丸バッジ" />
        <PatternG />

        <PatternBanner no="H" title="ハイブリッド (推奨候補) — B の雰囲気 + 左右交互 + 章立て" />
        <PatternH />
      </div>
    </>
  );
}

function PatternBanner({ no, title }: { no: string; title: string }) {
  return (
    <div className="pattern-label">
      <span style={{ background: '#D94F4F', color: '#fff', padding: '3px 10px', borderRadius: 6, fontWeight: 900 }}>
        パターン {no}
      </span>
      <span>{title}</span>
      <small>↓ 試作プレビュー</small>
    </div>
  );
}
