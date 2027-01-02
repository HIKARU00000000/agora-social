import { HeartIcon, QrIcon, PeopleIcon, SoloPersonIcon } from './stat-icons';

/**
 * 実績セクション。
 * アプリの「会った人」ページのステータス3カードと同じスタイル:
 * - クリーム背景の角丸カード
 * - 丸いカラフルアイコンバッジ (赤・金茶・緑・黒)
 * - 数字 + ラベル
 * - 上にひとつ大きなカード、下に3枚、という2段構成 (アプリと同じ配置)
 */
const STATS = [
  { value: '300', unit: '名', suffix: '以上', label: '参加者', Icon: PeopleIcon, bg: '#2E7D56' },
  { value: '1,150', unit: '回', label: 'QR交換', Icon: QrIcon, bg: '#8B6E2F' },
  { value: '8', unit: '割', suffix: '以上', label: '1人参加', Icon: SoloPersonIcon, bg: '#1C140E' },
];

export function SectionStats() {
  return (
    <section
      id="stats"
      className="relative overflow-hidden"
      style={{
        background: 'transparent',
        padding: '96px 0 48px',
      }}
    >

      <div className="relative max-w-6xl mx-auto px-5 lg:px-10">
        {/* 見出し — モバイルは日付を独立行で読める大きさに */}
        <div className="reveal text-center max-w-[42rem] mx-auto mb-10 lg:mb-14">
          <h2 className="font-display text-[30px] sm:text-[40px] lg:text-[60px] leading-[1.18] tracking-[-0.015em]">
            前回の<span className="brush-underline">実績</span>
          </h2>
          <p
            className="mt-2 text-[11.5px] sm:text-[12px] lg:text-[13px] font-bold"
            style={{
              fontFamily: 'var(--font-sans)',
              color: 'var(--color-ink-meta)',
              letterSpacing: '0.04em',
            }}
          >
            2026.11.14–15 開催
          </p>
        </div>

        {/* 大きな目玉カード (マッチ成立) — reveal-pop でより派手に出す */}
        <div
          className="reveal-pop relative rounded-[28px] p-8 lg:p-10 mb-5 lg:mb-6 overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #FBF7EC 0%, #FFF3E0 100%)',
            boxShadow: '0 20px 56px -24px rgba(28,20,14,0.3), 0 0 0 1px rgba(28,20,14,0.04)',
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-6 items-center">
            <div>
              <p className="text-[11px] font-black tracking-[0.3em] text-[color:var(--color-coral)] mb-2">
                マッチ成立
              </p>
              <p className="font-display text-[64px] sm:text-[80px] lg:text-[110px] leading-none tracking-[-0.03em] flex items-baseline gap-2">
                89<span className="text-[32px] lg:text-[44px] text-[color:var(--color-ink-soft)]">組</span>
              </p>
              <p className="mt-3 text-[13px] lg:text-[14px] leading-[1.9] text-[color:var(--color-ink-soft)] max-w-[28rem]">
                スワイプで選んだ相手じゃない。<br />
                会ってから、繋がった組数。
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
              <HeartIcon size={44} />
            </span>
          </div>
        </div>

        {/* 3カード横並び — モバイルはアイコン+ラベルを縦積みで狭い幅に収める */}
        <div className="reveal-stagger grid grid-cols-3 gap-2.5 sm:gap-3 lg:gap-6">
          {STATS.map((s) => (
            <article
              key={s.label}
              className="relative rounded-[18px] lg:rounded-[22px] p-3.5 sm:p-4 lg:p-7 bg-[#FBF7EC] overflow-hidden"
              style={{
                boxShadow: '0 12px 32px -22px rgba(28,20,14,0.28), 0 0 0 1px rgba(28,20,14,0.04)',
              }}
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-1.5 sm:gap-2 mb-2.5 sm:mb-3 lg:mb-4">
                <span
                  className="inline-flex items-center justify-center w-8 h-8 lg:w-10 lg:h-10 rounded-full flex-shrink-0"
                  style={{ background: s.bg, color: '#fff' }}
                >
                  <s.Icon size={15} />
                </span>
                <p className="text-[10.5px] sm:text-[11px] lg:text-[12.5px] text-[color:var(--color-ink-soft)] font-bold leading-tight whitespace-nowrap">
                  {s.label}
                </p>
              </div>
              <p className="flex items-baseline gap-0.5 whitespace-nowrap">
                <span className="font-display text-[22px] sm:text-[28px] lg:text-[42px] leading-none tracking-[-0.02em]">
                  {s.value}
                </span>
                <span className="text-[9.5px] sm:text-[10.5px] lg:text-[12px] font-bold text-[color:var(--color-ink-soft)] ml-0.5">
                  {s.unit}
                  {s.suffix}
                </span>
              </p>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
