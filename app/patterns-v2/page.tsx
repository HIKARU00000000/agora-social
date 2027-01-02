import Link from 'next/link';

export const metadata = { title: 'パターン試作 v2 | AGORA' };

/**
 * /patterns-v2 — 全ページ4案のインデックス。
 * tapple/with/モンパ 3サイトの構造分析を反映して構築した4つの方向性。
 */

const PATTERNS = [
  {
    slug: 'alpha',
    code: 'α',
    name: 'tapple+with ハイブリッド',
    sub: '実績数字 × カードUI主体 ×「AGORAの○○」接頭辞統一',
    color: 'linear-gradient(135deg, #FFE59E 0%, #FF9B8E 100%)',
    note: '情報量重視・一番安全牌',
  },
  {
    slug: 'beta',
    code: 'β',
    name: '開催日ドン!',
    sub: '大数字「1.23」で次回開催日が主役、ダーク基調',
    color:
      'radial-gradient(ellipse at 30% 20%, #3A1A14 0%, #0A0506 100%)',
    note: 'モンパdeコンパ寄り・前化獸的',
  },
  {
    slug: 'gamma',
    code: 'γ',
    name: 'アプリストア型',
    sub: 'App Store風のUI、アプリをプロダクトとして見せる',
    color: 'linear-gradient(135deg, #F5F5F7 0%, #D2D2D7 100%)',
    note: 'iOS美学・アプリらしさ',
  },
  {
    slug: 'delta',
    code: 'δ',
    name: '友達作りトーン型',
    sub: '共感系コピー × 写真grid ×「昼のゆるい密度」訴求',
    color: 'linear-gradient(135deg, #FBF7EC 0%, #FFCDB2 100%)',
    note: 'ブランド軸最優先・二層ポジ戦略と合致',
  },
];

export default function PatternsV2Index() {
  return (
    <section
      style={{
        minHeight: '100svh',
        background: '#FBF7EC',
        padding: '100px 24px',
      }}
    >
      <div style={{ maxWidth: 520, margin: '0 auto' }}>
        <p
          style={{
            fontSize: 11,
            fontWeight: 900,
            letterSpacing: '0.4em',
            color: 'var(--color-ink-meta)',
            marginBottom: 12,
          }}
        >
          パ タ ー ン 試 作 v 2
        </p>
        <h1 className="font-display" style={{ fontSize: 32, lineHeight: 1.3, marginBottom: 16 }}>
          3サイト分析から、
          <br />
          4つの方向性。
        </h1>
        <p style={{ fontSize: 13.5, color: 'var(--color-ink-soft)', lineHeight: 1.95, marginBottom: 40 }}>
          tapple / with / モンパdeコンパ を Playwright で読み取り、
          <br />
          AGORAに落とし込んだ4パターン。
          <br />
          各URLで全ページ試作が見られます。
        </p>

        <div style={{ display: 'grid', gap: 16 }}>
          {PATTERNS.map((p) => (
            <Link
              key={p.slug}
              href={`/patterns-v2/${p.slug}`}
              style={{
                display: 'block',
                background: '#fff',
                borderRadius: 24,
                overflow: 'hidden',
                boxShadow: '0 1px 0 rgba(28,20,14,0.06)',
              }}
            >
              <div
                style={{
                  background: p.color,
                  padding: '32px 24px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                  minHeight: 120,
                }}
              >
                <span
                  className="font-display"
                  style={{
                    fontSize: 48,
                    color: p.slug === 'beta' ? '#FFE59E' : '#1C140E',
                    lineHeight: 1,
                  }}
                >
                  {p.code}
                </span>
                <div>
                  <p
                    style={{
                      fontSize: 11,
                      fontWeight: 900,
                      letterSpacing: '0.2em',
                      color: p.slug === 'beta' ? 'rgba(255,255,255,0.6)' : 'rgba(28,20,14,0.5)',
                      marginBottom: 4,
                    }}
                  >
                    PATTERN {p.code}
                  </p>
                  <h2
                    className="font-display"
                    style={{
                      fontSize: 18,
                      color: p.slug === 'beta' ? '#fff' : '#1C140E',
                      lineHeight: 1.3,
                    }}
                  >
                    {p.name}
                  </h2>
                </div>
              </div>
              <div style={{ padding: '20px 22px' }}>
                <p style={{ fontSize: 13.5, color: 'var(--color-ink)', lineHeight: 1.75, fontWeight: 700 }}>
                  {p.sub}
                </p>
                <p style={{ fontSize: 11.5, color: 'var(--color-ink-meta)', marginTop: 8 }}>
                  {p.note}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <p style={{ fontSize: 11, color: 'var(--color-ink-meta)', marginTop: 40, lineHeight: 1.8 }}>
          採用するパターンが決まったら、既存の本番トップに反映します。
          <br />
          どれも「スマホフレーム乱用」から脱却し、カードUI主体の構成です。
        </p>
      </div>
    </section>
  );
}
