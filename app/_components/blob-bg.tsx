/**
 * アプリ本体の背景にある「大きな円形ぼかし装飾」を再現する装飾パーツ。
 * ピーチ系・サーモン系の半透明の大きい円を複数配置し、
 * アプリと同じ「ふわっとした温度感」を各セクションに与える。
 *
 * 単独で使うより、各 section の背景 (color/gradient) の上に
 * absolute レイヤーとして重ねて使う想定。
 */
type Blob = {
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
  size: string;
  color: string;
};

export function BlobBg({ variant = 'default' }: { variant?: 'default' | 'light' | 'warm' | 'cream' }) {
  const palette: Record<string, Blob[]> = {
    default: [
      { top: '-8%', left: '-6%', size: '420px', color: 'rgba(255,205,178,0.55)' },
      { top: '32%', right: '-10%', size: '480px', color: 'rgba(255,174,154,0.45)' },
      { bottom: '-12%', left: '28%', size: '380px', color: 'rgba(255,229,158,0.5)' },
    ],
    light: [
      { top: '-10%', left: '-8%', size: '360px', color: 'rgba(255,229,158,0.5)' },
      { top: '45%', right: '-14%', size: '420px', color: 'rgba(255,205,178,0.4)' },
    ],
    warm: [
      { top: '-5%', left: '-10%', size: '480px', color: 'rgba(255,174,154,0.55)' },
      { top: '28%', right: '-8%', size: '540px', color: 'rgba(255,155,142,0.5)' },
      { bottom: '-20%', left: '20%', size: '420px', color: 'rgba(255,205,178,0.55)' },
    ],
    cream: [
      { top: '10%', left: '-8%', size: '320px', color: 'rgba(255,229,158,0.35)' },
      { bottom: '20%', right: '-10%', size: '360px', color: 'rgba(255,205,178,0.3)' },
    ],
  };
  const blobs = palette[variant];
  return (
    <div aria-hidden className="absolute inset-0 pointer-events-none overflow-hidden">
      {blobs.map((b, i) => (
        <span
          key={i}
          className="absolute rounded-full"
          style={{
            top: b.top,
            bottom: b.bottom,
            left: b.left,
            right: b.right,
            width: b.size,
            height: b.size,
            background: b.color,
            filter: 'blur(40px)',
          }}
        />
      ))}
    </div>
  );
}
