import { HeartIcon, PeopleIcon, SoloPersonIcon } from '@/app/_components/stat-icons';

/**
 * 参加者データセクション試作ページ。
 * 同じデータで4つの違うレイアウトを並べる。
 */

const AGE = [
  { name: '20代', pct: 60 },
  { name: '30代', pct: 40 },
];
const GENDER = [
  { name: '男性', pct: 45, color: '#4A6D9E' },
  { name: '女性', pct: 55, color: '#D94F4F' },
];
const MOTIVE = [
  { name: '友達作り', pct: 50 },
  { name: '恋愛・出会い', pct: 30 },
  { name: '人脈づくり', pct: 20 },
];

export default function ParticipantsPatternsPage() {
  return (
    <div style={{ background: '#FBF7EC', minHeight: '100vh' }}>
      <style>{labelStyle}</style>

      <PatternBanner code="A" title="現状: 小サムネ+リードの目玉カード + 3データカード" />
      <PatternA />

      <PatternBanner code="B" title="2x2 グリッド: 画像タイル + 3 データタイル (全て正方形)" />
      <PatternB />

      <PatternBanner code="C" title="画像ワイド + テキスト重ね + 3 データ下" />
      <PatternC />

      <PatternBanner code="D" title="画像縦長タイル + 3データが横に並ぶ (4タイル横一列)" />
      <PatternD />

      <PatternBanner code="E" title="スライド式: 画像 + 3 データを横スワイプで 1 枚ずつ" />
      <PatternE />
    </div>
  );
}

function PatternBanner({ code, title }: { code: string; title: string }) {
  return (
    <div className="pattern-label">
      <span style={{ background: '#D94F4F', color: '#fff', padding: '3px 10px', borderRadius: 6, fontWeight: 900 }}>
        パターン {code}
      </span>
      <span>{title}</span>
      <small>↓ 試作プレビュー</small>
    </div>
  );
}

function SectionWrap({ children }: { children: React.ReactNode }) {
  return (
    <section style={{ padding: '56px 20px 72px', background: 'transparent' }}>
      <div className="relative max-w-6xl mx-auto">
        <div className="text-center max-w-[36rem] mx-auto mb-8">
          <h2 className="font-display text-[24px] sm:text-[32px] leading-[1.2] tracking-[-0.015em]">
            こんな人が、
            <br className="sm:hidden" />
            <span className="brush-underline">集まっています。</span>
          </h2>
        </div>
        {children}
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════
// A: 現状
// ═══════════════════════════════════════════
function PatternA() {
  return (
    <SectionWrap>
      {/* 目玉カード */}
      <div
        className="relative rounded-[24px] p-5 mb-4 overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #FBF7EC 0%, #FFF3E0 100%)',
          boxShadow: '0 20px 56px -24px rgba(28,20,14,0.3), 0 0 0 1px rgba(28,20,14,0.04)',
        }}
      >
        <div className="grid grid-cols-[88px_1fr] gap-4 items-center">
          <ThumbPlaceholder size={88} />
          <div>
            <p className="text-[10px] font-black tracking-[0.3em] text-[color:var(--color-coral)] mb-1.5">
              多様な目的の人が
            </p>
            <h3 className="font-display text-[18px] leading-[1.3]">
              AGORAに、集まる。
            </h3>
            <p className="mt-2 text-[11.5px] leading-[1.8] text-[color:var(--color-ink-soft)]">
              友達作りも、恋愛も、人脈も。
            </p>
          </div>
        </div>
      </div>
      {/* 3 データカード */}
      <div className="grid grid-cols-1 gap-3">
        <SmallDataCard Icon={SoloPersonIcon} bg="#1C140E" label="年齢層" items={AGE} accent="#1C140E" />
        <SmallDataCard Icon={PeopleIcon} bg="#4A6D9E" label="性別比" items={GENDER} splitBar />
        <SmallDataCard Icon={HeartIcon} bg="#D94F4F" label="参加動機" items={MOTIVE} accent="#D94F4F" />
      </div>
    </SectionWrap>
  );
}

// ═══════════════════════════════════════════
// B: 2x2 グリッド
// ═══════════════════════════════════════════
function PatternB() {
  return (
    <SectionWrap>
      <div className="grid grid-cols-2 gap-3">
        {/* 画像タイル */}
        <div
          className="relative rounded-[20px] overflow-hidden"
          style={{
            aspectRatio: '1 / 1',
            background: 'linear-gradient(135deg, #FFE59E 0%, #FFAE9A 100%)',
            boxShadow: '0 12px 32px -20px rgba(28,20,14,0.3), 0 0 0 1px rgba(28,20,14,0.04)',
          }}
        >
          <ThumbLabel />
        </div>
        {/* データ 3 タイル */}
        <SquareDataTile Icon={SoloPersonIcon} bg="#1C140E" label="年齢層" items={AGE} accent="#1C140E" />
        <SquareDataTile Icon={PeopleIcon} bg="#4A6D9E" label="性別比" items={GENDER} splitBar />
        <SquareDataTile Icon={HeartIcon} bg="#D94F4F" label="参加動機" items={MOTIVE} accent="#D94F4F" />
      </div>
    </SectionWrap>
  );
}

