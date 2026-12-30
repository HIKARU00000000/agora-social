/**
 * 他のサービスとの違い — アプリ内の文字コミュニケーションから始まるアプリと、
 * 会ってから繋がる AGORA の順番の違いを対比で見せる。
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
            「写真とプロフィールで選んで、何週間もメッセージして、やっと会う」。
            <br />
            その順番は本当に合っているのか。
            <br />
            AGORAは<strong className="text-[color:var(--color-ink)] font-black">会ってから繋がる</strong>仕組みにしました。
          </p>
        </div>

        <div className="mt-12 lg:mt-16 grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-6 items-stretch">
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
              <FlowStep n={1}>イベントに参加</FlowStep>
              <FlowStep n={2}>会場で話してQRを交換</FlowStep>
              <FlowStep n={3}>気になる人にいいね</FlowStep>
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
