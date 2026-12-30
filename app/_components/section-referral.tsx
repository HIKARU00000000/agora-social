import { PhoneFrame } from './phone-frame';
import { ArrowRightIcon, GiftIcon } from './icons';
import { BlobBg } from './blob-bg';

const APP_URL = 'https://agora-social-system.vercel.app';
const REFERRAL_URL = `${APP_URL}/referral`;

/**
 * 友達紹介キャンペーン。
 * アプリのマイページに実装されている「友達紹介で ¥2,000 クーポン」カードを
 * サイトのヒーロー級のブロックとして拡大再現する。
 * - 大きなグラデーションカード (ゴールド→ピーチ)
 * - 大見出し「友達紹介で」+ 赤で「¥2,000 クーポン」
 * - 白いピルボタン「詳細を見る」+ 赤丸矢印
 * - 右に実アプリの紹介モーダル iframe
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
      <BlobBg variant="warm" />

      <div className="relative max-w-6xl mx-auto px-5 lg:px-10">
        <div className="reveal text-center mb-12 lg:mb-14">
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
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-14 items-center">
          {/* 左: アプリのカードそっくりに作る大きな訴求カード */}
          <div className="reveal">
            <div
              className="relative rounded-[32px] p-8 lg:p-11 overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, #FFE59E 0%, #FFCDB2 60%, #FFAE9A 100%)',
                boxShadow: '0 40px 100px -40px rgba(28,20,14,0.5), 0 0 0 1px rgba(255,255,255,0.4) inset',
              }}
            >
              {/* 装飾スパーク */}
              <span
                aria-hidden
                className="absolute top-6 right-8 text-[color:var(--color-ink)] opacity-40"
                style={{ fontSize: 14 }}
              >
                ✦
              </span>
              <span
                aria-hidden
                className="absolute bottom-16 right-14 text-[color:var(--color-ink)] opacity-30"
                style={{ fontSize: 10 }}
              >
                ✦
              </span>
              <span
                aria-hidden
                className="absolute top-20 right-20 text-[color:var(--color-ink)] opacity-25"
                style={{ fontSize: 8 }}
              >
                ✦
              </span>

              {/* タイトル */}
              <div className="flex items-start gap-3 mb-6 lg:mb-7">
                <span
                  className="inline-flex items-center justify-center w-11 h-11 rounded-full flex-shrink-0 mt-1"
                  style={{ background: '#1C140E', color: '#fff' }}
                >
                  <GiftIcon size={20} />
                </span>
                <div>
                  <p className="font-display text-[30px] sm:text-[36px] lg:text-[44px] leading-[1.2] tracking-[-0.015em]">
                    友達紹介で
                  </p>
                  <p
                    className="font-display text-[34px] sm:text-[42px] lg:text-[54px] leading-[1.1] tracking-[-0.025em] mt-1"
                    style={{ color: '#D94F4F' }}
                  >
                    ¥2,000 クーポン
                  </p>
                </div>
              </div>

              <p className="text-[13.5px] lg:text-[15px] leading-[2] text-[color:var(--color-ink)] font-medium mb-8">
                紹介した人も、された人も、<strong className="font-black">お互いに ¥2,000</strong> 分のクーポンを獲得。
                登録時に紹介コードを入れるだけで、お互いの初回参加費に使えます。
              </p>

              {/* アプリの「詳細を見る」ピルボタンを完全再現 */}
              <a
                href={REFERRAL_URL}
                target="_blank"
                rel="noopener"
                className="flex items-center justify-between gap-3 rounded-full bg-white pl-6 pr-2 py-2 font-black text-[14.5px] lg:text-[15px] text-[color:var(--color-ink)]"
                style={{ boxShadow: '0 10px 24px -10px rgba(28,20,14,0.2)' }}
              >
                <span>詳細を見る</span>
                <span
                  className="inline-flex items-center justify-center w-11 h-11 rounded-full flex-shrink-0"
                  style={{ background: '#D94F4F', color: '#fff' }}
                >
                  <ArrowRightIcon size={16} color="#fff" />
                </span>
              </a>

              {/* 底部の小字 */}
              <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-[11px] text-[color:var(--color-ink-soft)] font-medium">
                <li>有効期限 60日</li>
                <li>・</li>
                <li>紹介人数の上限なし</li>
                <li>・</li>
                <li>¥1,000 × 2 枚</li>
              </ul>
            </div>
          </div>

          {/* 右: 実アプリの紹介モーダル */}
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
