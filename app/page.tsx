import { SectionHero } from './_components/section-hero';
import { SectionStats } from './_components/section-stats';
import { SectionReasons } from './_components/section-reasons';
import { SectionFeatures } from './_components/section-features';
import { SectionSteps } from './_components/section-steps';
import { SectionSafety } from './_components/section-safety';
import { SectionEvent } from './_components/section-event';
import { SectionFaq } from './_components/section-faq';
import { SectionFinalCta } from './_components/section-final-cta';

/**
 * AGORA 公式ランディングページ。
 * with / tapple の構造を参考に、アプリ未体験者がアプリ登録を
 * 判断できるだけの情報を1ページで提供する。
 *
 * セクションの順番:
 * 1. HERO - 一言で伝える + 主要CTA
 * 2. 実績 - 数字で信頼感
 * 3. 選ばれる理由3点 - 差別化
 * 4. 機能 - 実アプリ画面 + Lottie で中身を見せる
 * 5. 使い方3ステップ - 参加フロー
 * 6. 安心・安全 - 6項目
 * 7. 開催情報 - アプリへの導線のみ
 * 8. FAQ
 * 9. 最終CTA
 */
export default function HomePage() {
  return (
    <>
      <SectionHero />
      <SectionStats />
      <SectionReasons />
      <SectionFeatures />
      <SectionSteps />
      <SectionSafety />
      <SectionEvent />
      <SectionFaq />
      <SectionFinalCta />
    </>
  );
}
