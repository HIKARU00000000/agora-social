import { AgoraLogo } from './agora-logo';

/**
 * ブランドストーリー — AGORA の語源とE21ロゴの意味。
 * ロゴのアーチを拡大したビジュアルと詩的な文。
 * ダークトーンでメリハリをつけるセクション。
 */
export function SectionStory() {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #1C140E 0%, #2a1c13 100%)',
        color: '#FBF7EC',
        padding: '112px 0',
      }}
    >
      {/* ノイズっぽい装飾 */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(800px 400px at 100% 0%, rgba(255,229,158,0.09), transparent 60%), radial-gradient(600px 300px at 0% 100%, rgba(217,79,79,0.09), transparent 60%)',
        }}
      />

      <div className="relative max-w-5xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-10 lg:gap-16 items-center">
        {/* 大アーチ */}
        <div className="reveal flex items-center justify-center">
          <div
            className="relative"
            style={{
              width: 'min(360px, 80vw)',
              height: 'min(360px, 80vw)',
              animation: 'arch-glow 4s ease-in-out infinite',
              borderRadius: 24,
            }}
          >
            <AgoraLogo color="#FFE59E" />
            {/* 周囲のサテライト */}
            <span
              aria-hidden
              className="absolute w-2 h-2 rounded-full"
              style={{ top: '10%', right: '15%', background: '#FFCDB2', boxShadow: '0 0 20px #FFCDB2' }}
            />
            <span
              aria-hidden
              className="absolute w-1.5 h-1.5 rounded-full"
              style={{ bottom: '18%', left: '10%', background: '#D94F4F', boxShadow: '0 0 20px #D94F4F' }}
            />
          </div>
        </div>

        {/* 本文 */}
        <div className="reveal">
          <p
            className="text-[10px] font-black mb-4"
            style={{ letterSpacing: '0.5em', color: 'rgba(251,247,236,0.5)' }}
          >
            ─ ブランドストーリー ─
          </p>
          <h2 className="font-display text-[30px] lg:text-[42px] leading-[1.25] tracking-[-0.005em] mb-6">
            広場に<span style={{ color: '#FFE59E' }}>人が集まる</span>、<br />
            あの瞬間を、<br />
            もう一度。
          </h2>
          <div className="space-y-5 text-[13.5px] lg:text-[14.5px] leading-[2.1] text-[color:rgba(251,247,236,0.78)]">
            <p>
              古代ギリシャで人々が集い、議論し、物を交換し、ただおしゃべりしていた場所。
              それが <strong style={{ color: '#FFE59E' }}>「アゴラ (ἀγορά)」</strong> という広場でした。
            </p>
            <p>
              現代の私たちはスマホの中に広場を持ったつもりで、
              どこか足りない気持ちを抱えています。文字だけでは伝わらない空気と、
              隣にいる人の気配 — そのふたつは、画面越しでは再現できないから。
            </p>
            <p>
              AGORAは、名古屋・大須の小さな隠れ家を広場に見立てて、
              知らない人同士が顔を合わせて話すきっかけをつくる取り組みです。
              会って話してから、その先を選ぶ。シンプルな順番に戻しました。
            </p>
          </div>

          {/* E21 ロゴの意味 */}
          <div
            className="mt-10 lg:mt-12 p-6 lg:p-7 rounded-2xl"
            style={{
              background: 'rgba(251,247,236,0.06)',
              border: '1px solid rgba(251,247,236,0.1)',
            }}
          >
            <p className="text-[10px] font-black mb-2" style={{ letterSpacing: '0.35em', color: 'rgba(251,247,236,0.5)' }}>
              ロゴについて
            </p>
            <p className="text-[12.5px] lg:text-[13px] leading-[2] text-[color:rgba(251,247,236,0.82)]">
              ロゴのアーチは、広場の入口にあった列柱の間を通る瞬間を表しています。
              いつもの街に小さな非日常への門をひらく。それがAGORAの役目です。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
