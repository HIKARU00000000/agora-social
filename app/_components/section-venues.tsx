import { PhoneFrame } from './phone-frame';
import { ArrowRightIcon, MapPinIcon } from './icons';
import { BlobBg } from './blob-bg';

const APP_URL = 'https://agora-social-system.vercel.app';
const VENUES_URL = `${APP_URL}/venues`;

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
      <BlobBg variant="warm" />

      <div className="relative max-w-6xl mx-auto px-5 lg:px-10">
        <div className="reveal text-center mb-12 lg:mb-14 max-w-[36rem] mx-auto">
          <span
            className="inline-flex items-center justify-center w-14 h-14 rounded-full mb-5"
            style={{ background: '#1C140E', color: '#fff' }}
          >
            <MapPinIcon size={24} />
          </span>
          <p className="text-[10.5px] font-black tracking-[0.45em] text-[color:var(--color-ink-meta)] mb-4">
            近くの開催を探す
          </p>
          <h2 className="font-display text-[28px] sm:text-[36px] lg:text-[48px] leading-[1.22] tracking-[-0.01em]">
            次の開催は、<br className="sm:hidden" />
            <span className="brush-underline">アプリから。</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-10 lg:gap-14 items-center">
          <div className="reveal">
            <p className="text-[14px] lg:text-[16px] leading-[2.1] text-[color:var(--color-ink)] mb-6 lg:mb-8 font-medium">
              開催日程、会場、参加費、現在の残席と男女比。<br />
              最新の開催情報はすべてアプリの「会場」ページで確認できます。
            </p>
            <p className="text-[13px] lg:text-[14px] leading-[2] text-[color:var(--color-ink-soft)] mb-10 lg:mb-12">
              気になる会場はタップしてそのまま予約へ。登録は無料、参加費は当日の現金または PayPay でお支払いいただきます。
            </p>

            {/* 黒いピル型 CTA (アプリの「自分のQRコードを表示」と同じ構造) */}
            <a
              href={VENUES_URL}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center justify-between gap-3 px-6 py-[16px] rounded-full text-white text-[14.5px] font-black tracking-[0.04em]"
              style={{
                background: '#1C140E',
                boxShadow: '0 18px 40px -14px rgba(28,20,14,0.5)',
                minWidth: 260,
              }}
            >
              <span className="flex items-center gap-3">
                <span
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full"
                  style={{ background: 'rgba(255,255,255,0.15)' }}
                >
                  <MapPinIcon size={16} />
                </span>
                <span>開催予定を見る</span>
              </span>
              <ArrowRightIcon size={16} color="#fff" />
            </a>
          </div>

          <div className="reveal flex items-center justify-center">
            <PhoneFrame route="/venues?preview=1" label="会場一覧" maxWidth={300} />
          </div>
        </div>
      </div>
    </section>
  );
}
