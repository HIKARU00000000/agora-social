import { PeopleIcon, DoorIcon, QrIcon } from './icons';

/**
 * 差別化比較セクション — 「マッチングアプリ疲れ」軸の訴求。
 *
 * ペルソナ: 既存マッチングアプリに疲れて辞めた/休止中の人
 * - 延々チャットのストレス
 * - 会うまで数週間かかる
 * - ようやく会っても「何か違う」
 * - 1対1で会うのが怖い
 *
 * AGORAはその解決策:
 * - イベントで直接会える(いきなり1対1じゃないから怖くない)
 * - 人柄・雰囲気がその場で分かる
 * - 気が合えばアプリで繋がって、後日仲良くなる
 */
const APP_PAINS = [
  { n: '1', text: '延々と続くスワイプやチャットに疲れる' },
  { n: '2', text: '会うまでに、時間がかかる' },
  { n: '3', text: '会ってみたら「何か違った」' },
  { n: '4', text: '1対1でいきなり会うのが怖い' },
];

const AGORA_FLOW = [
  { n: '1', text: '好きな会場で気軽に会える', icon: DoorIcon },
  { n: '2', text: '1回の参加で、大勢の人と繋がれる', icon: PeopleIcon },
  { n: '3', text: '人柄・雰囲気が、その場で分かる' },
  { n: '4', text: 'お互い気が合えばアプリで繋がれる', icon: QrIcon, highlight: true },
];

export function SectionContrast() {
  return (
    <section
      id="contrast"
      className="relative overflow-hidden"
      style={{
        background: 'transparent',
        /* wrapper 上部 60px の動画可視領域を避けて、さらに他セクションと
           同じくらい余裕のある余白をタイトル前に持たせる。 */
        padding: '140px 0 112px',
      }}
    >
      <div className="relative max-w-6xl mx-auto px-5 lg:px-10">
        <div className="reveal text-center max-w-[40rem] mx-auto mb-10 lg:mb-14">
          <p className="text-[10.5px] font-black tracking-[0.45em] text-[color:var(--color-ink-meta)] mb-4">
            マッチングアプリに、疲れていませんか？
          </p>
          <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[46px] leading-[1.22] tracking-[-0.01em]">
            <span className="brush-underline">既存のアプリ</span>との違い
          </h2>
          <p className="mt-6 text-[13.5px] lg:text-[15px] leading-[2.05] text-[color:var(--color-ink-soft)]">
            どれだけチャットを重ねても、
            <br />
            気の合う相手には、なかなか出会えない。
            <br />
            AGORAは、「まず会ってから繋がる」ことから始めます。
          </p>
        </div>

        <div className="reveal-stagger grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-4 lg:gap-6 items-stretch">
          {/* 上(モバイル) / 左(PC): よくあるマッチングアプリ (通常の視覚ウェイト) */}
          <article className="relative rounded-[22px] lg:rounded-[28px] p-5 sm:p-6 lg:p-9 bg-white border border-[color:var(--color-ink-hair)]">
            <p className="text-[10.5px] lg:text-[10.5px] font-black tracking-[0.25em] lg:tracking-[0.3em] text-[color:var(--color-ink-meta)] mb-3 leading-tight">
              よくあるマッチングアプリの悩み
            </p>
            <h3 className="font-display text-[20px] sm:text-[18px] lg:text-[24px] leading-[1.35] mb-5 lg:mb-6 text-[color:var(--color-ink)]">
              仲良くなるまでが、長い。
            </h3>

            <ol className="space-y-3.5 sm:space-y-2.5 lg:space-y-4">
              {APP_PAINS.map((f, i) => (
                <li key={i} className="flex items-start gap-3 sm:gap-2 lg:gap-3">
                  <span
                    className="flex-shrink-0 inline-flex items-center justify-center w-7 h-7 sm:w-6 sm:h-6 lg:w-9 lg:h-9 rounded-full font-black text-[11px] sm:text-[10px] lg:text-[12px]"
                    style={{ background: 'rgba(28,20,14,0.08)', color: 'rgba(28,20,14,0.6)' }}
                  >
                    {f.n}
                  </span>
                  <span className="text-[13.5px] sm:text-[13px] lg:text-[14px] text-[color:var(--color-ink)] leading-[1.7] sm:leading-[1.6] pt-0.5 lg:pt-1.5">
                    {f.text}
                  </span>
                </li>
              ))}
            </ol>
          </article>

          {/* 下(モバイル) / 右(PC): AGORA (赤枠で強調 + 脈打つグロー) */}
          <article
            className="relative rounded-[22px] lg:rounded-[28px] p-5 sm:p-6 lg:p-9 bg-white agora-card-pulse"
          >
            <p className="text-[10.5px] lg:text-[10.5px] font-black tracking-[0.25em] lg:tracking-[0.3em] mb-3 leading-tight" style={{ color: '#D94F4F' }}>
              AGORAのリアルマッチング
            </p>
            <h3 className="font-display text-[20px] sm:text-[18px] lg:text-[24px] leading-[1.3] mb-5 lg:mb-6">
              <span className="brush-underline">まずは会って</span>、そこから仲良くなる。
            </h3>

            <ol className="space-y-3.5 sm:space-y-2.5 lg:space-y-4">
              {AGORA_FLOW.map((f, i) => (
                <li key={i} className="flex items-start gap-3 sm:gap-2 lg:gap-3">
                  <span
                    className="flex-shrink-0 inline-flex items-center justify-center w-7 h-7 sm:w-6 sm:h-6 lg:w-9 lg:h-9 rounded-full font-black text-[11px] sm:text-[10px] lg:text-[12px]"
                    style={{
                      background: f.highlight ? '#D94F4F' : '#1C140E',
                      color: '#fff',
                    }}
                  >
                    {f.n}
                  </span>
                  <span className={`text-[13.5px] sm:text-[13px] lg:text-[14px] text-[color:var(--color-ink)] leading-[1.7] sm:leading-[1.6] pt-0.5 lg:pt-1.5 ${f.highlight ? 'font-black' : 'font-bold'}`}>
                    {f.text}
                  </span>
                </li>
              ))}
            </ol>
          </article>
        </div>

        {/* クロージングメッセージ */}
        <div className="reveal mt-12 lg:mt-16 text-center max-w-[38rem] mx-auto">
          <p className="font-display text-[20px] sm:text-[24px] lg:text-[30px] leading-[1.5] tracking-[-0.01em] text-[color:var(--color-ink)]">
            本当に合う人は、
            <br />
            <span className="brush-underline">会ってみないと、分からない。</span>
          </p>
          <p className="mt-6 text-[12.5px] lg:text-[14px] leading-[2] text-[color:var(--color-ink-soft)]">
            会う前の理想と、会ったあとに惹かれる相手は、違います。
            <br />
            だから AGORA は、まず会って仲良くなれる場所を用意しました。
          </p>
        </div>
      </div>
    </section>
  );
}
