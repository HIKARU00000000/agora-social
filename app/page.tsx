import { SectionHero } from './_components/section-hero';
import { SectionExperience } from './_components/section-experience';
import { SectionRecord } from './_components/section-record';
import { SectionContrast } from './_components/section-contrast';
import { SectionForWhom } from './_components/section-forwhom';
import { SectionEvent } from './_components/section-event';
import { SectionStory } from './_components/section-story';
import { SectionFaq } from './_components/section-faq';
import { SectionFinalCta } from './_components/section-final-cta';

export default function HomePage() {
  return (
    <>
      <SectionHero />
      <SectionExperience />
      <SectionRecord />
      <SectionContrast />
      <SectionForWhom />
      <SectionEvent />
      <SectionStory />
      <SectionFaq />
      <SectionFinalCta />
    </>
  );
}
