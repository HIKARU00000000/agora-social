/**
 * 実績 — 過去のテスト運用の数字を見せる。
 * ※ 数字は暫定プレースホルダー。本番反映前にユーザーから正確な数値を受領する。
 * 体験談・声は未取得のためここでは扱わない。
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
      {/* 背景の装飾ライン */}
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
            ─ これまでの実績 ─
          </p>
          <h2 className="font-display text-[32px] lg:text-[48px] leading-[1.18] tracking-[-0.01em]">
            数字で見る、<br />
            <span className="brush-underline">AGORAの歩み。</span>
          </h2>
          <p className="mt-5 text-[13px] lg:text-[14px] leading-[2] text-[color:var(--color-ink-soft)]">
            2026年9月から名古屋・大須で開催しているリアルマッチング。
            <br />
            小さく始めて、少しずつ広げてきました。
          </p>
        </div>

        {/* 数字グリッド */}
        <div className="reveal-stagger mt-12 lg:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          <StatCard value="複数回" unit="開催" label="2026年9月〜継続開催" accent="#FFE59E" />
          <StatCard value="30+" unit="名" label="参加してくれた人の累計 ※" accent="#FFCDB2" />
          <StatCard value="10+" unit="組" label="マッチ成立した組数 ※" accent="#FFD3DE" />
          <StatCard value="4" unit="時間" label="1回の開催時間" accent="#D5E1FF" />
        </div>

        <p className="mt-8 text-[11px] text-[color:var(--color-ink-meta)] leading-[1.9] max-w-[32rem]">
          ※ 数字は 2026年9月開催分までの累計。最新の数字は随時更新しています。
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
      {/* アクセントコーナー */}
      <span
        aria-hidden
        className="absolute top-0 right-0 w-20 h-20 rounded-bl-full"
        style={{ background: accent, opacity: 0.55 }}
      />
      <p className="relative flex items-baseline gap-1">
        <span className="font-display text-[42px] lg:text-[54px] leading-none tracking-[-0.02em]">{value}</span>
        <span className="text-[11px] lg:text-[12px] font-bold text-[color:var(--color-ink-soft)]">{unit}</span>
      </p>
      <p className="relative mt-3 text-[11.5px] lg:text-[12px] leading-[1.7] text-[color:var(--color-ink-soft)]">
        {label}
      </p>
    </div>
  );
}
