/**
 * 実績セクション — 本番データをそのまま掲載。
 * 「既に300人以上の仲間が使っている」証明として、HERO直下に配置。
 */
const STATS = [
  { value: '300', unit: '名', plus: true, label: '参加者数', accent: '#FFE59E' },
  { value: '89', unit: '組', plus: false, label: 'マッチ成立', accent: '#FFCDB2' },
  { value: '41', unit: '%', plus: false, label: 'マッチ率', accent: '#FFD3DE' },
  { value: '1,150', unit: '回', plus: true, label: 'QR交換回数', accent: '#D5E1FF' },
];

export function SectionStats() {
  return (
    <section
      id="stats"
      className="relative overflow-hidden"
      style={{ background: '#FBF7EC', padding: '96px 0 112px' }}
    >
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none opacity-[0.6]"
      >
        <div className="w-full h-full dot-grid" />
      </div>

      <div className="relative max-w-6xl mx-auto px-5 lg:px-10">
        <div className="reveal text-center max-w-[40rem] mx-auto mb-12 lg:mb-16">
          <p className="text-[10.5px] font-black tracking-[0.45em] text-[color:var(--color-ink-meta)] mb-4">
            これまでの実績
          </p>
          <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[46px] leading-[1.22] tracking-[-0.01em]">
            すでに、<br className="sm:hidden" />
            <span className="brush-underline">300人以上</span>が<br className="sm:hidden" />
            出会っています。
          </h2>
          <p className="mt-5 text-[13px] lg:text-[14px] leading-[2] text-[color:var(--color-ink-soft)]">
            数字は公式が実施したリアルイベントでの累計実績です。
          </p>
        </div>

        <div className="reveal-stagger grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {STATS.map((s) => (
            <div
              key={s.label}
              className="relative rounded-[22px] p-6 lg:p-8 bg-white overflow-hidden"
              style={{
                boxShadow: '0 16px 48px -24px rgba(28,20,14,0.35), 0 0 0 1px rgba(28,20,14,0.04)',
              }}
            >
              <span
                aria-hidden
                className="absolute top-0 right-0 w-24 h-24 rounded-bl-full"
                style={{ background: s.accent, opacity: 0.6 }}
              />
              <p className="relative flex items-baseline gap-1">
                <span className="font-display text-[42px] lg:text-[62px] leading-none tracking-[-0.025em]">
                  {s.value}
                </span>
                {s.plus && (
                  <span className="font-display text-[22px] lg:text-[28px] leading-none text-[color:var(--color-coral)]">+</span>
                )}
                <span className="text-[13px] lg:text-[14px] font-bold text-[color:var(--color-ink-soft)] ml-1">
                  {s.unit}
                </span>
              </p>
              <p className="relative mt-3 text-[12px] lg:text-[13px] leading-[1.7] text-[color:var(--color-ink-soft)] font-medium">
                {s.label}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-[11px] text-[color:var(--color-ink-meta)] leading-[1.9]">
          ※ 2026年に公式が開催したリアルイベントでの累計値。
        </p>
      </div>
    </section>
  );
}
