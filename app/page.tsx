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
 *  wrapper 全長に均一に散らして「水玉模様」の世界観を作る。 */
function WatercolorBlobs() {
  /* 縦方向の散りばめ位置 (%): 上から下まで均一に */
  const spots = [
    { top: '4%', right: '-18%', size: 420, fill: 'wc-peach', filter: 'wc-rough-3', opacity: 0.55 },
    { top: '14%', left: '-20%', size: 380, fill: 'wc-gold', filter: 'wc-rough-3', opacity: 0.5 },
    { top: '24%', right: '8%', size: 180, fill: 'wc-pink', filter: 'wc-rough-2', opacity: 0.35 },
    { top: '34%', left: '12%', size: 160, fill: 'wc-peach', filter: 'wc-rough-2', opacity: 0.4 },
    { top: '44%', right: '-18%', size: 400, fill: 'wc-gold', filter: 'wc-rough-3', opacity: 0.45 },
    { top: '55%', left: '-15%', size: 380, fill: 'wc-peach', filter: 'wc-rough-3', opacity: 0.5 },
    { top: '65%', right: '14%', size: 150, fill: 'wc-pink', filter: 'wc-rough-2', opacity: 0.3 },
    { top: '75%', left: '18%', size: 200, fill: 'wc-gold', filter: 'wc-rough-2', opacity: 0.4 },
    { top: '85%', right: '-18%', size: 380, fill: 'wc-peach', filter: 'wc-rough-3', opacity: 0.55 },
    { bottom: '-8%', left: '22%', size: 360, fill: 'wc-gold', filter: 'wc-rough-3', opacity: 0.45 },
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
      {/* contrast〜atmosphere: 上部 60px は動画を透かす余白 → その下から元のサンセットグラデ */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          background:
            'linear-gradient(180deg, transparent 0, transparent 60px, #FFE59E 60px, #FFCDB2 35%, #FFAE9A 70%, #FF9B8E 100%)',
          overflow: 'hidden',
        }}
      >
        <WatercolorBlobs />
        <SectionContrast />
        <SectionStats />
        <SectionAtmosphere />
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