// ═══════════════════════════════════════════
// C: 画像ワイド + テキスト重ね + 3データ下
// ═══════════════════════════════════════════
function PatternC() {
  return (
    <SectionWrap>
      {/* ワイド画像 */}
      <div
        className="relative rounded-[24px] overflow-hidden mb-4"
        style={{
          aspectRatio: '16 / 10',
          background: 'linear-gradient(135deg, #FFE59E 0%, #FFAE9A 50%, #FF9B8E 100%)',
          boxShadow: '0 20px 56px -24px rgba(28,20,14,0.3), 0 0 0 1px rgba(28,20,14,0.04)',
        }}
      >
        <ThumbLabel />
        {/* 下部グラデ + テキスト */}
        <div
          aria-hidden
          style={{
            position: 'absolute',
            left: 0, right: 0, bottom: 0,
            height: '50%',
            background: 'linear-gradient(180deg, transparent 0%, rgba(28,20,14,0.6) 100%)',
          }}
        />
        <div style={{ position: 'absolute', left: 18, right: 18, bottom: 16, color: '#fff' }}>
          <p style={{ fontSize: 10, fontWeight: 900, letterSpacing: '0.3em', marginBottom: 4, color: '#FFE59E' }}>
            多様な目的の人が
          </p>
          <p className="font-display" style={{ fontSize: 20, lineHeight: 1.3 }}>
            AGORAに、集まる。
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-3">
        <SmallDataCard Icon={SoloPersonIcon} bg="#1C140E" label="年齢層" items={AGE} accent="#1C140E" />
        <SmallDataCard Icon={PeopleIcon} bg="#4A6D9E" label="性別比" items={GENDER} splitBar />
        <SmallDataCard Icon={HeartIcon} bg="#D94F4F" label="参加動機" items={MOTIVE} accent="#D94F4F" />
      </div>
    </SectionWrap>
  );
}

// ═══════════════════════════════════════════
// D: 4タイル横並び (画像 + 3 データ)
// ═══════════════════════════════════════════
function PatternD() {
  return (
    <SectionWrap>
      <div
        className="grid gap-3"
        style={{ gridTemplateColumns: 'repeat(4, minmax(0, 1fr))' }}
      >
        <div
          className="relative rounded-[18px] overflow-hidden"
          style={{
            aspectRatio: '1 / 1.6',
            background: 'linear-gradient(180deg, #FFE59E 0%, #FFAE9A 100%)',
            boxShadow: '0 12px 32px -20px rgba(28,20,14,0.3), 0 0 0 1px rgba(28,20,14,0.04)',
          }}
        >
          <ThumbLabel compact />
        </div>
        <TallDataTile Icon={SoloPersonIcon} bg="#1C140E" label="年齢層" items={AGE} accent="#1C140E" />
        <TallDataTile Icon={PeopleIcon} bg="#4A6D9E" label="性別比" items={GENDER} splitBar />
        <TallDataTile Icon={HeartIcon} bg="#D94F4F" label="参加動機" items={MOTIVE} accent="#D94F4F" />
      </div>
    </SectionWrap>
  );
}

// ═══════════════════════════════════════════
// E: スライド式カルーセル
// ═══════════════════════════════════════════
function PatternE() {
  return (
    <section style={{ padding: '56px 0 72px', background: 'transparent' }}>
      <div className="relative max-w-6xl mx-auto px-5 lg:px-10 mb-8">
        <div className="text-center max-w-[36rem] mx-auto">
          <h2 className="font-display text-[24px] sm:text-[32px] leading-[1.2] tracking-[-0.015em]">
            こんな人が、
            <br className="sm:hidden" />
            <span className="brush-underline">集まっています。</span>
          </h2>
          <p className="mt-3 text-[11px] text-[color:var(--color-ink-meta)] font-bold tracking-[0.2em]">
            ← 横にスワイプ →
          </p>
        </div>
      </div>

      {/* 横スクロール + snap */}
      <div
        style={{
          display: 'flex',
          gap: 14,
          overflowX: 'auto',
          scrollSnapType: 'x mandatory',
          WebkitOverflowScrolling: 'touch',
          padding: '8px 20px 28px',
          scrollPaddingLeft: 20,
        }}
      >
        <SlideCard index={1} total={4} type="image" />
        <SlideCard
          index={2}
          total={4}
          type="data"
          data={{ Icon: SoloPersonIcon, bg: '#1C140E', label: '年齢層', items: AGE, accent: '#1C140E' }}
        />
        <SlideCard
          index={3}
          total={4}
          type="data"
          data={{ Icon: PeopleIcon, bg: '#4A6D9E', label: '性別比', items: GENDER, splitBar: true }}
        />
        <SlideCard
          index={4}
          total={4}
          type="data"
          data={{ Icon: HeartIcon, bg: '#D94F4F', label: '参加動機', items: MOTIVE, accent: '#D94F4F' }}
        />
      </div>

      {/* ドットインジケータ (装飾) */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: 8,
          marginTop: 8,
        }}
      >
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            aria-hidden
            style={{
              width: i === 0 ? 24 : 8,
              height: 8,
              borderRadius: 999,
              background: i === 0 ? '#1C140E' : 'rgba(28,20,14,0.2)',
              transition: 'all 0.3s',
            }}
          />
        ))}
      </div>
    </section>
  );
}

