/**
 * 他のサービスとの違い — 対比ブロック。
 * 「顔を知らずに連絡先を交換するアプリ」と「顔を見て話してから繋がるAGORA」を
 * 左右対比で見せる。アプリ疲れ 67.5% の市場データを引用。
 */
export function SectionContrast() {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #FFF3E0 0%, #FBF7EC 100%)',
        padding: '96px 0 112px',
      }}
    >
      <div className="max-w-5xl mx-auto px-6 lg:px-10">
        <div className="reveal max-w-[36rem]">
          <p className="text-[10px] font-black tracking-[0.45em] text-[color:var(--color-ink-meta)] mb-3">
            ─ 他と違うところ ─
          </p>
          <h2 className="font-display text-[32px] lg:text-[48px] leading-[1.18] tracking-[-0.01em]">
            <span className="brush-underline">会う順番</span>が<br />
            逆なんです。
          </h2>
          <p className="mt-5 text-[13px] lg:text-[14px] leading-[2] text-[color:var(--color-ink-soft)]">
            マッチングアプリに疲れたと感じている人は、全国で<strong className="text-[color:var(--color-ink)] font-black">67.5%</strong>。
            <br />
            いくら話しても会ってみたら違う、を減らすために、
            <br />
            AGORAは<strong className="text-[color:var(--color-ink)] font-black">会ってから繋がる</strong>仕組みにしました。
          </p>
        </div>

        {/* 対比 */}
        <div className="mt-12 lg:mt-16 grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-6 items-stretch">
          {/* 既存アプリ */}
          <div
            className="reveal relative rounded-[24px] p-7 lg:p-9 bg-white/70 border border-[color:var(--color-ink-hair)]"
            style={{ backdropFilter: 'blur(6px)' }}
          >
            <p className="text-[10px] font-black tracking-[0.35em] text-[color:var(--color-ink-meta)]">
              よくあるマッチングアプリ
            </p>
            <h3 className="font-display text-[22px] lg:text-[26px] leading-[1.35] mt-3 text-[color:var(--color-ink-soft)]">
              プロフを見て、<br />
              会話して、<br />
              <s>会う</s>までが長い。
            </h3>

            <ul className="mt-6 space-y-3 text-[13px] text-[color:var(--color-ink-soft)]">
              <FlowStep muted n={1}>プロフィールを作る</FlowStep>
              <FlowStep muted n={2}>無限にスワイプ</FlowStep>
              <FlowStep muted n={3}>テキストで会話</FlowStep>
              <FlowStep muted n={4} bold>やっと会う (ここで判断)</FlowStep>
            </ul>
          </div>

          {/* AGORA */}
          <div
            className="reveal relative rounded-[24px] p-7 lg:p-9 bg-white"
            style={{
              boxShadow: '0 24px 60px -24px rgba(217,79,79,0.35), 0 0 0 2px #D94F4F inset',
            }}
          >
            <p className="text-[10px] font-black tracking-[0.35em]" style={{ color: '#D94F4F' }}>
              AGORA のリアルマッチング
            </p>
            <h3 className="font-display text-[22px] lg:text-[28px] leading-[1.3] mt-3">
              まず会って、<br />
              <span className="brush-underline">話してから、</span><br />
              繋がる。
            </h3>

            <ul className="mt-6 space-y-3 text-[13px] text-[color:var(--color-ink)]">
              <FlowStep n={1}>サイトから当日分を予約</FlowStep>
              <FlowStep n={2}>会場に来て飲み会に参加</FlowStep>
              <FlowStep n={3}>話した人とQR交換</FlowStep>
              <FlowStep n={4} highlight>両想いだけで連絡先が開示</FlowStep>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function FlowStep({
  n,
  children,
  muted = false,
  bold = false,
  highlight = false,
}: {
  n: number;
  children: React.ReactNode;
  muted?: boolean;
  bold?: boolean;
  highlight?: boolean;
}) {
  return (
    <li className="flex items-start gap-3">
      <span
        className="flex-shrink-0 inline-flex items-center justify-center w-6 h-6 rounded-full font-black text-[10.5px]"
        style={{
          background: muted ? 'rgba(28,20,14,0.08)' : highlight ? '#D94F4F' : '#1C140E',
          color: muted ? 'rgba(28,20,14,0.45)' : '#fff',
          marginTop: 2,
        }}
      >
        {n}
      </span>
      <span className={`leading-[1.75] ${bold ? 'font-black text-[color:var(--color-ink)]' : ''} ${highlight ? 'font-black' : ''}`}>
        {children}
      </span>
    </li>
  );
}
