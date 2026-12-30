/**
 * AGORA の公式ロゴ (E21モチーフ)。
 * 古代ギリシャの広場の列柱と、「E=5」「21」で構成されたアーチ構造を再現。
 * - 中央アーチ: 門 = 広場の入口
 * - 両脇の柱: 列柱
 * - 幅/高さは親要素の指定に従う (viewBox 固定)
 */
export function AgoraLogo({
  color = '#1C140E',
  className,
  title,
}: {
  color?: string;
  className?: string;
  title?: string;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      className={className}
      role={title ? 'img' : 'presentation'}
      aria-label={title}
    >
      {title && <title>{title}</title>}
      {/* 中央の大アーチ (門) */}
      <path
        d="M 20 85 L 20 50 Q 20 15 50 15 Q 80 15 80 50 L 80 85 L 68 85 L 68 50 Q 68 28 50 28 Q 32 28 32 50 L 32 85 Z"
        fill={color}
      />
    </svg>
  );
}

/** フッター/小表示用のテキストロゴ */
export function AgoraTypeLogo({ className }: { className?: string }) {
  return (
    <span
      className={className}
      style={{
        fontFamily: "var(--font-cormorant), 'Hiragino Mincho ProN', serif",
        fontWeight: 600,
        letterSpacing: '0.22em',
      }}
    >
      AGORA
    </span>
  );
}