function SlideCard({
  index,
  total,
  type,
  data,
}: {
  index: number;
  total: number;
  type: 'image' | 'data';
  data?: {
    Icon: React.ComponentType<{ size?: number }>;
    bg: string;
    label: string;
    items: Item[];
    accent?: string;
    splitBar?: boolean;
  };
}) {
  return (
    <article
      style={{
        scrollSnapAlign: 'start',
        flex: '0 0 78%',
        maxWidth: 320,
        aspectRatio: '3 / 4',
        borderRadius: 24,
        background: type === 'image'
          ? 'linear-gradient(135deg, #FFE59E 0%, #FFAE9A 50%, #FF9B8E 100%)'
          : '#FBF7EC',
        position: 'relative',
        overflow: 'hidden',
        padding: type === 'image' ? 0 : 20,
        boxShadow: '0 20px 56px -24px rgba(28,20,14,0.3), 0 0 0 1px rgba(28,20,14,0.04)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* カウンタ右上 */}
      <span
        style={{
          position: 'absolute',
          top: 14,
          right: 16,
          fontSize: 10,
          fontWeight: 900,
          letterSpacing: '0.2em',
          color: type === 'image' ? 'rgba(28,20,14,0.5)' : 'var(--color-ink-meta)',
          zIndex: 2,
        }}
      >
        {index} / {total}
      </span>

      {type === 'image' ? (
        <ThumbLabel />
      ) : data ? (
        <>
          <CardHeader Icon={data.Icon} bg={data.bg} label={data.label} />
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            {data.splitBar ? (
              <SplitBarView items={data.items} />
            ) : (
              <BarListView items={data.items} accent={data.accent || '#1C140E'} />
            )}
          </div>
        </>
      ) : null}
    </article>
  );
}

// ─────────────── 共通パーツ ───────────────

function ThumbPlaceholder({ size }: { size: number }) {
  return (
    <div
      className="relative rounded-[14px] overflow-hidden flex-shrink-0"
      style={{
        width: size,
        height: size,
        background: 'linear-gradient(135deg, #FFE59E 0%, #FFAE9A 100%)',
        boxShadow: '0 8px 18px -10px rgba(28,20,14,0.3)',
      }}
    >
      <ThumbLabel compact />
    </div>
  );
}

function ThumbLabel({ compact = false }: { compact?: boolean } = {}) {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 4,
        textAlign: 'center',
      }}
    >
      <span
        style={{
          fontSize: compact ? 8 : 10,
          fontWeight: 900,
          letterSpacing: '0.2em',
          color: 'rgba(28,20,14,0.5)',
          lineHeight: 1.6,
        }}
      >
        開催の
        <br />
        雰囲気
        <br />
        (差し込み予定)
      </span>
    </div>
  );
}

type Item = { name: string; pct: number; color?: string };

function SmallDataCard({
  Icon, bg, label, items, accent, splitBar = false,
}: {
  Icon: React.ComponentType<{ size?: number }>;
  bg: string; label: string; items: Item[]; accent?: string; splitBar?: boolean;
}) {
  return (
    <article
      className="relative rounded-[20px] p-5 bg-[#FBF7EC]"
      style={{ boxShadow: '0 12px 32px -22px rgba(28,20,14,0.28), 0 0 0 1px rgba(28,20,14,0.04)' }}
    >
      <CardHeader Icon={Icon} bg={bg} label={label} />
      {splitBar ? <SplitBarView items={items} /> : <BarListView items={items} accent={accent || '#1C140E'} />}
    </article>
  );
}

