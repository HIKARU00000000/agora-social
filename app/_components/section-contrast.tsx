import { PeopleIcon, DoorIcon, QrIcon } from './icons';

/**
 * 差別化比較セクション — 「よくあるマッチングアプリ vs AGORA」。
 * 横並びで同じ情報構造を見せて、順番の違いを強調する。
 */
const APP_FLOW = [
  { n: '1', text: 'プロフィールを作る' },
  { n: '2', text: '写真でひたすらスワイプ' },
  { n: '3', text: 'テキストで何度もやり取り' },
  { n: '4', text: 'やっと実際に会う' },
];

const AGORA_FLOW = [
  { n: '1', text: 'イベントに参加 (リアル)', icon: DoorIcon },
  { n: '2', text: '会場で実際に話す', icon: PeopleIcon },
  { n: '3', text: '気になる人のQRを読み取り', icon: QrIcon },
  { n: '4', text: '両想いで連絡先が開示', highlight: true },
];

export function SectionContrast() {
  return (
    <section
      id="contrast"
      className="relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #FBF7EC 0%, #FFF3E0 100%)',
        padding: '96px 0 112px',
      }}
    >
      <div className="relative max-w-6xl mx-auto px-5 lg:px-10">
        <div className="reveal text-center max-w-[40rem] mx-auto mb-14 lg:mb-16">
          <p className="text-[10.5px] font-black tracking-[0.45em] text-[color:var(--color-ink-meta)] mb-4">
            他のアプリと何が違うのか
          </p>
          <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[46px] leading-[1.22] tracking-[-0.01em]">
            <span className="brush-underline">会う順番</span>が<br className="sm:hidden" />
            逆なんです。
          </h2>
          <p className="mt-5 text-[13px] lg:text-[14px] leading-[2] text-[color:var(--color-ink-soft)]">
            「文字でやり取り → 会う」ではなく、「会う → 文字」。<br />
            写真と自己紹介だけで判断する時間を、短く。
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-6 items-stretch">
          {/* 左: よくあるアプリ */}
          <article
            className="reveal relative rounded-[28px] p-7 lg:p-10 bg-white/70 border border-[color:var(--color-ink-hair)]"
            style={{ backdropFilter: 'blur(6px)' }}
          >
            <p className="text-[10.5px] font-black tracking-[0.3em] text-[color:var(--color-ink-meta)] mb-3">
              よくあるマッチングアプリ
            </p>
            <h3 className="font-display text-[22px] lg:text-[26px] leading-[1.35] mb-6 text-[color:var(--color-ink-soft)]">
              会うまでが長い。<br />
              <s>実際に会ってみたら</s>違う。
            </h3>

            <ol className="space-y-4">
              {APP_FLOW.map((f, i) => (
                <li key={i} className="flex items-start gap-4">
                  <span
                    className="flex-shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-full font-black text-[12px]"
                    style={{ background: 'rgba(28,20,14,0.08)', color: 'rgba(28,20,14,0.45)' }}
                  >
                    {f.n}
                  </span>
                  <span className="text-[14px] text-[color:var(--color-ink-soft)] leading-[1.75] pt-1.5">
                    {f.text}
                  </span>
                </li>
              ))}
            </ol>
          </article>

          {/* 右: AGORA */}
          <article
            className="reveal relative rounded-[28px] p-7 lg:p-10 bg-white"
            style={{
              boxShadow: '0 30px 70px -28px rgba(217,79,79,0.4), 0 0 0 2px #D94F4F inset',
            }}
          >
            <p className="text-[10.5px] font-black tracking-[0.3em] mb-3" style={{ color: '#D94F4F' }}>
              AGORA のリアルマッチング
            </p>
            <h3 className="font-display text-[22px] lg:text-[28px] leading-[1.3] mb-6">
              まず<span className="brush-underline">会って、</span><br />
              話してから、繋がる。
            </h3>

            <ol className="space-y-4">
              {AGORA_FLOW.map((f, i) => (
                <li key={i} className="flex items-start gap-4">
                  <span
                    className="flex-shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-full font-black text-[12px]"
                    style={{
                      background: f.highlight ? '#D94F4F' : '#1C140E',
                      color: '#fff',
                    }}
                  >
                    {f.n}
                  </span>
                  <span className="flex items-center gap-2 pt-1.5">
                    <span className={`text-[14px] text-[color:var(--color-ink)] leading-[1.75] ${f.highlight ? 'font-black' : 'font-bold'}`}>
                      {f.text}
                    </span>
                    {f.icon && (
                      <span className="text-[color:var(--color-ink-meta)]">
                        <f.icon size={16} />
                      </span>
                    )}
                  </span>
                </li>
              ))}
            </ol>
          </article>
        </div>
      </div>
    </section>
  );
}
