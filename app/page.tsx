import { SectionHero } from './_components/section-hero';
import { SectionStats } from './_components/section-stats';
import { SectionContrast } from './_components/section-contrast';
import { SectionAtmosphere } from './_components/section-atmosphere';
import { SectionHowto } from './_components/section-howto';
import { SectionSafety } from './_components/section-safety';
import { SectionReferral } from './_components/section-referral';
import { SectionVenues } from './_components/section-venues';
import { SectionFaq } from './_components/section-faq';
import { SectionFinalCta } from './_components/section-final-cta';
import { WatercolorDefs } from './_components/blob-bg';

/**
 * AGORA 公式サイト。
 * 構成: HERO → なぜAGORAなのか(差別化) → 前回の実績 → 使い方 → 安心・安全
 *     → 紹介キャンペーン → 開催情報 → FAQ → 最終CTA
 */

/** contrast〜atmosphere 背景に配置する水彩シミ。
 *  固定背景(sticky)で1ビューポート内に配置するので、控えめな数に絞り上下にバランス良く。 */
function WatercolorBlobs() {
  const spots = [
    { top: '5%', right: '-20%', size: 420, fill: 'wc-peach', filter: 'wc-rough-3', opacity: 0.55 },
    { top: '25%', left: '-18%', size: 380, fill: 'wc-gold', filter: 'wc-rough-3', opacity: 0.5 },
    { top: '40%', right: '10%', size: 160, fill: 'wc-pink', filter: 'wc-rough-2', opacity: 0.35 },
    { bottom: '18%', left: '-18%', size: 380, fill: 'wc-peach', filter: 'wc-rough-3', opacity: 0.5 },
    { bottom: '-8%', right: '-15%', size: 400, fill: 'wc-gold', filter: 'wc-rough-3', opacity: 0.55 },
  ];

  return (
    <div
      aria-hidden
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        zIndex: 0,
      }}
    >
      <WatercolorDefs />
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
          viewBox={`0 0 ${s.size} ${s.size}`}
        >
          <g filter={`url(#${s.filter})`}>
            <ellipse
              cx={s.size / 2}
              cy={s.size / 2}
              rx={s.size * 0.45}
              ry={s.size * 0.4}
              fill={`url(#${s.fill})`}
            />
          </g>
        </svg>
      ))}
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <SectionHero />
      {/* contrast〜atmosphere: 背景(サンセットグラデ+水彩)を sticky で viewport に固定。
          コンテンツだけスクロールして背景はそのまま留まる (パララックス効果)。
          wrapper 自身に overflow: hidden を付けると sticky が動かなくなるので注意。 */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
        }}
      >
        {/* sticky 背景: wrapper が画面内にある間、viewport top に張り付く */}
        <div
          aria-hidden
          style={{
            position: 'sticky',
            top: 0,
            left: 0,
            right: 0,
            height: '100svh',
            width: '100%',
            marginBottom: '-100svh',
            zIndex: 0,
            background:
              'linear-gradient(180deg, transparent 0, transparent 60px, #FFE59E 60px, #FFCDB2 35%, #FFAE9A 70%, #FF9B8E 100%)',
            overflow: 'hidden',
          }}
        >
          <WatercolorBlobs />
        </div>
        {/* コンテンツ: 通常スクロール */}
        <div style={{ position: 'relative', zIndex: 1 }}>
          <SectionContrast />
          <SectionStats />
          <SectionAtmosphere />
        </div>
      </div>
      {/* ここから下はクリーム背景で区切る */}
      <div
        style={{
          background: '#FBF7EC',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <SectionHowto />
        <SectionSafety />
        <SectionReferral />
        <SectionVenues />
        <SectionFaq />
        <SectionFinalCta />
      </div>
    </>
  );
}
