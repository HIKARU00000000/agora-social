const APP_URL = 'https://agora-social-system.vercel.app';
const VENUES_URL = `${APP_URL}/venues`;

/**
 * 開催情報 — 公式サイトでは具体日時/地域を本文に出さない。
 * アプリ側の /venues に導線を置き、必要な人だけ覗きに行けるようにする。
 */
export function SectionEvent() {
  return (
    <section
      id="event"
      className="relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #FBF7EC 0%, #FFE59E 100%)',
        padding: '96px 0 112px',
      }}
    >
      <div className="relative max-w-3xl mx-auto px-6 lg:px-10 text-center">
        <div className="reveal">
          <p className="text-[10px] font-black tracking-[0.45em] text-[color:var(--color-ink-meta)] mb-3">
            ─ 開催情報 ─
          </p>
          <h2 className="font-display text-[28px] lg:text-[36px] leading-[1.25] tracking-[-0.01em] mb-5">
            次に行けるイベントを<br className="sm:hidden" />
            見てみる。
          </h2>
          <p className="text-[13px] lg:text-[14px] leading-[2] text-[color:var(--color-ink-soft)] max-w-[28rem] mx-auto mb-10">
            開催予定の日程、会場、参加費はアプリ内でご確認いただけます。
          </p>

          <a
            href={VENUES_URL}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full text-[14px] font-black text-[color:var(--color-ink)] bg-white border border-[color:var(--color-ink-hair)] hover:border-[color:var(--color-ink)]/30 transition"
          >
            開催予定を見る
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round">
              <path d="M7 17 17 7" /><path d="M7 7h10v10" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
