'use client';

import { AgoraLogo } from '@/app/_components/agora-logo';
import { ArrowRightIcon } from '@/app/_components/icons';

/**
 * Pattern γ — アプリストア型
 * - HERO: App Store風 (アイコン + 名前 + ダウンロード)
 * - スクショ横スクロール
 * - 機能詳細 + 当日体験
 * - サービス主役 (アプリのプロダクト性を前面化)
 */

const LINE_URL = 'https://line.me/R/ti/p/@agora_matching_official';

export default function PatternGammaPage() {
  return (
    <>
      <style>{styles}</style>
      <HeroGamma />
      <ScreensGamma />
      <FeaturesGamma />
      <ExperienceGamma />
      <RatingsGamma />
      <CtaGamma />
    </>
  );
}

function HeroGamma() {
  return (
    <section
      style={{
        background: '#F5F5F7',
        padding: '100px 20px 60px',
        minHeight: '85svh',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{ maxWidth: 520, margin: '0 auto' }}>
        <p
          style={{
            fontSize: 11,
            fontWeight: 700,
            color: '#86868B',
            letterSpacing: '0.1em',
            marginBottom: 32,
          }}
        >
          Lifestyle · Social
        </p>

        <div style={{ display: 'flex', gap: 20, alignItems: 'center', marginBottom: 28 }}>
          <div
            style={{
              width: 108,
              height: 108,
              borderRadius: 26,
              background:
                'linear-gradient(135deg, #FFE59E 0%, #FFAE9A 55%, #FF9B8E 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow:
                '0 10px 30px -10px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.3)',
              flexShrink: 0,
            }}
          >
            <span style={{ width: 70, height: 70 }}>
              <AgoraLogo color="#1C140E" />
            </span>
          </div>
          <div>
            <h1
              className="font-display"
              style={{ fontSize: 26, letterSpacing: '0.04em', lineHeight: 1.1 }}
            >
              AGORA
            </h1>
            <p style={{ fontSize: 13, color: '#86868B', marginTop: 4 }}>
              会ってから、繋がるアプリ
            </p>
            <p style={{ fontSize: 11, color: '#86868B', marginTop: 6 }}>
              AGORA, Inc.
            </p>
          </div>
        </div>

        <a
          href={LINE_URL}
          style={{
            display: 'block',
            background: '#0071E3',
            color: '#fff',
            padding: '14px 32px',
            borderRadius: 999,
            textAlign: 'center',
            fontWeight: 900,
            fontSize: 15,
            width: '100%',
            marginBottom: 28,
          }}
        >
          入手
        </a>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr 1fr',
            gap: 0,
            paddingTop: 16,
            borderTop: '1px solid #D2D2D7',
            textAlign: 'center',
          }}
        >
          <Stat n="4.6" l="評価" sub="★★★★★" />
          <Stat n="18+" l="年齢" sub="独身限定" />
          <Stat n="無料" l="参加費" sub="初回" />
          <Stat n="名古屋" l="開催地" sub="栄" />
        </div>
      </div>

      <div
        aria-hidden
        style={{
          position: 'absolute',
          top: '50%',
          right: -40,
          transform: 'translateY(-50%) rotate(8deg)',
          opacity: 0.08,
          width: 300,
          height: 300,
        }}
      >
        <AgoraLogo color="#1C140E" />
      </div>
    </section>
  );
}

function Stat({ n, l, sub }: { n: string; l: string; sub: string }) {
  return (
    <div style={{ padding: '4px 8px', borderLeft: '1px solid #D2D2D7', borderLeftWidth: 0 }}>
      <p className="font-display" style={{ fontSize: 16, color: '#1C140E', lineHeight: 1 }}>
        {n}
      </p>
      <p style={{ fontSize: 10, color: '#86868B', marginTop: 4 }}>{sub}</p>
      <p style={{ fontSize: 9.5, color: '#86868B', marginTop: 2, letterSpacing: '0.1em' }}>
        {l}
      </p>
    </div>
  );
}

