/**
 * こんな人におすすめ — 6タイル。
 * ネガティブ要素は避け、ポジティブな自己投影ができる書き方。
 * 絵文字は使わず、SVG 小アイコンで表現。
 */
export function SectionForWhom() {
  return (
    <section
      className="relative overflow-hidden"
      style={{ background: '#FBF7EC', padding: '96px 0 112px' }}
    >
      <div className="max-w-5xl mx-auto px-6 lg:px-10">
        <div className="reveal max-w-[34rem]">
          <p className="text-[10px] font-black tracking-[0.45em] text-[color:var(--color-ink-meta)] mb-3">
            ─ こんな人にちょうどいい ─
          </p>
          <h2 className="font-display text-[32px] lg:text-[48px] leading-[1.18] tracking-[-0.01em]">
            たとえば、<br />
            こんな<span className="brush-underline">気持ちの人。</span>
          </h2>
        </div>

        <div className="reveal-stagger mt-12 lg:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          <Tile accent="#FFE59E" icon={<IconFriends />} title="友達を増やしたい" body="同世代と話せる場が欲しい。恋愛の前にまず知り合い。" />
          <Tile accent="#FFCDB2" icon={<IconBeer />} title="お酒を楽しみたい" body="気の合う人たちと乾杯しながらゆっくり話したい。" />
          <Tile accent="#FFD3DE" icon={<IconPhoneOff />} title="アプリに疲れた" body="延々と文字を打つより、会って話したい。" />
          <Tile accent="#D5E1FF" icon={<IconHand />} title="1人で来ても安心したい" body="運営スタッフが席配置から話題まで調整します。" />
          <Tile accent="#FFE3B5" icon={<IconCircles />} title="同じ時間を共有したい" body="共通の話題より、共通の空間で生まれる会話を。" />
          <Tile accent="#C8E6C9" icon={<IconSpark />} title="名古屋で新しい出会いを" body="大須の落ち着いた隠れ家で、4時間だけの社交場。" />
        </div>
      </div>
    </section>
  );
}

function Tile({
  accent,
  icon,
  title,
  body,
}: {
  accent: string;
  icon: React.ReactNode;
  title: string;
  body: string;
}) {
  return (
    <article
      className="relative rounded-2xl p-6 lg:p-7 bg-white overflow-hidden"
      style={{ boxShadow: '0 12px 32px -20px rgba(28,20,14,0.22), 0 0 0 1px rgba(28,20,14,0.04)' }}
    >
      {/* アクセント */}
      <span
        aria-hidden
        className="absolute -top-8 -right-8 w-24 h-24 rounded-full"
        style={{ background: accent, opacity: 0.55 }}
      />
      <span
        className="relative inline-flex items-center justify-center w-10 h-10 rounded-full mb-4"
        style={{ background: '#1C140E', color: '#fff' }}
      >
        {icon}
      </span>
      <h3 className="relative font-display text-[16px] lg:text-[17px] leading-[1.4] mb-2">{title}</h3>
      <p className="relative text-[12px] lg:text-[12.5px] leading-[1.9] text-[color:var(--color-ink-soft)]">
        {body}
      </p>
    </article>
  );
}

/* === SVG アイコン (絵文字NG) === */
function IconFriends() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}
function IconBeer() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 10h11v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V10Z" />
      <path d="M16 10h2a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-2" />
      <path d="M8 6c0-1 1-2 2-2s2 1 2 2M12 6c0-1 1-2 2-2s2 1 2 2" />
    </svg>
  );
}
function IconPhoneOff() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 2 2 0 0 1 1.72 2V19a2 2 0 0 1-2.18 2A19.86 19.86 0 0 1 2 5.18 2 2 0 0 1 4 3h2.09a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.09 10.9" />
      <line x1="23" y1="1" x2="1" y2="23" />
    </svg>
  );
}
function IconHand() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 11V6a2 2 0 0 0-4 0v4" />
      <path d="M14 10V4a2 2 0 0 0-4 0v6" />
      <path d="M10 10.5V6a2 2 0 0 0-4 0v8" />
      <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
    </svg>
  );
}
function IconCircles() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="12" r="6" />
      <circle cx="15" cy="12" r="6" opacity="0.6" />
    </svg>
  );
}
function IconSpark() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" />
      <circle cx="12" cy="12" r="2.5" fill="currentColor" />
    </svg>
  );
}
