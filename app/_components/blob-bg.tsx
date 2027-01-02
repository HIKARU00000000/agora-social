/**
 * アプリ本体 (agora-social-system) の BgWatercolorMinimal を
 * サイトに移植したもの。
 *
 * - SVG 水彩シミ (ピーチ・ゴールド・ピンク) を feTurbulence + feDisplacementMap で滲ませる
 * - 既存の BlobBg 互換 API を保ったまま variant を受け取るが、
 *   variant の違いは配置の微調整程度 (全体のトーンは共通)
 */
type Variant = 'default' | 'light' | 'warm' | 'cream';

/** SVG フィルタ・グラデ定義 (1ページに1回だけあれば十分) */
export function WatercolorDefs() {
  return (
    <svg style={{ position: 'absolute', width: 0, height: 0 }} aria-hidden>
      <defs>
        <filter id="wc-rough" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.015" numOctaves="2" seed="4" />
          <feDisplacementMap in="SourceGraphic" scale="12" />
        </filter>
        <filter id="wc-rough-2" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="3" seed="12" />
          <feDisplacementMap in="SourceGraphic" scale="8" />
        </filter>
        <filter id="wc-rough-3" x="-30%" y="-30%" width="160%" height="160%">
          <feTurbulence type="fractalNoise" baseFrequency="0.01" numOctaves="2" seed="7" />
          <feDisplacementMap in="SourceGraphic" scale="18" />
        </filter>
        <radialGradient id="wc-peach" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFBCA5" stopOpacity="0.1" />
          <stop offset="55%" stopColor="#FFBCA5" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#FF9076" stopOpacity="0.7" />
        </radialGradient>
        <radialGradient id="wc-pink" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFB0B6" stopOpacity="0.1" />
          <stop offset="55%" stopColor="#FFB0B6" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#F28690" stopOpacity="0.6" />
        </radialGradient>
        <radialGradient id="wc-gold" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE39C" stopOpacity="0.1" />
          <stop offset="55%" stopColor="#FFE39C" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#F2C458" stopOpacity="0.7" />
        </radialGradient>
      </defs>
    </svg>
  );
}

/**
 * サイト全体に 1 枚だけ敷く水彩背景 (position: fixed)。
 * body のサンセットグラデの上に乗せる想定。
 */
export function GlobalWatercolorBg() {
  return (
    <div
      aria-hidden
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 0,
        overflow: 'hidden',
      }}
    >
      <WatercolorDefs />
      {/* 大きなピーチ(右上) */}
      <svg
        style={{ position: 'absolute', top: '-5%', right: '-20%', opacity: 0.75 }}
        width="420"
        height="420"
        viewBox="0 0 420 420"
      >
        <g filter="url(#wc-rough-3)">
          <ellipse cx="210" cy="210" rx="190" ry="170" fill="url(#wc-peach)" />
        </g>
      </svg>
      {/* 大きなゴールド(左下) */}
      <svg
        style={{ position: 'absolute', bottom: '-10%', left: '-15%', opacity: 0.7 }}
        width="400"
        height="400"
        viewBox="0 0 400 400"
      >
        <g filter="url(#wc-rough-3)">
          <ellipse cx="200" cy="200" rx="180" ry="160" fill="url(#wc-gold)" />
        </g>
      </svg>
      {/* 小さなピンクアクセント */}
      <svg
        style={{ position: 'absolute', top: '45%', right: '20%', opacity: 0.4 }}
        width="120"
        height="120"
        viewBox="0 0 120 120"
      >
        <g filter="url(#wc-rough-2)">
          <ellipse cx="60" cy="60" rx="52" ry="42" fill="url(#wc-pink)" />
        </g>
      </svg>
    </div>
  );
}

/**
 * セクション個別装飾。全体の GlobalWatercolorBg を邪魔しない程度の
 * 控えめな水彩シミを 1〜2 個だけ配置する。
 * 既存コードとの互換性のため variant を受け取るが内容は近い。
 */
export function BlobBg({ variant = 'default' }: { variant?: Variant }) {
  const spots = SPOTS[variant];
  return (
    <div
      aria-hidden
      className="absolute inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: 0 }}
    >
      {spots.map((s, i) => (
        <svg
          key={i}
          style={{
            position: 'absolute',
            top: s.top,
            bottom: s.bottom,
            left: s.left,
            right: s.right,
            opacity: s.opacity,
          }}
          width={s.size}
          height={s.size}
          viewBox="0 0 400 400"
        >
          <g filter={`url(#${s.filter})`}>
            <ellipse cx="200" cy="200" rx="170" ry="150" fill={`url(#${s.fill})`} />
          </g>
        </svg>
      ))}
    </div>
  );
}

type Spot = {
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
  size: number;
  opacity: number;
  fill: 'wc-peach' | 'wc-pink' | 'wc-gold';
  filter: 'wc-rough' | 'wc-rough-2' | 'wc-rough-3';
};

const SPOTS: Record<Variant, Spot[]> = {
  default: [
    { top: '-8%', left: '-10%', size: 360, opacity: 0.55, fill: 'wc-peach', filter: 'wc-rough-3' },
    { bottom: '-10%', right: '-8%', size: 320, opacity: 0.5, fill: 'wc-gold', filter: 'wc-rough-3' },
  ],
  light: [
    { top: '10%', right: '-15%', size: 280, opacity: 0.4, fill: 'wc-gold', filter: 'wc-rough-2' },
  ],
  warm: [
    { top: '-10%', right: '-20%', size: 400, opacity: 0.6, fill: 'wc-peach', filter: 'wc-rough-3' },
    { bottom: '-15%', left: '-15%', size: 360, opacity: 0.55, fill: 'wc-pink', filter: 'wc-rough-3' },
  ],
  cream: [
    { top: '20%', left: '-10%', size: 260, opacity: 0.35, fill: 'wc-gold', filter: 'wc-rough-2' },
  ],
};
