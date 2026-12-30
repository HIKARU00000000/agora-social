import { SectionHero } from './_components/section-hero';
import { SectionStats } from './_components/section-stats';
import { SectionContrast } from './_components/section-contrast';
import { SectionHowto } from './_components/section-howto';
import { SectionSafety } from './_components/section-safety';
import { SectionReferral } from './_components/section-referral';
import { SectionVenues } from './_components/section-venues';
import { SectionFaq } from './_components/section-faq';
import { SectionFinalCta } from './_components/section-final-cta';

/**
 * AGORA 公式サイト。
 * 構成: HERO → 実績 → 差別化比較 → 使い方 (7画面) → 安心・安全
 *     → 紹介キャンペーン → 開催情報 → FAQ → 最終CTA
 */
export default function HomePage() {
  return (
    <>
      <SectionHero />
      <SectionStats />
      <SectionContrast />
      <SectionHowto />
      <SectionSafety />
      <SectionReferral />
      <SectionVenues />
      <SectionFaq />
      <SectionFinalCta />
    </>
  );
}
