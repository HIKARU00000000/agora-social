/**
 * 開催の雰囲気カード試作ページ。
 * 4パターンを縦に並べて /vibes-patterns で確認できる。
 */

const VIDEO_SRC = '/videos/event-vibes.mp4';
const POSTER_SRC = '/videos/event-vibes-poster.jpg';

export default function VibesPatternsPage() {
  return (
    <div style={{ background: '#FBF7EC', minHeight: '100vh' }}>
      <style>{labelStyle}</style>

      <PatternBanner code="A" title="現状: 縦長カード + キャプション動画内" />
      <PatternA />

      <PatternBanner code="B" title="iPhone フレーム風 — スマホモック内で再生" />
      <PatternB />

      <PatternBanner code="C" title="ポラロイド風 — 白縁+傾斜で撮りたて感" />
      <PatternC />

      <PatternBanner code="D" title="全画面背景動画 — セクションに広げる" />
      <PatternD />

      <PatternBanner code="E" title="動画右寄せ + 左に大きなキャッチコピー" />
      <PatternE />

      <PatternBanner code="F" title="動画左寄せ + 右に特徴タイル3つ" />
      <PatternF />

      <PatternBanner code="G" title="動画右寄せ + 左に縦書き大タイポ" />
      <PatternG />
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
    <section style={{ padding: '48px 20px 72px', background: 'transparent' }}>
      <div className="relative max-w-6xl mx-auto">
        <div className="text-center max-w-[36rem] mx-auto mb-8">
          <p className="text-[10.5px] font-black tracking-[0.45em] text-[color:var(--color-ink-meta)] mb-3">
            当日の雰囲気
          </p>
          <h2 className="font-display text-[22px] sm:text-[28px] leading-[1.3] tracking-[-0.01em]">
            こんな感じで、
            <br />
            盛り上がっています。
          </h2>
        </div>
        <div className="relative mx-auto" style={{ maxWidth: 360 }}>
          <div
            className="relative overflow-hidden rounded-[28px]"
            style={{
              aspectRatio: '9 / 16',
              background: '#1C140E',
              boxShadow: '0 30px 70px -22px rgba(28,20,14,0.45), 0 0 0 1px rgba(28,20,14,0.06)',
            }}
          >
            <Video />
          </div>
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════
// B: iPhone フレーム風
// ═══════════════════════════════════════════
function PatternB() {
  return (
    <section style={{ padding: '48px 20px 72px', background: 'transparent' }}>
      <div className="relative max-w-6xl mx-auto">
        <div className="text-center max-w-[36rem] mx-auto mb-10">
          <p className="text-[10.5px] font-black tracking-[0.45em] text-[color:var(--color-ink-meta)] mb-3">
            当日の雰囲気
          </p>
          <h2 className="font-display text-[22px] sm:text-[28px] leading-[1.3] tracking-[-0.01em]">
            スマホ越しじゃ<br />伝わらない、熱量。
          </h2>
        </div>

        {/* iPhone フレーム風 */}
        <div
          className="relative mx-auto"
          style={{
            maxWidth: 280,
            padding: 10,
            borderRadius: 42,
            background: 'linear-gradient(145deg, #1C140E 0%, #3A2B20 100%)',
            boxShadow:
              '0 40px 80px -20px rgba(28,20,14,0.5), 0 0 0 1.5px #3A2B20, inset 0 1px 0 rgba(255,255,255,0.12)',
          }}
        >
          <div
            className="relative overflow-hidden"
            style={{
              aspectRatio: '9 / 19.5',
              borderRadius: 32,
              background: '#000',
            }}
          >
            <Video />
            {/* ノッチ */}
            <div
              aria-hidden
              style={{
                position: 'absolute',
                top: 8,
                left: '50%',
                transform: 'translateX(-50%)',
                width: 90,
                height: 22,
                background: '#000',
                borderRadius: 999,
                zIndex: 2,
              }}
            />
          </div>
          {/* サイドボタン(飾り) */}
          <div
            aria-hidden
            style={{
              position: 'absolute',
              left: -2,
              top: 96,
              width: 3,
              height: 54,
              background: '#3A2B20',
              borderRadius: 2,
            }}
          />
          <div
            aria-hidden
            style={{
              position: 'absolute',
              right: -2,
              top: 110,
              width: 3,
              height: 84,
              background: '#3A2B20',
              borderRadius: 2,
            }}
          />
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════
// C: ポラロイド風 — 白縁+傾斜
// ═══════════════════════════════════════════
function PatternC() {
  return (
    <section style={{ padding: '60px 20px 96px', background: 'transparent' }}>
      <div className="relative max-w-6xl mx-auto">
        <div className="text-center max-w-[36rem] mx-auto mb-12">
          <p className="text-[10.5px] font-black tracking-[0.45em] text-[color:var(--color-ink-meta)] mb-3">
            当日の雰囲気
          </p>
          <h2 className="font-display text-[22px] sm:text-[28px] leading-[1.3] tracking-[-0.01em]">
            スナップで見る、
            <br />
            その日の空気。
          </h2>
        </div>

        <div className="relative mx-auto" style={{ maxWidth: 320, transform: 'rotate(-2.5deg)' }}>
          <div
            className="relative"
            style={{
              background: '#fff',
              padding: '12px 12px 60px',
              borderRadius: 8,
              boxShadow:
                '0 30px 60px -18px rgba(28,20,14,0.38), 0 6px 16px -4px rgba(28,20,14,0.12)',
            }}
          >
            <div
              className="relative overflow-hidden"
              style={{
                aspectRatio: '9 / 16',
                background: '#1C140E',
                borderRadius: 3,
              }}
            >
              <Video />
            </div>
            <div style={{ textAlign: 'center', marginTop: 16 }}>
              <p
                className="font-display text-[14px]"
                style={{
                  fontFamily: "'Marker Felt', 'Caveat', cursive",
                  color: '#3A2B20',
                  letterSpacing: '0.18em',
                }}
              >
                AGORA
              </p>
            </div>
            {/* マスキングテープ */}
            <div
              aria-hidden
              style={{
                position: 'absolute',
                top: -18,
                left: '50%',
                transform: 'translateX(-50%) rotate(3deg)',
                width: 80,
                height: 22,
                background: 'rgba(255, 220, 140, 0.75)',
                borderLeft: '1px dashed rgba(255,255,255,0.4)',
                borderRight: '1px dashed rgba(255,255,255,0.4)',
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════
// D: 全画面背景動画 — セクションに広がる
// ═══════════════════════════════════════════
function PatternD() {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        padding: 0,
        minHeight: 520,
        background: '#1C140E',
      }}
    >
      <div
        aria-hidden
        style={{
          position: 'absolute',
          inset: 0,
          overflow: 'hidden',
        }}
      >
        <Video objectFit="cover" />
        {/* 上下グラデで文字視認性 */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(28,20,14,0.55) 0%, rgba(28,20,14,0.15) 30%, rgba(28,20,14,0.15) 60%, rgba(28,20,14,0.75) 100%)',
          }}
        />
      </div>

      <div
        className="relative flex flex-col justify-between"
        style={{
          minHeight: 520,
          padding: '40px 24px',
          color: '#FBF7EC',
          zIndex: 1,
        }}
      >
        <div>
          <p className="text-[10.5px] font-black tracking-[0.45em]" style={{ color: '#FFE59E' }}>
            当日の雰囲気
          </p>
          <h2 className="font-display text-[26px] sm:text-[32px] leading-[1.25] mt-3" style={{ color: '#fff' }}>
            ここに集まると、
            <br />
            こんな時間が、生まれる。
          </h2>
        </div>
        <div />

      </div>
    </section>
  );
}

// ═══════════════════════════════════════════
// E: 動画右寄せ + 左に大きなキャッチコピー
// ═══════════════════════════════════════════
function PatternE() {
  return (
    <section style={{ padding: '60px 20px 80px', background: 'transparent' }}>
      <div
        className="relative mx-auto"
        style={{
          maxWidth: 520,
          display: 'grid',
          gridTemplateColumns: '1fr 180px',
          gap: 18,
          alignItems: 'center',
        }}
      >
        {/* 左: 大きなキャッチコピー */}
        <div>
          <p className="text-[10px] font-black tracking-[0.4em] text-[color:var(--color-ink-meta)] mb-3">
            当日の雰囲気
          </p>
          <h2
            className="font-display leading-[1.2] tracking-[-0.015em]"
            style={{ fontSize: 'clamp(24px, 7.5vw, 36px)', color: 'var(--color-ink)' }}
          >
            この場所で、
            <br />
            <span className="brush-underline">繋がりが</span>
            <br />
            生まれている。
          </h2>
          <p
            className="mt-4 text-[color:var(--color-ink-soft)]"
            style={{ fontSize: 12.5, lineHeight: 1.9 }}
          >
            動画で伝わる、当日の熱量。
          </p>
        </div>

        {/* 右: 縦動画 */}
        <div
          className="relative overflow-hidden rounded-[24px]"
          style={{
            aspectRatio: '9 / 16',
            background: '#1C140E',
            boxShadow: '0 22px 50px -20px rgba(28,20,14,0.4), 0 0 0 1px rgba(28,20,14,0.06)',
          }}
        >
          <Video />
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════
// F: 動画左寄せ + 右に特徴タイル3つ
// ═══════════════════════════════════════════
function PatternF() {
  const tiles = [
    { label: '初参加', value: '歓迎' },
    { label: 'ドリンク', value: '各種' },
    { label: 'スタッフ', value: '常駐' },
  ];
  return (
    <section style={{ padding: '60px 20px 80px', background: 'transparent' }}>
      <div className="relative mx-auto" style={{ maxWidth: 520 }}>
        <div className="text-center mb-8">
          <p className="text-[10px] font-black tracking-[0.4em] text-[color:var(--color-ink-meta)] mb-2">
            当日の雰囲気
          </p>
          <h2
            className="font-display leading-[1.3] tracking-[-0.01em]"
            style={{ fontSize: 'clamp(22px, 6.5vw, 30px)', color: 'var(--color-ink)' }}
          >
            こんな場所で、<br />お待ちしています。
          </h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '170px 1fr', gap: 16 }}>
          {/* 左: 動画 */}
          <div
            className="relative overflow-hidden rounded-[24px]"
            style={{
              aspectRatio: '9 / 16',
              background: '#1C140E',
              boxShadow: '0 22px 50px -20px rgba(28,20,14,0.4), 0 0 0 1px rgba(28,20,14,0.06)',
            }}
          >
            <Video />
          </div>
          {/* 右: 縦に特徴タイル3つ */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {tiles.map((t) => (
              <div
                key={t.label}
                style={{
                  background: '#fff',
                  borderRadius: 18,
                  padding: '14px 16px',
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  boxShadow: '0 12px 28px -20px rgba(28,20,14,0.25), 0 0 0 1px rgba(28,20,14,0.06)',
                }}
              >
                <p
                  className="font-black tracking-[0.3em] text-[color:var(--color-ink-meta)]"
                  style={{ fontSize: 9.5, marginBottom: 4 }}
                >
                  {t.label}
                </p>
                <p className="font-display" style={{ fontSize: 22, color: '#1C140E', lineHeight: 1 }}>
                  {t.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════
// G: 動画右寄せ + 左に縦書き大タイポ
// ═══════════════════════════════════════════
function PatternG() {
  return (
    <section style={{ padding: '60px 20px 96px', background: 'transparent' }}>
      <div
        className="relative mx-auto"
        style={{
          maxWidth: 520,
          display: 'grid',
          gridTemplateColumns: 'auto 170px',
          gap: 24,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        {/* 左: 縦書き大タイポ */}
        <div
          style={{
            writingMode: 'vertical-rl',
            textOrientation: 'upright',
            fontFamily: 'var(--font-display)',
            fontWeight: 900,
            lineHeight: 1.05,
            letterSpacing: '0.1em',
            color: 'var(--color-ink)',
            fontSize: 'clamp(32px, 9vw, 44px)',
            padding: '4px 0',
          }}
        >
          当日の、ひととき
          <span
            style={{
              display: 'block',
              marginTop: 18,
              fontSize: '0.35em',
              fontWeight: 700,
              letterSpacing: '0.4em',
              color: 'var(--color-ink-meta)',
            }}
          >
            AGORA
          </span>
        </div>

        {/* 右: 動画 */}
        <div
          className="relative overflow-hidden rounded-[24px]"
          style={{
            aspectRatio: '9 / 16',
            background: '#1C140E',
            boxShadow: '0 22px 50px -20px rgba(28,20,14,0.4), 0 0 0 1px rgba(28,20,14,0.06)',
          }}
        >
          <Video />
        </div>
      </div>
    </section>
  );
}

// ───────── 共通の <video> ラッパ ─────────
function Video({ objectFit = 'cover' }: { objectFit?: 'cover' | 'contain' }) {
  return (
    <video
      src={VIDEO_SRC}
      poster={POSTER_SRC}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        objectFit,
      }}
    />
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
