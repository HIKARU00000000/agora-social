import { PeopleIcon, DoorIcon, QrIcon } from '@/app/_components/icons';

/**
 * 比較セクションのデザインパターン試作ページ。
 * 本番トップには表示されず、/contrast-patterns URL でのみアクセス可能。
 * 4パターンを並べて、どれを本番適用するか選べるようにする。
 */

const APP_PAINS = [
  { n: '1', text: '延々と続くチャットに疲れる' },
  { n: '2', text: '会うまでに、時間がかかる' },
  { n: '3', text: '会ってみたら「何か違う」' },
  { n: '4', text: '1対1でいきなり会うのが怖い' },
];

const AGORA_FLOW = [
  { n: '1', text: 'イベントで直接会える', icon: DoorIcon },
  { n: '2', text: '大勢の場だから、怖くない', icon: PeopleIcon },
  { n: '3', text: '人柄・雰囲気が、その場で分かる' },
  { n: '4', text: 'お互い気が合えばアプリで繋がれる', icon: QrIcon, highlight: true },
];

/** ペイン→解決 のペア (D 案で使用) */
const PAIRS = [
  { pain: '延々と続くチャットに疲れる', fix: 'イベントで直接会える' },
  { pain: '会うまでに、時間がかかる', fix: '当日、その場で話せる' },
  { pain: '会ってみたら「何か違う」', fix: '人柄・雰囲気がその場で分かる' },
  { pain: '1対1でいきなり会うのが怖い', fix: '大勢の場だから、怖くない' },
];

