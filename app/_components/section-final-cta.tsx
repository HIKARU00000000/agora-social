const APP_URL = 'https://agora-social-system.vercel.app';

/**
 * ページ末尾の最終CTA。
 * 「先にアプリを試す」導線をメインに、イベント予約も隣に添える。
 * 大きなアーチの影を下敷きにして、締めの重さを出す。
 */
export function SectionFinalCta() {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #FFCDB2 0%, #FFE59E 100%)',
        padding: '112px 0 128px',
      }}
    >
      {/* 背景のソフトな光 */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(500px 240px at 50% 10%, rgba(255,255,255,0.5), transparent 70%)',
        }}
      />

      <div className="relative max-w-4xl mx-auto px-6 lg:px-10 text-center reveal">
        <p className="text-[10px] font-black tracking-[0.5em] text-[color:var(--color-ink-meta)] mb-4">
          ─ まずは触ってみよう ─
        </p>
        <h2 className="font-display text-[30px] sm:text-[40px] lg:text-[54px] leading-[1.18] tracking-[-0.01em] mb-6">
          当日の予定がまだでも、<br />
          <span className="brush-underline">アプリは今すぐ試せる。</span>
        </h2>
        <p className="text-[13.5px] lg:text-[14.5px] leading-[2] text-[color:var(--color-ink-soft)] max-w-[32rem] mx-auto mb-10">
          LINE で1分で登録できます。会場に来る日が決まる前にプロフィールを整えておけば、
          当日はそのまま使えます。
        </p>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
          <a
            href={APP_URL}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center justify-center gap-2 px-8 py-5 rounded-full text-white text-[14.5px] font-black tracking-[0.08em] cta-shimmer"
            style={{
              background: 'linear-gradient(90deg, #1C140E 0%, #3D2B1F 50%, #1C140E 100%)',
              boxShadow: '0 20px 50px -18px rgba(28,20,14,0.6)',
            }}
          >
            アプリを試す
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round">
              <path d="M5 12h14" /><path d="m13 6 6 6-6 6" />
            </svg>
          </a>
          <a
            href="#event"
            className="inline-flex items-center justify-center gap-2 px-7 py-5 rounded-full text-[14px] font-bold text-[color:var(--color-ink)] bg-white border border-[color:var(--color-ink-hair)]"
          >
            次回イベントを予約
          </a>
        </div>

        <p className="mt-10 text-[11.5px] text-[color:var(--color-ink-soft)] leading-[1.9]">
          アプリを先に試すと、当日会場での登録もスムーズです。
        </p>
      </div>
    </section>
  );
}