function SquareDataTile({
  Icon, bg, label, items, accent, splitBar = false,
}: {
  Icon: React.ComponentType<{ size?: number }>;
  bg: string; label: string; items: Item[]; accent?: string; splitBar?: boolean;
}) {
  return (
    <article
      className="relative rounded-[20px] p-4 bg-[#FBF7EC] flex flex-col"
      style={{
        aspectRatio: '1 / 1',
        boxShadow: '0 12px 32px -22px rgba(28,20,14,0.28), 0 0 0 1px rgba(28,20,14,0.04)',
      }}
    >
      <CardHeader Icon={Icon} bg={bg} label={label} small />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        {splitBar ? <SplitBarView items={items} compact /> : <BarListView items={items} accent={accent || '#1C140E'} compact />}
      </div>
    </article>
  );
}

function TallDataTile({
  Icon, bg, label, items, accent, splitBar = false,
}: {
  Icon: React.ComponentType<{ size?: number }>;
  bg: string; label: string; items: Item[]; accent?: string; splitBar?: boolean;
}) {
  return (
    <article
      className="relative rounded-[18px] p-3 bg-[#FBF7EC] flex flex-col"
      style={{
        aspectRatio: '1 / 1.6',
        boxShadow: '0 12px 32px -22px rgba(28,20,14,0.28), 0 0 0 1px rgba(28,20,14,0.04)',
      }}
    >
      <CardHeader Icon={Icon} bg={bg} label={label} small />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        {splitBar ? <SplitBarView items={items} compact /> : <BarListView items={items} accent={accent || '#1C140E'} compact />}
      </div>
    </article>
  );
}

function CardHeader({
  Icon, bg, label, small = false,
}: {
  Icon: React.ComponentType<{ size?: number }>;
  bg: string; label: string; small?: boolean;
}) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: small ? 8 : 16 }}>
      <span
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: small ? 26 : 34,
          height: small ? 26 : 34,
          borderRadius: 999,
          background: bg,
          color: '#fff',
          flexShrink: 0,
        }}
      >
        <Icon size={small ? 13 : 16} />
      </span>
      <p
        style={{
          fontSize: small ? 9.5 : 11,
          fontWeight: 700,
          color: 'var(--color-ink-soft)',
          lineHeight: 1.2,
        }}
      >
        {label}
      </p>
    </div>
  );
}

function BarListView({ items, accent, compact = false }: { items: Item[]; accent: string; compact?: boolean }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: compact ? 6 : 10 }}>
      {items.map((it) => (
        <div key={it.name}>
          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              justifyContent: 'space-between',
              marginBottom: 3,
            }}
          >
            <span
              style={{
                fontSize: compact ? 9.5 : 12,
                fontWeight: 900,
                color: 'var(--color-ink)',
              }}
            >
              {it.name}
            </span>
            <span
              className="font-display"
              style={{
                fontSize: compact ? 14 : 18,
                lineHeight: 1,
                letterSpacing: '-0.02em',
                color: accent,
              }}
            >
              {it.pct}
              <span style={{ fontSize: compact ? 8 : 10, marginLeft: 1, color: 'var(--color-ink-soft)' }}>%</span>
            </span>
          </div>
          <div
            style={{
              height: compact ? 4 : 6,
              borderRadius: 999,
              background: 'rgba(28,20,14,0.08)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: `${it.pct}%`,
                height: '100%',
                background: accent,
                borderRadius: 999,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function SplitBarView({ items, compact = false }: { items: Item[]; compact?: boolean }) {
  return (
    <div>
      <div
        style={{
          display: 'flex',
          borderRadius: 999,
          overflow: 'hidden',
          height: compact ? 14 : 16,
          marginBottom: compact ? 6 : 10,
        }}
      >
        {items.map((it) => (
          <div
            key={it.name}
            style={{
              width: `${it.pct}%`,
              background: it.color,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <span
              className="font-display"
              style={{
                fontSize: compact ? 9 : 10.5,
                color: '#fff',
                letterSpacing: '0.04em',
                fontWeight: 900,
              }}
            >
              {it.pct}%
            </span>
          </div>
        ))}
      </div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: compact ? 9.5 : 11,
          fontWeight: 700,
          color: 'var(--color-ink)',
          gap: 6,
          flexWrap: 'wrap',
        }}
      >
        {items.map((it) => (
          <span key={it.name} style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: 999,
                background: it.color,
                display: 'inline-block',
              }}
            />
            {it.name}
          </span>
        ))}
      </div>
    </div>
  );
}

const labelStyle = `
  .pattern-label {
    position: sticky;
    top: 0;
    z-index: 20;
    background: rgba(28,20,14,0.92);
    backdrop-filter: blur(12px);
    color: #FFE59E;
    padding: 10px 24px;
    font-size: 11px;
    font-weight: 900;
    letter-spacing: 0.25em;
    display: flex;
    align-items: center;
    gap: 16px;
  }
  .pattern-label small {
    font-size: 10.5px;
    font-weight: 500;
    opacity: 0.7;
    letter-spacing: 0.05em;
    margin-left: auto;
  }
`;
