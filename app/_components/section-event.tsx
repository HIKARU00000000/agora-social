import { MapPinIcon, ArrowRightIcon } from './icons';

const APP_URL = 'https://agora-social-system.vercel.app';
const VENUES_URL = `${APP_URL}/venues`;

/**
 * 開催情報 — 抑えめ。具体的な日時/地域は本文に出さず、
 * アプリ内 /venues への導線だけ提供。全国展開予定の文脈に合わせて。
 */
export function SectionEvent() {
  return (
    <section
      id="event"
      className="relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #FFCDB2 0%, #FFE59E 100%)',
        padding: '96px 0 112px',
      }}
    >
      <div className="relative max-w-3xl mx-auto px-5 lg:px-10 text-center">
        <div className="reveal">
          <span className="inline-flex items-center justify-center w-14 h-14 rounded-full mb-5" style={{ background: '#1C140E', color: '#fff' }}>
            <MapPinIcon size={26} />
          </span>
          <p className="text-[10px] font-black tracking-[0.45em] text-[color:var(--color-ink-meta)] mb-3">
            ─ 開催情報 ─
          </p>
          <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[42px] leading-[1.22] tracking-[-0.01em] mb-5">
            近くの開催を<br className="sm:hidden" />
            探してみる。
          </h2>
          <p className="text-[13px] lg:text-[14px] leading-[2] text-[color:var(--color-ink-soft)] max-w-[28rem] mx-auto mb-10">
            開催予定の日程・会場・参加費はアプリの「会場」ページでご確認いただけます。
          </p>

          <a
            href={VENUES_URL}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full text-[14px] font-black text-white"
            style={{
              background: '#1C140E',
              boxShadow: '0 14px 30px -12px rgba(28,20,14,0.45)',
            }}
          >
            開催予定を見る
            <ArrowRightIcon size={14} color="#fff" />
          </a>
        </div>
      </div>
    </section>
  );
}
