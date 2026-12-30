/**
 * 実績セクション (HERO直下) — with/tappleの「◯◯組マッチング」直後配置を踏襲。
 * 数字だけで信頼感を出す。地域・日時には触れない。
 */
const STATS = [
  { value: '30+', unit: '名', label: '累計参加者数', accent: '#FFE59E' },
  { value: '10+', unit: '組', label: 'マッチ成立組数', accent: '#FFCDB2' },
  { value: '90%+', unit: '', label: '参加者の再来希望率', accent: '#FFD3DE' },
  { value: '24', unit: 'h', label: 'マッチ後 平均連絡開始時間', accent: '#D5E1FF' },
];

export function SectionStats() {
  return (
    <section
      id="stats"
      className="relative overflow-hidden"
      style={{
        background: '#FBF7EC',
        padding: '80px 0 96px',
      }}
    >
      <div className="relative max-w-6xl mx-auto px-5 lg:px-10">
        <div className="reveal text-center max-w-[36rem] mx-auto mb-12 lg:mb-14">
          <p className="text-[10px] font-black tracking-[0.45em] text-[color:var(--color-ink-meta)] mb-3">
            ─ これまでの実績 ─
          </p>
          <h2 className="font-display text-[26px] sm:text-[32px] lg:text-[42px] leading-[1.25] tracking-[-0.01em]">
            小さくはじめて、<br className="sm:hidden" />
            <span className="brush-underline">確かに積み上げた。</span>
          </h2>
        </div>

        <div className="reveal-stagger grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {STATS.map((s) => (
            <div
              key={s.label}
              className="relative rounded-[22px] p-6 lg:p-8 bg-white overflow-hidden"
              style={{
                boxShadow: '0 12px 36px -22px rgba(28,20,14,0.3), 0 0 0 1px rgba(28,20,14,0.04)',
              }}
            >
              <span
                aria-hidden
                className="absolute top-0 right-0 w-24 h-24 rounded-bl-full"
                style={{ background: s.accent, opacity: 0.55 }}
              />
              <p className="relative flex items-baseline gap-1">
                <span className="font-display text-[42px] lg:text-[56px] leading-none tracking-[-0.025em]">
                  {s.value}
                </span>
                {s.unit && (
                  <span className="text-[12px] lg:text-[13px] font-bold text-[color:var(--color-ink-soft)]">
                    {s.unit}
                  </span>
                )}
              </p>
              <p className="relative mt-3 text-[11.5px] lg:text-[12.5px] leading-[1.7] text-[color:var(--color-ink-soft)]">
                {s.label}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-[11px] text-[color:var(--color-ink-meta)] leading-[1.9]">
          ※ サービス開始以降の累計値。最新値は随時更新しています。
        </p>
      </div>
    </section>
  );
}
