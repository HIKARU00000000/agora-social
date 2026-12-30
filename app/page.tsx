import { SectionHero } from './_components/section-hero';
import { SectionExperience } from './_components/section-experience';
import { SectionAppShowcase } from './_components/section-app-showcase';
import { SectionContrast } from './_components/section-contrast';
import { SectionForWhom } from './_components/section-forwhom';
import { SectionRecord } from './_components/section-record';
import { SectionEvent } from './_components/section-event';
import { SectionFaq } from './_components/section-faq';
import { SectionFinalCta } from './_components/section-final-cta';

export default function HomePage() {
  return (
    <>
      <SectionHero />
      <SectionExperience />
      <SectionAppShowcase />
      <SectionContrast />
      <SectionForWhom />
      <SectionRecord />
      <SectionEvent />
      <SectionFaq />
      <SectionFinalCta />
    </>
  );
}
