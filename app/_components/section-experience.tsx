/**
 * 体験の流れ (4ステップ)。
 * アプリ内のオンボーディングスライドの考え方を踏襲しつつ、
 * サイト向けにカード4枚の縦積みに再構成。
 * 各カードは左半分にビジュアル (SVG モック)、右半分にテキスト。
 */
export function SectionExperience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden"
      style={{ background: '#FBF7EC', padding: '96px 0 112px' }}
    >
      {/* セクション見出し */}
      <div className="max-w-5xl mx-auto px-6 lg:px-10 mb-12 lg:mb-16 reveal">
        <p className="text-[10px] font-black tracking-[0.45em] text-[color:var(--color-ink-meta)] mb-3">
          ─ 体験の流れ ─
        </p>
        <h2 className="font-display text-[32px] lg:text-[48px] leading-[1.18] tracking-[-0.01em]">
          予約から会場、<br />
          そして<span className="brush-underline">繋がるまで。</span>
        </h2>
        <p className="mt-5 text-[13px] lg:text-[14px] leading-[2] text-[color:var(--color-ink-soft)] max-w-[32rem]">
          登録も当日もシンプル。スマホ一台あれば、迷うポイントはひとつもありません。
        </p>
      </div>

      {/* ステップカード群 */}
      <div className="max-w-5xl mx-auto px-6 lg:px-10 flex flex-col gap-6 lg:gap-8">
        <StepCard
          index={1}
          title="サイトから1分で予約"
          body="必要なのは名前・連絡先・参加プランだけ。開催日前にメールで入場チケットが届きます。"
          accent="#FFE59E"
          visual={<Visual1 />}
        />
        <StepCard
          index={2}
          title="会場でアプリを登録"
          body="入り口で受付スタッフにQRを提示。席に着いたらその場でプロフィール登録（約3分）。"
          accent="#FFCDB2"
          visual={<Visual2 />}
          reverse
        />
        <StepCard
          index={3}
          title="他の人とQR交換"
          body="話した相手にお互いのQRを見せて交換。プロフィール閲覧から「いいね」までワンタップ。"
          accent="#FFD3DE"
          visual={<Visual3 />}
        />
        <StepCard
          index={4}
          title="両想いなら連絡先が開示"
          body="お互い「いいね」した人とだけLINE/Instagramが交換できます。帰り道から会話を続けられる。"
          accent="#D5E1FF"
          visual={<Visual4 />}
          reverse
        />
      </div>
    </section>
  );
}

function StepCard({
  index,
  title,
  body,
  accent,
  visual,
  reverse = false,
}: {
  index: number;
  title: string;
  body: string;
  accent: string;
  visual: React.ReactNode;
  reverse?: boolean;
}) {
  return (
    <article
      className={`reveal rounded-[28px] overflow-hidden grid grid-cols-1 lg:grid-cols-2 bg-white`}
      style={{ boxShadow: '0 20px 60px -30px rgba(28,20,14,0.3), 0 0 0 1px rgba(28,20,14,0.04)' }}
    >
      {/* ビジュアル */}
      <div
        className={`relative flex items-center justify-center min-h-[240px] lg:min-h-[320px] overflow-hidden ${reverse ? 'lg:order-2' : ''}`}
        style={{
          background: `linear-gradient(135deg, ${accent} 0%, ${accent}80 80%, #FBF7EC 100%)`,
        }}
      >
        <span
          aria-hidden
          className="absolute -top-16 -right-16 w-56 h-56 rounded-full"
          style={{ background: 'rgba(255,255,255,0.4)', filter: 'blur(28px)' }}
        />
        <div className="relative w-[70%] max-w-[260px]">{visual}</div>
      </div>

      {/* テキスト */}
      <div className={`p-8 lg:p-12 flex flex-col justify-center ${reverse ? 'lg:order-1' : ''}`}>
        <div className="flex items-baseline gap-3 mb-3">
          <span
            className="font-serif italic text-[48px] lg:text-[56px] leading-none"
            style={{ color: '#D94F4F' }}
          >
            {index.toString().padStart(2, '0')}
          </span>
          <span className="text-[9.5px] font-black tracking-[0.5em] text-[color:var(--color-ink-meta)]">
            STEP
          </span>
        </div>
        <h3 className="font-display text-[22px] lg:text-[28px] leading-[1.3] mb-4">
          {title}
        </h3>
        <p className="text-[13px] lg:text-[14px] leading-[2] text-[color:var(--color-ink-soft)]">
          {body}
        </p>
      </div>
    </article>
  );
}

/* ===== ビジュアル SVG (アプリの雰囲気を踏襲した簡易モック) ===== */

/** STEP1: 予約フォーム風の紙片 */
function Visual1() {
  return (
    <svg viewBox="0 0 200 200" fill="none">
      <rect x="30" y="20" width="140" height="160" rx="14" fill="#fff" stroke="#1C140E" strokeOpacity="0.1" />
      <rect x="46" y="40" width="80" height="8" rx="4" fill="#1C140E" opacity="0.88" />
      <rect x="46" y="60" width="58" height="5" rx="2" fill="#1C140E" opacity="0.3" />
      <rect x="46" y="80" width="108" height="26" rx="8" fill="#FBF7EC" stroke="#1C140E" strokeOpacity="0.08" />
      <rect x="46" y="112" width="108" height="26" rx="8" fill="#FBF7EC" stroke="#1C140E" strokeOpacity="0.08" />
      <rect x="46" y="148" width="108" height="20" rx="10" fill="#D94F4F" />
      <text x="100" y="162" textAnchor="middle" fontSize="8" fill="#fff" fontWeight="900" letterSpacing="2">
        RESERVE
      </text>
    </svg>
  );
}

