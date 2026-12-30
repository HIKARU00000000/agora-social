/**
 * 実績 — 数字のみ。地域・日時などの特定情報は含めない。
 * 数字は現時点のプレースホルダー。ユーザーから実数字を受領次第差し替え。
 */
export function SectionRecord() {
  return (
    <section
      id="record"
      className="relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #FBF7EC 0%, #FFF3E0 100%)',
        padding: '96px 0 112px',
      }}
    >
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, transparent 0 60px, rgba(28,20,14,0.015) 60px 61px)',
        }}
      />

      <div className="relative max-w-5xl mx-auto px-6 lg:px-10">
        <div className="reveal max-w-[34rem]">
          <p className="text-[10px] font-black tracking-[0.45em] text-[color:var(--color-ink-meta)] mb-3">
            ─ 数字で見る AGORA ─
          </p>
          <h2 className="font-display text-[32px] lg:text-[48px] leading-[1.18] tracking-[-0.01em]">
            これまで、<br />
            <span className="brush-underline">積み上げてきたもの。</span>
          </h2>
        </div>

        <div className="reveal-stagger mt-12 lg:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          <StatCard value="30+" unit="名" label="累計参加者数 ※" accent="#FFE59E" />
          <StatCard value="10+" unit="組" label="マッチ成立組数 ※" accent="#FFCDB2" />
          <StatCard value="90%+" unit="" label="参加者の再来希望率 ※" accent="#FFD3DE" />
          <StatCard value="24" unit="h" label="マッチ後 平均連絡開始時間" accent="#D5E1FF" />
        </div>

        <p className="mt-8 text-[11px] text-[color:var(--color-ink-meta)] leading-[1.9] max-w-[32rem]">
          ※ 数字はサービス開始以降の累計値。最新値は随時更新しています。
        </p>
      </div>
    </section>
  );
}

function StatCard({
  value,
  unit,
  label,
  accent,
}: {
  value: string;
  unit: string;
  label: string;
  accent: string;
}) {
  return (
    <div
      className="relative rounded-2xl p-6 lg:p-7 bg-white overflow-hidden"
      style={{
        boxShadow: '0 14px 40px -24px rgba(28,20,14,0.3), 0 0 0 1px rgba(28,20,14,0.04)',
      }}
    >
      <span
        aria-hidden
        className="absolute top-0 right-0 w-20 h-20 rounded-bl-full"
        style={{ background: accent, opacity: 0.55 }}
      />
      <p className="relative flex items-baseline gap-1">
        <span className="font-display text-[42px] lg:text-[54px] leading-none tracking-[-0.02em]">{value}</span>
        {unit && <span className="text-[11px] lg:text-[12px] font-bold text-[color:var(--color-ink-soft)]">{unit}</span>}
      </p>
      <p className="relative mt-3 text-[11.5px] lg:text-[12px] leading-[1.7] text-[color:var(--color-ink-soft)]">
        {label}
      </p>
    </div>
  );
}
