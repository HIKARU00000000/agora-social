/**
 * 使い方 3ステップ — with/tapple参考。
 * スクショ代わりに数字タイポグラフィと短文で明快に。
 * 自作イラストは使わない。番号 + タイトル + 短い説明の最小構成。
 */
const STEPS = [
  {
    no: '01',
    title: 'イベントに予約',
    body: '参加したいイベントを選んで予約。スマホ1つで完了します。',
  },
  {
    no: '02',
    title: '会場で参加',
    body: '当日は会場へ。運営が席と話題を用意しているので、ひとりでも安心。',
  },
  {
    no: '03',
    title: '気になる人とQR交換',
    body: 'アプリで相手のQRを読み取り、話したあとの気持ちで「いいね」。',
  },
];

export function SectionSteps() {
  return (
    <section
      id="steps"
      className="relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #1C140E 0%, #2a1c13 100%)',
        color: '#FBF7EC',
        padding: '96px 0 112px',
      }}
    >
      {/* 装飾 */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(800px 400px at 100% 0%, rgba(255,229,158,0.08), transparent 60%), radial-gradient(600px 300px at 0% 100%, rgba(217,79,79,0.09), transparent 60%)',
        }}
      />

      <div className="relative max-w-6xl mx-auto px-5 lg:px-10">
        <div className="reveal text-center max-w-[36rem] mx-auto mb-14 lg:mb-16">
          <p
            className="text-[10px] font-black mb-3"
            style={{ letterSpacing: '0.5em', color: 'rgba(251,247,236,0.5)' }}
          >
            ─ はじめる、たった3ステップ ─
          </p>
          <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[46px] leading-[1.22] tracking-[-0.01em]">
            予約から<br className="sm:hidden" />
            <span style={{ color: '#FFE59E' }}>繋がる瞬間</span>まで。
          </h2>
        </div>

        <ol className="reveal-stagger grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-7">
          {STEPS.map((s, i) => (
            <li key={s.no} className="relative flex flex-col items-start">
              {/* 接続線 (PC、次のステップへ) */}
              {i < STEPS.length - 1 && (
                <span
                  aria-hidden
                  className="hidden lg:block absolute top-[36px] left-[72px] right-[-28px] h-px"
                  style={{
                    background:
                      'linear-gradient(90deg, rgba(255,229,158,0.5) 0%, rgba(255,229,158,0) 100%)',
                  }}
                />
              )}

              <div className="flex items-center gap-4 mb-5">
                <span
                  className="inline-flex items-center justify-center w-[72px] h-[72px] rounded-full font-serif italic text-[36px]"
                  style={{
                    background: 'rgba(255,229,158,0.15)',
                    border: '1.5px solid rgba(255,229,158,0.4)',
                    color: '#FFE59E',
                  }}
                >
                  {s.no}
                </span>
              </div>

              <h3 className="font-display text-[20px] lg:text-[22px] leading-[1.35] mb-3">
                {s.title}
              </h3>
              <p
                className="text-[12.5px] lg:text-[13.5px] leading-[2] max-w-[22rem]"
                style={{ color: 'rgba(251,247,236,0.72)' }}
              >
                {s.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
