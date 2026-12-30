const RESERVE_FORM_URL = 'https://forms.gle/placeholder';
// TODO: 2027/1/23 の実際の予約フォームURLに差し替え

/**
 * 次回イベントの大カード。
 * 1枚のクリーンなカード + 下部に強いCTA。
 * - 左: イベント詳細 (日時/会場/料金/残枠)
 * - 右: 地図 or ビジュアル
 * モバイルは縦積み。
 */
export function SectionEvent() {
  return (
    <section
      id="event"
      className="relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #FBF7EC 0%, #FFCDB2 100%)',
        padding: '96px 0 128px',
      }}
    >
      {/* 背景の装飾 */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-32 pointer-events-none"
        style={{
          background:
            'radial-gradient(500px 120px at 30% 0%, rgba(255,229,158,0.5), transparent), radial-gradient(500px 120px at 70% 0%, rgba(217,79,79,0.08), transparent)',
        }}
      />

      <div className="relative max-w-5xl mx-auto px-6 lg:px-10">
        <div className="reveal max-w-[34rem] mb-12 lg:mb-16">
          <p className="text-[10px] font-black tracking-[0.45em] text-[color:var(--color-ink-meta)] mb-3">
            ─ 次回イベント ─
          </p>
          <h2 className="font-display text-[32px] lg:text-[48px] leading-[1.18] tracking-[-0.01em]">
            次はこの日、<br />
            <span className="brush-underline">お待ちしています。</span>
          </h2>
        </div>

        <article
          className="reveal relative rounded-[32px] overflow-hidden bg-white grid grid-cols-1 lg:grid-cols-[1.2fr_1fr]"
          style={{
            boxShadow: '0 40px 100px -30px rgba(28,20,14,0.3), 0 0 0 1px rgba(28,20,14,0.05)',
          }}
        >
          {/* 左: 詳細 */}
          <div className="p-8 lg:p-12 flex flex-col">
            {/* バッジ */}
            <div className="flex items-center gap-2 mb-6">
              <span
                className="inline-flex items-center gap-1.5 text-[10.5px] font-black tracking-[0.2em] text-white px-3 py-1.5 rounded-full"
                style={{ background: '#D94F4F' }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-white" />
                予約受付中
              </span>
              <span
                className="text-[10.5px] font-black tracking-[0.2em] text-[color:var(--color-coral-dark)] px-3 py-1.5 rounded-full border"
                style={{ borderColor: 'rgba(217,79,79,0.3)' }}
              >
                20代限定
              </span>
            </div>

            {/* 日付の大見出し */}
            <div className="mb-6">
              <p className="font-serif italic text-[14px] text-[color:var(--color-ink-meta)] mb-1" style={{ letterSpacing: '0.1em' }}>
                January 23, 2027
              </p>
              <p className="font-display text-[48px] lg:text-[64px] leading-[1] tracking-[-0.02em]">
                1<span className="text-[32px] lg:text-[42px] text-[color:var(--color-ink-soft)] mx-1">月</span>
                23<span className="text-[32px] lg:text-[42px] text-[color:var(--color-ink-soft)] ml-1">日</span>
                <span className="text-[26px] lg:text-[32px] text-[color:var(--color-ink-soft)] ml-2">(土)</span>
              </p>
              <p className="mt-2 text-[14px] lg:text-[16px] font-bold text-[color:var(--color-ink)]">
                12:00 – 16:00 <span className="text-[color:var(--color-ink-soft)] font-medium ml-1">(4時間)</span>
              </p>
            </div>

            <h3 className="font-display text-[20px] lg:text-[24px] leading-[1.3] mb-2">
              20代限定 お昼の飲み会 × リアルマッチング
            </h3>
            <p className="text-[13px] leading-[2] text-[color:var(--color-ink-soft)] mb-6">
              カフェ貸し切り・軽食とドリンク付き。1人参加 OK、席は運営側で調整します。
            </p>

            {/* 詳細リスト */}
            <dl className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-3 text-[12.5px] mb-8">
              <dt className="font-bold text-[color:var(--color-ink-meta)]">会場</dt>
              <dd className="text-[color:var(--color-ink)]">名古屋市 大須 · CAFE TOLAND (貸切)</dd>
              <dt className="font-bold text-[color:var(--color-ink-meta)]">定員</dt>
              <dd className="text-[color:var(--color-ink)]">男女計 24 名ほど</dd>
              <dt className="font-bold text-[color:var(--color-ink-meta)]">参加費</dt>
              <dd className="text-[color:var(--color-ink)]">
                男性 <strong className="font-black">¥2,500</strong> ／ 女性 <strong className="font-black">¥1,500</strong>
                <span className="block text-[11px] text-[color:var(--color-ink-meta)] mt-1">飲み放題プラン +¥1,000 選択可</span>
              </dd>
              <dt className="font-bold text-[color:var(--color-ink-meta)]">支払い</dt>
              <dd className="text-[color:var(--color-ink)]">当日現金 or PayPay</dd>
            </dl>

            {/* CTA */}
            <a
              href={RESERVE_FORM_URL}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center justify-center gap-2 px-7 py-5 rounded-full text-white text-[15px] font-black tracking-[0.1em] cta-shimmer"
              style={{
                background: 'linear-gradient(90deg, #E55E5E 0%, #D94F4F 50%, #E55E5E 100%)',
                boxShadow: '0 18px 40px -14px rgba(217,79,79,0.55)',
              }}
            >
              この日程で予約する
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round">
                <path d="M5 12h14" /><path d="m13 6 6 6-6 6" />
              </svg>
            </a>
          </div>

          {/* 右: ビジュアル (会場のムード) */}
          <div
            className="relative min-h-[260px] lg:min-h-0 overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #1C140E 0%, #3D2B1F 100%)',
            }}
          >
            {/* 窓風の格子 */}
            <div
              aria-hidden
              className="absolute inset-6 lg:inset-10 rounded-2xl"
              style={{
                background: 'linear-gradient(180deg, rgba(255,229,158,0.45) 0%, rgba(255,205,178,0.35) 60%, transparent 100%)',
                boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.1)',
              }}
            />
            {/* ランタンのような光 */}
            <div
              aria-hidden
              className="absolute w-32 h-32 rounded-full"
              style={{
                top: '28%',
                left: '40%',
                background: 'radial-gradient(circle, rgba(255,229,158,0.6), transparent 70%)',
                filter: 'blur(6px)',
                animation: 'float-y 4s ease-in-out infinite',
              }}
            />
            <div
              aria-hidden
              className="absolute w-24 h-24 rounded-full"
              style={{
                top: '12%',
                right: '18%',
                background: 'radial-gradient(circle, rgba(217,79,79,0.5), transparent 70%)',
                filter: 'blur(6px)',
                animation: 'float-y 5s ease-in-out infinite 1s',
              }}
            />
            {/* 会場名クレジット */}
            <div className="absolute bottom-6 left-6 right-6 text-white/80">
              <p className="font-serif italic text-[13px] lg:text-[14px]" style={{ letterSpacing: '0.1em' }}>
                Venue
              </p>
              <p className="font-display text-[20px] lg:text-[22px] mt-1 leading-[1.3]">
                CAFE TOLAND
              </p>
              <p className="text-[11px] mt-1 opacity-70">名古屋市中区大須 · 地下鉄 上前津駅 徒歩5分</p>
            </div>
          </div>
        </article>

        {/* 小さい追補: 同行者/キャンセル規定へ */}
        <p className="reveal mt-6 text-center text-[11px] text-[color:var(--color-ink-soft)]">
          同行者は予約時に一緒に登録できます。キャンセルは開催前日まで無料で可能。
        </p>
      </div>
    </section>
  );
}
