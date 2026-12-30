import { PhoneFrame } from './phone-frame';
import { ArrowRightIcon, MapPinIcon } from './icons';

const APP_URL = 'https://agora-social-system.vercel.app';
const VENUES_URL = `${APP_URL}/venues`;

/**
 * 近くの開催 — アプリの会場一覧ページをそのまま iframe で見せる。
 * 具体の日程/地域は iframe で見える本物の情報を提示し、
 * サイト側ではCTAと一言だけ。
 */
export function SectionVenues() {
  return (
    <section
      id="venues"
      className="relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #FFAE9A 0%, #FFE59E 100%)',
        padding: '96px 0 112px',
      }}
    >
      <div className="relative max-w-6xl mx-auto px-5 lg:px-10">
        <div className="reveal text-center mb-12 lg:mb-14 max-w-[36rem] mx-auto">
          <span
            className="inline-flex items-center justify-center w-14 h-14 rounded-full mb-5"
            style={{
              background: '#1C140E',
              color: '#fff',
            }}
          >
            <MapPinIcon size={24} />
          </span>
          <p className="text-[10.5px] font-black tracking-[0.45em] text-[color:var(--color-ink-meta)] mb-4">
            近くの開催を探す
          </p>
          <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[46px] leading-[1.22] tracking-[-0.01em]">
            次の開催は、<br className="sm:hidden" />
            <span className="brush-underline">アプリから。</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-10 lg:gap-14 items-center">
          {/* 左: 説明+CTA */}
          <div className="reveal">
            <p className="text-[14px] lg:text-[16px] leading-[2.1] text-[color:var(--color-ink)] mb-6 lg:mb-8 font-medium">
              開催日程、会場、参加費、現在の残席と男女比。
              最新の開催情報はすべてアプリの「会場」ページで確認できます。
            </p>
            <p className="text-[13px] lg:text-[14px] leading-[2] text-[color:var(--color-ink-soft)] mb-10 lg:mb-12">
              気になる会場はタップしてそのまま予約へ。登録は無料、参加は当日の現金またはPayPayでお支払いいただきます。
            </p>
            <a
              href={VENUES_URL}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center justify-center gap-2 px-8 py-[18px] rounded-full text-white text-[14.5px] font-black tracking-[0.08em]"
              style={{
                background: '#1C140E',
                boxShadow: '0 16px 36px -14px rgba(28,20,14,0.5)',
              }}
            >
              開催予定を見る
              <ArrowRightIcon size={14} color="#fff" />
            </a>
          </div>

          {/* 右: 会場一覧の実アプリ */}
          <div className="reveal flex items-center justify-center">
            <PhoneFrame route="/venues?preview=1" label="会場一覧" maxWidth={300} />
          </div>
        </div>
      </div>
    </section>
  );
}
