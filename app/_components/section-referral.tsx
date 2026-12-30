import { PhoneFrame } from './phone-frame';
import { ArrowRightIcon } from './icons';

const APP_URL = 'https://agora-social-system.vercel.app';
const REFERRAL_URL = `${APP_URL}/referral`;

/**
 * 友達紹介キャンペーン — 大きなバナー + 実アプリのモーダルを iframe で見せる。
 * 右: /qr?intro=1 のモーダル (アプリ内で実表示されているもの)。
 */
export function SectionReferral() {
  return (
    <section
      id="referral"
      className="relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #FFCDB2 0%, #FFAE9A 100%)',
        padding: '112px 0 128px',
      }}
    >
      {/* 背景の装飾 */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(600px 300px at 0% 0%, rgba(255,229,158,0.5), transparent 60%), radial-gradient(500px 250px at 100% 100%, rgba(217,79,79,0.18), transparent 60%)',
        }}
      />

      <div className="relative max-w-6xl mx-auto px-5 lg:px-10">
        <div className="reveal mb-12 lg:mb-14 text-center">
          <span
            className="inline-flex items-center gap-2 text-[10.5px] font-black tracking-[0.3em] text-white px-4 py-2 rounded-full mb-5"
            style={{
              background: 'linear-gradient(90deg, #E55E5E 0%, #D94F4F 100%)',
              boxShadow: '0 10px 28px -8px rgba(217,79,79,0.5)',
            }}
          >
            今だけ
            <span className="inline-block w-1 h-1 rounded-full bg-white/70" />
            紹介特典キャンペーン
          </span>
          <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[54px] leading-[1.18] tracking-[-0.02em]">
            紹介した人も、された人も。<br />
            <span className="brush-underline">お互いに ¥2,000。</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-14 items-center">
          {/* 左: 大きい訴求 */}
          <div className="reveal">
            <div
              className="relative rounded-[32px] p-7 lg:p-10 bg-white overflow-hidden"
              style={{
                boxShadow: '0 30px 70px -28px rgba(28,20,14,0.4), 0 0 0 1px rgba(28,20,14,0.04)',
              }}
            >
              {/* 大きな金額 */}
              <div className="flex items-baseline gap-2 mb-5">
                <span className="font-display text-[22px] lg:text-[26px] text-[color:var(--color-ink-soft)]">¥</span>
                <span className="font-display text-[68px] sm:text-[84px] lg:text-[108px] leading-none tracking-[-0.03em]">
                  2,000
                </span>
                <span className="font-display text-[22px] lg:text-[28px] text-[color:var(--color-ink-soft)] ml-1">
                  相当
                </span>
              </div>
              <p className="text-[13.5px] lg:text-[15px] leading-[2] text-[color:var(--color-ink-soft)] mb-6">
                あなたが友達を紹介すると、<strong className="text-[color:var(--color-ink)] font-black">あなたにも相手にも</strong>、
                それぞれ ¥1,000 のクーポンが2枚ずつ届きます。
              </p>

              <ul className="space-y-3 mb-8">
                <Bullet>イベント参加費に使える</Bullet>
                <Bullet>有効期限 60日間</Bullet>
                <Bullet>紹介人数の上限なし</Bullet>
                <Bullet>登録時に紹介コードを入れるだけ</Bullet>
              </ul>

              <a
                href={REFERRAL_URL}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center justify-center gap-2 px-7 py-[16px] rounded-full text-white text-[14px] font-black tracking-[0.08em] cta-shimmer"
                style={{
                  background: 'linear-gradient(90deg, #E55E5E 0%, #D94F4F 50%, #E55E5E 100%)',
                  boxShadow: '0 12px 32px -10px rgba(217,79,79,0.55)',
                }}
              >
                紹介キャンペーンの詳細
                <ArrowRightIcon size={14} color="#fff" />
              </a>
            </div>
          </div>

          {/* 右: アプリの実モーダル */}
          <div className="reveal flex items-center justify-center">
            <PhoneFrame
              route="/qr?preview=1&intro=1"
              label="友達紹介イントロモーダル"
              maxWidth={260}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3 text-[13px] lg:text-[14px] text-[color:var(--color-ink)] font-medium leading-[1.7]">
      <span
        aria-hidden
        className="flex-shrink-0 inline-flex items-center justify-center w-5 h-5 rounded-full mt-0.5"
        style={{ background: '#D94F4F', color: '#fff' }}
      >
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </span>
      {children}
    </li>
  );
}