/** STEP2: 会場風 + QR */
function Visual2() {
  return (
    <svg viewBox="0 0 200 200" fill="none">
      {/* 会場: テーブル + 椅子シルエット */}
      <ellipse cx="100" cy="150" rx="60" ry="10" fill="#1C140E" opacity="0.08" />
      {/* 中央のスマホQR */}
      <rect x="62" y="30" width="76" height="120" rx="14" fill="#1C140E" />
      <rect x="68" y="42" width="64" height="96" rx="6" fill="#FBF7EC" />
      {/* QR 模様 */}
      <g fill="#1C140E">
        <rect x="74" y="48" width="12" height="12" />
        <rect x="114" y="48" width="12" height="12" />
        <rect x="74" y="118" width="12" height="12" />
        <rect x="92" y="60" width="4" height="4" />
        <rect x="98" y="66" width="4" height="4" />
        <rect x="104" y="72" width="4" height="4" />
        <rect x="90" y="86" width="20" height="4" />
        <rect x="88" y="94" width="4" height="4" />
        <rect x="100" y="94" width="8" height="4" />
        <rect x="92" y="104" width="12" height="4" />
        <rect x="110" y="110" width="8" height="8" />
      </g>
    </svg>
  );
}

/** STEP3: 2つのスマホがQRを交換 */
function Visual3() {
  return (
    <svg viewBox="0 0 200 200" fill="none">
      {/* 左スマホ */}
      <rect x="22" y="40" width="68" height="120" rx="12" fill="#FFF" stroke="#1C140E" strokeOpacity="0.15" />
      <rect x="30" y="54" width="52" height="52" rx="4" fill="#FBF7EC" />
      <g fill="#1C140E">
        <rect x="34" y="58" width="8" height="8" />
        <rect x="70" y="58" width="8" height="8" />
        <rect x="34" y="94" width="8" height="8" />
        <rect x="48" y="70" width="4" height="4" />
        <rect x="56" y="78" width="4" height="4" />
        <rect x="62" y="86" width="4" height="4" />
      </g>
      <circle cx="56" cy="130" r="6" fill="#D94F4F" />
      {/* 右スマホ */}
      <rect x="110" y="40" width="68" height="120" rx="12" fill="#FFF" stroke="#1C140E" strokeOpacity="0.15" />
      <rect x="118" y="54" width="52" height="52" rx="4" fill="#FBF7EC" />
      <g fill="#1C140E">
        <rect x="122" y="58" width="8" height="8" />
        <rect x="158" y="58" width="8" height="8" />
        <rect x="122" y="94" width="8" height="8" />
        <rect x="136" y="72" width="4" height="4" />
        <rect x="144" y="82" width="4" height="4" />
        <rect x="152" y="68" width="4" height="4" />
      </g>
      <circle cx="144" cy="130" r="6" fill="#D94F4F" />
      {/* 交換の矢印 */}
      <path
        d="M 92 86 Q 100 76 108 86"
        stroke="#D94F4F"
        strokeWidth="2.6"
        strokeLinecap="round"
        fill="none"
        strokeDasharray="4 3"
      />
      <path
        d="M 108 112 Q 100 122 92 112"
        stroke="#D94F4F"
        strokeWidth="2.6"
        strokeLinecap="round"
        fill="none"
        strokeDasharray="4 3"
      />
    </svg>
  );
}

/** STEP4: ハートと連絡先 */
function Visual4() {
  return (
    <svg viewBox="0 0 200 200" fill="none">
      {/* 背景: 繋がるハート */}
      <circle cx="68" cy="100" r="34" fill="#FFE5E0" />
      <circle cx="132" cy="100" r="34" fill="#FFE5E0" />
      <path
        d="M100 128 C 70 108 70 78 86 76 C 94 75 100 82 100 82 C 100 82 106 75 114 76 C 130 78 130 108 100 128 Z"
        fill="#D94F4F"
      />
      {/* 連絡先バー */}
      <rect x="40" y="148" width="120" height="30" rx="15" fill="#1C140E" />
      <circle cx="60" cy="163" r="7" fill="#00B900" />
      <text x="56" y="167" fontSize="7" fontWeight="900" fill="#fff">L</text>
      <circle cx="140" cy="163" r="7" fill="url(#ig)" />
      <text x="137" y="167" fontSize="7" fontWeight="900" fill="#fff">I</text>
      <rect x="76" y="160" width="48" height="6" rx="3" fill="#fff" opacity="0.4" />
      <defs>
        <linearGradient id="ig" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#F58529" />
          <stop offset=".5" stopColor="#DD2A7B" />
          <stop offset="1" stopColor="#8134AF" />
        </linearGradient>
      </defs>
    </svg>
  );
}
