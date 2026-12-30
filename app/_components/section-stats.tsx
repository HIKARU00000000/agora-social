import { HeartIcon, QrIcon, PeopleIcon, StarBadgeIcon } from './stat-icons';
import { BlobBg } from './blob-bg';

/**
 * 実績セクション。
 * アプリの「会った人」ページのステータス3カードと同じスタイル:
 * - クリーム背景の角丸カード
 * - 丸いカラフルアイコンバッジ (赤・金茶・緑・黒)
 * - 数字 + ラベル
 * - 上にひとつ大きなカード、下に3枚、という2段構成 (アプリと同じ配置)
 */
const STATS = [
  { value: '89', unit: '組', label: 'マッチ成立', Icon: HeartIcon, bg: '#D94F4F' },
  { value: '1,150', unit: '回', plus: true, label: 'QR交換', Icon: QrIcon, bg: '#8B6E2F' },
  { value: '300', unit: '名', plus: true, label: '参加者数', Icon: PeopleIcon, bg: '#2E7D56' },
];

export function SectionStats() {
  return (
    <section
      id="stats"
      className="relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #FFE59E 0%, #FFCDB2 100%)',
        padding: '96px 0 112px',
      }}
    >
      <BlobBg variant="default" />

      <div className="relative max-w-6xl mx-auto px-5 lg:px-10">
        {/* 大見出し */}
        <div className="reveal text-center max-w-[42rem] mx-auto mb-10 lg:mb-14">
          <p className="text-[10.5px] font-black tracking-[0.45em] text-[color:var(--color-ink-meta)] mb-4">
            これまでの実績
          </p>
          <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[52px] leading-[1.18] tracking-[-0.015em]">
            すでに<span className="brush-underline">300人以上</span>が、<br />
            AGORAで出会っています。
          </h2>
        </div>

        {/* 大きな目玉カード (マッチ率) */}
        <div
          className="reveal relative rounded-[28px] p-8 lg:p-10 mb-5 lg:mb-6 overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #FBF7EC 0%, #FFF3E0 100%)',
            boxShadow: '0 20px 56px -24px rgba(28,20,14,0.3), 0 0 0 1px rgba(28,20,14,0.04)',
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-6 items-center">
            <div>
              <p className="text-[11px] font-black tracking-[0.3em] text-[color:var(--color-coral)] mb-2">
                マッチ率
              </p>
              <p className="font-display text-[64px] sm:text-[80px] lg:text-[110px] leading-none tracking-[-0.03em] flex items-baseline gap-2">
                41<span className="text-[32px] lg:text-[44px] text-[color:var(--color-ink-soft)]">%</span>
              </p>
              <p className="mt-3 text-[13px] lg:text-[14px] leading-[1.9] text-[color:var(--color-ink-soft)] max-w-[28rem]">
                会場で話した人のうち、両想いになる割合。文字だけのやり取りでは生まれない、顔を見て話した時間だからこその数字です。
              </p>
            </div>

            {/* 右側の装飾バッジ */}
            <span
              className="hidden lg:inline-flex items-center justify-center w-28 h-28 rounded-full"
              style={{
                background: 'linear-gradient(135deg, #D94F4F 0%, #FF9B8E 100%)',
                color: '#fff',
                boxShadow: '0 20px 40px -14px rgba(217,79,79,0.5)',
              }}
            >
              <StarBadgeIcon size={44} />
            </span>
          </div>
        </div>

        {/* 3カード横並び */}
        <div className="reveal-stagger grid grid-cols-3 gap-3 lg:gap-6">
          {STATS.map((s) => (
            <article
              key={s.label}
              className="relative rounded-[22px] p-5 lg:p-7 bg-[#FBF7EC] overflow-hidden"
              style={{
                boxShadow: '0 12px 32px -22px rgba(28,20,14,0.28), 0 0 0 1px rgba(28,20,14,0.04)',
              }}
            >
              <span
                className="inline-flex items-center justify-center w-11 h-11 lg:w-12 lg:h-12 rounded-full mb-3 lg:mb-4"
                style={{ background: s.bg, color: '#fff' }}
              >
                <s.Icon size={20} />
              </span>
              <p className="flex items-baseline gap-0.5">
                <span className="font-display text-[26px] sm:text-[32px] lg:text-[42px] leading-none tracking-[-0.02em]">
                  {s.value}
                </span>
                {s.plus && (
                  <span className="font-display text-[14px] lg:text-[20px] leading-none text-[color:var(--color-coral)]">+</span>
                )}
                <span className="text-[10.5px] lg:text-[12px] font-bold text-[color:var(--color-ink-soft)] ml-1">
                  {s.unit}
                </span>
              </p>
              <p className="text-[11px] lg:text-[12.5px] text-[color:var(--color-ink-soft)] font-medium mt-1 lg:mt-2">
                {s.label}
              </p>
            </article>
          ))}
        </div>

        <p className="mt-8 text-center text-[11px] text-[color:var(--color-ink-meta)] leading-[1.9]">
          ※ 2026年に公式が開催したリアルイベントでの累計値。
        </p>
      </div>
    </section>
  );
}