function ScreensGamma() {
  const screens = [
    { t: 'QRで交換', c: '#FFE59E', sub: '会場でその場で' },
    { t: 'プロフィール', c: '#FFCDB2', sub: '価値観で深掘り' },
    { t: 'マッチ一覧', c: '#FFAE9A', sub: '会った人だけ' },
    { t: 'チャット', c: '#FF9B8E', sub: '自分のペースで' },
  ];
  return (
    <section style={{ background: '#fff', padding: '72px 0 60px' }}>
      <div style={{ padding: '0 20px', maxWidth: 520, margin: '0 auto 24px' }}>
        <h2 className="font-display" style={{ fontSize: 22 }}>
          プレビュー
        </h2>
      </div>
      <div
        style={{
          display: 'flex',
          gap: 16,
          overflowX: 'auto',
          padding: '8px 20px 24px',
          scrollSnapType: 'x mandatory',
          WebkitOverflowScrolling: 'touch',
        }}
      >
        {screens.map((s) => (
          <div
            key={s.t}
            style={{
              flex: '0 0 230px',
              aspectRatio: '9 / 18',
              borderRadius: 32,
              background: `linear-gradient(180deg, ${s.c} 0%, #FFFFFF 100%)`,
              scrollSnapAlign: 'start',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              padding: 20,
              boxShadow: '0 20px 50px -20px rgba(28,20,14,0.25)',
            }}
          >
            <div
              style={{
                background: 'rgba(255,255,255,0.9)',
                borderRadius: 20,
                padding: '16px 18px',
                marginBottom: 10,
              }}
            >
              <p style={{ fontSize: 10.5, color: 'var(--color-ink-meta)', fontWeight: 900 }}>
                SCREEN
              </p>
              <p className="font-display" style={{ fontSize: 18, marginTop: 4 }}>
                {s.t}
              </p>
              <p style={{ fontSize: 11.5, color: 'var(--color-ink-soft)', marginTop: 4 }}>
                {s.sub}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function FeaturesGamma() {
  const features = [
    {
      t: 'リアルイベントで出会う',
      d: 'リアルイベントでまず話す。顔・声・雰囲気を見てから判断。',
    },
    {
      t: 'QRでその場で交換',
      d: '気になった人とだけQRで連絡先交換。SNSはいらない。',
    },
    {
      t: 'プロフィールで深掘り',
      d: 'MBTI・趣味・価値観。会ったあとに読み直して、もっと知る。',
    },
    {
      t: '自分のペースで繋がる',
      d: '当日の空気感のまま、チャットでやり取り。グループ機能も。',
    },
  ];
  return (
    <section style={{ background: '#F5F5F7', padding: '88px 20px' }}>
      <div style={{ maxWidth: 520, margin: '0 auto' }}>
        <h2
          className="font-display"
          style={{ fontSize: 24, letterSpacing: '-0.015em', marginBottom: 32 }}
        >
          アプリでできること
        </h2>
        <div style={{ display: 'grid', gap: 10 }}>
          {features.map((f, i) => (
            <div
              key={f.t}
              style={{
                background: '#fff',
                padding: '20px 22px',
                borderRadius: 16,
                display: 'grid',
                gridTemplateColumns: '28px 1fr',
                gap: 16,
                alignItems: 'start',
              }}
            >
              <span
                className="font-display"
                style={{
                  fontSize: 18,
                  color: '#86868B',
                  lineHeight: 1,
                  paddingTop: 4,
                }}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 style={{ fontSize: 14.5, fontWeight: 900, marginBottom: 6 }}>{f.t}</h3>
                <p style={{ fontSize: 13, color: 'var(--color-ink-soft)', lineHeight: 1.85 }}>
                  {f.d}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ExperienceGamma() {
  const scenes = [
    { t: '乾杯', s: '12:30' },
    { t: '席替え', s: '13:30' },
    { t: 'フリー', s: '14:30' },
    { t: '交換', s: '15:30' },
  ];
  return (
    <section style={{ background: '#fff', padding: '88px 20px' }}>
      <div style={{ maxWidth: 520, margin: '0 auto' }}>
        <h2
          className="font-display"
          style={{ fontSize: 24, letterSpacing: '-0.015em', marginBottom: 12 }}
        >
          当日の、会場で。
        </h2>
        <p style={{ fontSize: 13.5, color: 'var(--color-ink-soft)', lineHeight: 1.9, marginBottom: 28 }}>
          アプリはあくまで会ったあとの道具。主役はリアルの時間です。
        </p>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 10,
          }}
        >
          {scenes.map((s) => (
            <div
              key={s.t}
              style={{
                aspectRatio: '1',
                background:
                  'linear-gradient(135deg, #FFE59E 0%, #FFAE9A 100%)',
                borderRadius: 20,
                position: 'relative',
                overflow: 'hidden',
                padding: 18,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <span
                style={{
                  fontSize: 10.5,
                  fontWeight: 900,
                  color: 'rgba(28,20,14,0.5)',
                  letterSpacing: '0.2em',
                }}
              >
                {s.s}
              </span>
              <span className="font-display" style={{ fontSize: 26, color: '#1C140E' }}>
                {s.t}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function RatingsGamma() {
  return (
    <section style={{ background: '#F5F5F7', padding: '72px 20px' }}>
      <div style={{ maxWidth: 520, margin: '0 auto' }}>
        <h2 className="font-display" style={{ fontSize: 22, marginBottom: 24 }}>
          評価と実績
        </h2>
        <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
          <div>
            <p
              className="font-display"
              style={{ fontSize: 52, color: '#1C140E', lineHeight: 1 }}
            >
              4.6
            </p>
            <p style={{ fontSize: 13, color: '#FFBE0B', marginTop: 4 }}>★★★★★</p>
            <p style={{ fontSize: 11, color: '#86868B', marginTop: 4 }}>評価</p>
          </div>
          <div style={{ flex: 1 }}>
            {[5, 4, 3, 2, 1].map((n) => {
              const pct = [78, 15, 5, 1, 1][5 - n];
              return (
                <div
                  key={n}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '14px 1fr 30px',
                    gap: 8,
                    alignItems: 'center',
                    marginBottom: 6,
                  }}
                >
                  <span style={{ fontSize: 10, color: '#86868B' }}>{n}</span>
                  <div
                    style={{
                      background: '#D2D2D7',
                      height: 5,
                      borderRadius: 999,
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        width: `${pct}%`,
                        height: '100%',
                        background: '#1C140E',
                      }}
                    />
                  </div>
                  <span style={{ fontSize: 10, color: '#86868B' }}>{pct}%</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function CtaGamma() {
  return (
    <section style={{ background: '#F5F5F7', padding: '80px 20px 112px' }}>
      <div style={{ maxWidth: 520, margin: '0 auto', textAlign: 'center' }}>
        <div
          style={{
            width: 88,
            height: 88,
            borderRadius: 22,
            background:
              'linear-gradient(135deg, #FFE59E 0%, #FFAE9A 55%, #FF9B8E 100%)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 10px 30px -10px rgba(0,0,0,0.3)',
            marginBottom: 20,
          }}
        >
          <span style={{ width: 56, height: 56 }}>
            <AgoraLogo color="#1C140E" />
          </span>
        </div>
        <h2
          className="font-display"
          style={{ fontSize: 24, lineHeight: 1.3, marginBottom: 16 }}
        >
          まず、入手。
        </h2>
        <p style={{ fontSize: 13, color: 'var(--color-ink-soft)', marginBottom: 28 }}>
          LINE登録でアプリが使えるようになります。
        </p>
        <a
          href={LINE_URL}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            background: '#0071E3',
            color: '#fff',
            padding: '16px 48px',
            borderRadius: 999,
            fontWeight: 900,
            fontSize: 15,
          }}
        >
          入手
          <ArrowRightIcon size={14} color="#fff" />
        </a>
      </div>
    </section>
  );
}

const styles = `
  summary::-webkit-details-marker { display: none; }
`;
