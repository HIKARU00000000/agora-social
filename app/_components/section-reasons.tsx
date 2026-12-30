import { PeopleIcon, DoorIcon, QrIcon } from './icons';

/**
 * 選ばれる理由 3点 — with/tappleの「選ばれる3つの理由」を踏襲。
 * AGORA の差別化ポイントを3つに絞って見せる。
 * アイコンはアプリの BottomNav と同じものをそのまま使用。
 */
const REASONS = [
  {
    no: '01',
    title: '「まず会う」を仕組みにした',
    body: 'プロフィールを無限にスワイプする代わりに、リアルイベントで同時に何人もと話せる。顔・声・空気で判断してから、連絡先の話に進めます。',
    Icon: PeopleIcon,
    accent: '#FFE59E',
  },
  {
    no: '02',
    title: '運営が場を整える',
    body: 'スタッフが席配置、話題、男女比を事前に調整。ひとり参加でも自然に馴染めるよう、最初のきっかけだけはこちらで用意します。',
    Icon: DoorIcon,
    accent: '#FFCDB2',
  },
  {
    no: '03',
    title: 'QR 1枚で、面倒ゼロ',
    body: 'ID 検索もフォロー申請もいりません。目の前の人の QR を読み取るだけで、プロフィール閲覧→いいね→マッチが完結します。',
    Icon: QrIcon,
    accent: '#FFD3DE',
  },
];

export function SectionReasons() {
  return (
    <section
      id="reasons"
      className="relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #FBF7EC 0%, #FFF3E0 100%)',
        padding: '96px 0 112px',
      }}
    >
      <div className="relative max-w-6xl mx-auto px-5 lg:px-10">
        <div className="reveal text-center max-w-[38rem] mx-auto mb-14 lg:mb-16">
          <p className="text-[10px] font-black tracking-[0.45em] text-[color:var(--color-ink-meta)] mb-3">
            ─ 選ばれる3つの理由 ─
          </p>
          <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[46px] leading-[1.22] tracking-[-0.01em]">
            アプリの中で完結しない、<br />
            <span className="brush-underline">リアル前提</span>の設計。
          </h2>
        </div>

        <div className="reveal-stagger grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-6">
          {REASONS.map((r) => (
            <article
              key={r.no}
              className="relative rounded-[24px] p-7 lg:p-8 bg-white overflow-hidden flex flex-col"
              style={{
                boxShadow: '0 14px 40px -24px rgba(28,20,14,0.3), 0 0 0 1px rgba(28,20,14,0.04)',
              }}
            >
              {/* アクセント */}
              <span
                aria-hidden
                className="absolute -top-10 -right-10 w-32 h-32 rounded-full"
                style={{ background: r.accent, opacity: 0.6 }}
              />

              {/* 番号 */}
              <p
                className="relative font-serif italic text-[52px] lg:text-[60px] leading-none mb-5 text-[color:var(--color-ink-meta)]"
                style={{ letterSpacing: '0.02em' }}
              >
                {r.no}
              </p>

              {/* アイコン (アプリと同じもの) */}
              <span
                className="relative inline-flex items-center justify-center w-14 h-14 rounded-full mb-5"
                style={{ background: '#1C140E', color: '#fff' }}
              >
                <r.Icon size={26} />
              </span>

              <h3 className="relative font-display text-[19px] lg:text-[21px] leading-[1.35] mb-4">
                {r.title}
              </h3>
              <p className="relative text-[12.5px] lg:text-[13.5px] leading-[2] text-[color:var(--color-ink-soft)]">
                {r.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
