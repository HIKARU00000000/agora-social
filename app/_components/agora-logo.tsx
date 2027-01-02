/**
 * アプリで使われているE21モチーフのロゴをそのままサイトでも使用。
 * 色・大きさは親要素依存。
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
      <path
        d="M 20 85 L 20 50 Q 20 15 50 15 Q 80 15 80 50 L 80 85 L 68 85 L 68 50 Q 68 28 50 28 Q 32 28 32 50 L 32 85 Z"
        fill={color}
      />
    </svg>
  );
}

/**
 * アプリの App Icon (icon-512.tsx と同じデザイン)。
 * ピーチグラデ + 角丸四角 + E21 シルエット。
 */
export function AgoraAppIcon({
  size = 32,
  radius = 8,
}: {
  size?: number;
  radius?: number;
}) {
  return (
    <span
      aria-hidden
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: size,
        height: size,
        borderRadius: radius,
        background: 'linear-gradient(180deg, #FFE59E 0%, #FF9B8E 100%)',
        boxShadow:
          '0 4px 10px -4px rgba(28,20,14,0.3), inset 0 1px 0 rgba(255,255,255,0.35)',
        overflow: 'hidden',
      }}
    >
      <svg
        viewBox="0 0 100 100"
        width={size * 0.62}
        height={size * 0.62}
        fill="none"
      >
        <path
          d="M 20 85 L 20 50 Q 20 15 50 15 Q 80 15 80 50 L 80 85 L 68 85 L 68 50 Q 68 28 50 28 Q 32 28 32 50 L 32 85 Z"
          fill="#1C140E"
        />
      </svg>
    </span>
  );
}

/**
 * フッター/小表示用のテキストロゴ。
 * アプリ (agora-social-system) の BrandHero と統一:
 * sans-serif 900 / letter-spacing 0.4em / 文字間に半角スペース。
 */
export function AgoraTypeLogo({ className }: { className?: string }) {
  return (
    <span
      className={className}
      style={{
        fontFamily: "var(--font-noto-jp), 'Hiragino Sans', sans-serif",
        fontWeight: 900,
        letterSpacing: '0.4em',
      }}
    >
      A G O R A
    </span>
  );
}