export default function ContrastPatternsPage() {
  return (
    <div style={{ background: '#FBF7EC', minHeight: '100vh' }}>
      <style>{labelStyle}</style>

      <PatternBanner code="A" title="現状: 2カラム横並び + 赤枠AGORA" />
      <PatternA />

      <PatternBanner code="B" title="VS 表形式 — 項目を 1 行ずつ対比" />
      <PatternB />

      <PatternBanner code="C" title="重ねカード — AGORA が前面、既存アプリが背面" />
      <PatternC />

      <PatternBanner code="D" title="ペイン→解決 ペア縦積み" />
      <PatternD />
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

// ═══════════════════════════════════════════
// A: 現状
// ═══════════════════════════════════════════
function PatternA() {
  return (
    <section className="relative overflow-hidden" style={{ padding: '72px 20px 96px' }}>
      <div className="relative max-w-6xl mx-auto">
        <div className="text-center max-w-[40rem] mx-auto mb-10">
          <p className="text-[10.5px] font-black tracking-[0.45em] text-[color:var(--color-ink-meta)] mb-4">
            マッチングアプリに、疲れていませんか？
          </p>
          <h2 className="font-display text-[28px] sm:text-[34px] leading-[1.22] tracking-[-0.01em]">
            <span className="brush-underline">既存のアプリ</span>との違い
          </h2>
        </div>
        <div className="grid grid-cols-2 gap-3 items-stretch">
          <article className="relative rounded-[20px] p-4 sm:p-6 bg-white border border-[color:var(--color-ink-hair)]">
            <p className="text-[9.5px] font-black tracking-[0.2em] text-[color:var(--color-ink-meta)] mb-2 leading-tight">
              よくある
              <br />
              マッチングアプリ
            </p>
            <h3 className="font-display text-[15px] sm:text-[18px] leading-[1.35] mb-4">
              会うまでが、長い。
            </h3>
            <ol className="space-y-2.5">
              {APP_PAINS.map((f, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span
                    className="flex-shrink-0 inline-flex items-center justify-center w-6 h-6 rounded-full font-black text-[10px]"
                    style={{ background: 'rgba(28,20,14,0.08)', color: 'rgba(28,20,14,0.6)' }}
                  >
                    {f.n}
                  </span>
                  <span className="text-[11.5px] sm:text-[13px] leading-[1.6] pt-0.5">{f.text}</span>
                </li>
              ))}
            </ol>
          </article>
          <article
            className="relative rounded-[20px] p-4 sm:p-6 bg-white"
            style={{ boxShadow: '0 20px 50px -22px rgba(217,79,79,0.4), 0 0 0 2px #D94F4F inset' }}
          >
            <p className="text-[9.5px] font-black tracking-[0.2em] mb-2 leading-tight" style={{ color: '#D94F4F' }}>
              AGORAの
              <br />
              リアルマッチング
            </p>
            <h3 className="font-display text-[15px] sm:text-[18px] leading-[1.3] mb-4">
              <span className="brush-underline">まず会う</span>、だから速い。
            </h3>
            <ol className="space-y-2.5">
              {AGORA_FLOW.map((f, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span
                    className="flex-shrink-0 inline-flex items-center justify-center w-6 h-6 rounded-full font-black text-[10px]"
                    style={{
                      background: f.highlight ? '#D94F4F' : '#1C140E',
                      color: '#fff',
                    }}
                  >
                    {f.n}
                  </span>
                  <span className={`text-[11.5px] sm:text-[13px] leading-[1.6] pt-0.5 ${f.highlight ? 'font-black' : 'font-bold'}`}>
                    {f.text}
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

// ═══════════════════════════════════════════
// B: VS 表形式
// ═══════════════════════════════════════════
function PatternB() {
  const rows = [
    { topic: 'チャット', bad: '何週間も続く', good: 'いらない' },
    { topic: '会うまで', bad: '時間がかかる', good: '当日その場' },
    { topic: '人柄', bad: '画面越しは分からない', good: '直接感じられる' },
    { topic: '最初の不安', bad: '1対1で怖い', good: '大勢だから安心' },
  ];
  return (
    <section className="relative overflow-hidden" style={{ padding: '72px 20px 96px', background: '#FFF3E0' }}>
      <div className="relative max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-[10.5px] font-black tracking-[0.45em] text-[color:var(--color-ink-meta)] mb-4">
            項目別に、並べてみた
          </p>
          <h2 className="font-display text-[28px] sm:text-[34px] leading-[1.22]">
            <span className="brush-underline">既存のアプリ</span>との違い
          </h2>
        </div>
        <div
          className="rounded-[24px] overflow-hidden"
          style={{
            background: '#fff',
            boxShadow: '0 20px 50px -22px rgba(28,20,14,0.2), 0 0 0 1px rgba(28,20,14,0.06)',
          }}
        >
          {/* ヘッダ行 */}
          <div
            className="grid"
            style={{
              gridTemplateColumns: '1fr 1fr 1fr',
              borderBottom: '1px solid rgba(28,20,14,0.08)',
              background: '#FBF7EC',
            }}
          >
            <div style={{ padding: '14px 10px' }} />
            <div style={{ padding: '14px 8px', textAlign: 'center' }}>
              <p className="text-[9px] font-black tracking-[0.2em] text-[color:var(--color-ink-meta)] leading-tight">
                よくある
                <br />
                マッチングアプリ
              </p>
            </div>
            <div
              style={{
                padding: '14px 8px',
                textAlign: 'center',
                background: 'rgba(217,79,79,0.08)',
              }}
            >
              <p className="text-[9px] font-black tracking-[0.2em] leading-tight" style={{ color: '#D94F4F' }}>
                AGORA
              </p>
            </div>
          </div>
          {rows.map((r, i) => (
            <div
              key={r.topic}
              className="grid items-center"
              style={{
                gridTemplateColumns: '1fr 1fr 1fr',
                borderTop: i === 0 ? 'none' : '1px solid rgba(28,20,14,0.06)',
              }}
            >
              <div style={{ padding: '14px 12px' }}>
                <p className="text-[11px] font-black text-[color:var(--color-ink)]">{r.topic}</p>
              </div>
              <div style={{ padding: '14px 8px', textAlign: 'center' }}>
                <p className="text-[11px] text-[color:var(--color-ink-soft)] leading-tight">{r.bad}</p>
              </div>
              <div
                style={{
                  padding: '14px 8px',
                  textAlign: 'center',
                  background: 'rgba(217,79,79,0.04)',
                }}
              >
                <p className="text-[12px] font-black text-[color:var(--color-ink)] leading-tight">
                  {r.good}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════
// C: 重ねカード
// ═══════════════════════════════════════════
function PatternC() {
  return (
    <section className="relative overflow-hidden" style={{ padding: '72px 20px 120px' }}>
      <div className="relative max-w-6xl mx-auto">
        <div className="text-center max-w-[40rem] mx-auto mb-10">
          <p className="text-[10.5px] font-black tracking-[0.45em] text-[color:var(--color-ink-meta)] mb-4">
            会うまでの距離を、短く
          </p>
          <h2 className="font-display text-[28px] sm:text-[34px] leading-[1.22]">
            <span className="brush-underline">既存のアプリ</span>との違い
          </h2>
        </div>
        <div className="relative" style={{ paddingTop: 48 }}>
          {/* 背面: 既存アプリ (斜め+グレー) */}
          <article
            className="absolute rounded-[20px] p-5 bg-white border border-[color:var(--color-ink-hair)]"
            style={{
              top: 0,
              left: 8,
              right: 72,
              transform: 'rotate(-3deg)',
              opacity: 0.85,
              zIndex: 1,
            }}
          >
            <p className="text-[9.5px] font-black tracking-[0.2em] text-[color:var(--color-ink-meta)] mb-1.5 leading-tight">
              よくあるマッチングアプリ
            </p>
            <h3 className="font-display text-[15px] leading-[1.35] mb-3 text-[color:var(--color-ink-soft)]">
              会うまでが、長い。
            </h3>
            <ol className="space-y-1.5">
              {APP_PAINS.slice(0, 3).map((f, i) => (
                <li key={i} className="text-[11px] text-[color:var(--color-ink-soft)]">
                  <span className="opacity-60">・</span> {f.text}
                </li>
              ))}
            </ol>
          </article>

          {/* 前面: AGORA (大きく、まっすぐ) */}
          <article
            className="relative rounded-[24px] p-6 bg-white"
            style={{
              marginTop: 64,
              marginLeft: 20,
              marginRight: 8,
              boxShadow: '0 30px 70px -20px rgba(217,79,79,0.45), 0 0 0 2.5px #D94F4F inset',
              zIndex: 2,
            }}
          >
            <p className="text-[10.5px] font-black tracking-[0.3em] mb-2 leading-tight" style={{ color: '#D94F4F' }}>
              AGORAのリアルマッチング
            </p>
            <h3 className="font-display text-[20px] leading-[1.3] mb-5">
              <span className="brush-underline">まず会う</span>、だから速い。
            </h3>
            <ol className="space-y-3">
              {AGORA_FLOW.map((f, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span
                    className="flex-shrink-0 inline-flex items-center justify-center w-7 h-7 rounded-full font-black text-[11px]"
                    style={{
                      background: f.highlight ? '#D94F4F' : '#1C140E',
                      color: '#fff',
                    }}
                  >
                    {f.n}
                  </span>
                  <span className={`text-[13px] leading-[1.6] pt-0.5 ${f.highlight ? 'font-black' : 'font-bold'}`}>
                    {f.text}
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

// ═══════════════════════════════════════════
// D: ペイン→解決 ペア縦積み
// ═══════════════════════════════════════════
function PatternD() {
  return (
    <section className="relative overflow-hidden" style={{ padding: '72px 20px 96px', background: '#FFF3E0' }}>
      <div className="relative max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-[10.5px] font-black tracking-[0.45em] text-[color:var(--color-ink-meta)] mb-4">
            悩み別、AGORA の答え
          </p>
          <h2 className="font-display text-[28px] sm:text-[34px] leading-[1.22]">
            <span className="brush-underline">既存のアプリ</span>との違い
          </h2>
        </div>
        <div className="space-y-4">
          {PAIRS.map((p, i) => (
            <div
              key={i}
              className="rounded-[20px] overflow-hidden"
              style={{ background: '#fff', boxShadow: '0 12px 32px -22px rgba(28,20,14,0.2), 0 0 0 1px rgba(28,20,14,0.06)' }}
            >
              {/* ペイン行 */}
              <div style={{ padding: '14px 18px', background: 'rgba(28,20,14,0.04)' }}>
                <div className="flex items-start gap-3">
                  <span
                    className="flex-shrink-0 inline-flex items-center justify-center w-7 h-7 rounded-full font-black text-[10px]"
                    style={{ background: 'rgba(28,20,14,0.12)', color: 'rgba(28,20,14,0.5)' }}
                  >
                    {i + 1}
                  </span>
                  <div>
                    <p className="text-[9.5px] font-black tracking-[0.2em] text-[color:var(--color-ink-meta)] mb-1">
                      既存アプリでは
                    </p>
                    <p className="text-[13px] text-[color:var(--color-ink)] leading-[1.6]">{p.pain}</p>
                  </div>
                </div>
              </div>
              {/* 下矢印 */}
              <div style={{ textAlign: 'center', padding: '6px 0' }}>
                <span style={{ fontSize: 18, color: '#D94F4F' }}>↓</span>
              </div>
              {/* 解決行 */}
              <div style={{ padding: '14px 18px' }}>
                <div className="flex items-start gap-3">
                  <span
                    className="flex-shrink-0 inline-flex items-center justify-center w-7 h-7 rounded-full font-black text-[10px]"
                    style={{ background: '#D94F4F', color: '#fff' }}
                  >
                    ✓
                  </span>
                  <div>
                    <p className="text-[9.5px] font-black tracking-[0.2em] mb-1" style={{ color: '#D94F4F' }}>
                      AGORA なら
                    </p>
                    <p className="text-[13.5px] font-black text-[color:var(--color-ink)] leading-[1.6]">
                      {p.fix}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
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
