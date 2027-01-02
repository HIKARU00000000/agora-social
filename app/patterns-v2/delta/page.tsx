'use client';

import { AgoraLogo } from '@/app/_components/agora-logo';
import { ArrowRightIcon } from '@/app/_components/icons';

/**
 * Pattern δ — 友達作りトーン型
 * - HERO: 共感系の大型コピー
 * - ブランド軸最優先 (「友達作り × リアルイベント」)
 * - 写真ベース、横顔並べ、二層ポジ戦略と合致
 */

const LINE_URL = 'https://line.me/R/ti/p/@agora_matching_official';

export default function PatternDeltaPage() {
  return (
    <>
      <style>{styles}</style>
      <HeroDelta />
      <ForWhoDelta />
      <SceneDelta />
      <FlowDelta />
      <VoicesDelta />
      <CtaDelta />
    </>
  );
}

function HeroDelta() {
  return (
    <section
      style={{
        minHeight: '100svh',
        background: '#FBF7EC',
        padding: '18vh 24px 10vh',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        aria-hidden
        style={{
          position: 'absolute',
          top: '-10%',
          right: '-30%',
          width: 'min(700px, 90vw)',
          height: 'min(700px, 90vw)',
          background: 'radial-gradient(circle, #FFE59E 0%, transparent 65%)',
          opacity: 0.6,
          filter: 'blur(20px)',
        }}
      />
      <div
        aria-hidden
        style={{
          position: 'absolute',
          bottom: '0%',
          left: '-30%',
          width: 'min(600px, 85vw)',
          height: 'min(600px, 85vw)',
          background: 'radial-gradient(circle, #FFCDB2 0%, transparent 65%)',
          opacity: 0.5,
          filter: 'blur(20px)',
        }}
      />

      <div style={{ position: 'relative', maxWidth: 520, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 56 }}>
          <span style={{ display: 'inline-flex', width: 40, height: 40 }}>
            <AgoraLogo color="#1C140E" />
          </span>
          <span
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 22,
              fontWeight: 600,
              letterSpacing: '0.2em',
            }}
          >
            AGORA
          </span>
        </div>

        <h1
          className="font-display"
          style={{
            fontSize: 'clamp(38px, 10vw, 56px)',
            lineHeight: 1.22,
            letterSpacing: '-0.015em',
            marginBottom: 32,
          }}
        >
          いつもの友達以外と、
          <br />
          <span className="brush-underline">話した？</span>
        </h1>

        <p
          style={{
            fontSize: 15,
            lineHeight: 2.1,
            color: 'var(--color-ink-soft)',
            maxWidth: '26rem',
            marginBottom: 44,
          }}
        >
          仕事と家の往復で、
          <br />
          気づけば同じ顔ぶればかり。
          <br />
          <br />
          AGORAは、初対面の人と話せる友達作りの会。
          <br />
          ゆるく、深く、話せる場所です。
        </p>

        <div style={{ display: 'grid', gap: 12 }}>
          <a
            href={LINE_URL}
            style={{
              background: '#06C755',
              color: '#fff',
              padding: '16px 24px',
              borderRadius: 999,
              fontWeight: 900,
              fontSize: 15,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              boxShadow: '0 18px 40px -14px rgba(6,199,85,0.5)',
            }}
          >
            <span>
              LINEで1分ではじめる
              <span style={{ display: 'block', fontSize: 11, opacity: 0.85, marginTop: 2 }}>
                登録無料・匿名OK
              </span>
            </span>
            <ArrowRightIcon size={16} color="#fff" />
          </a>
        </div>
      </div>
    </section>
  );
}

function ForWhoDelta() {
  const items = [
    {
      t: 'ゆるく、広げたい人',
      d: 'ガツガツじゃなくていい。カフェで、気の合う人と話したい。',
    },
    {
      t: '新しい刺激が欲しい人',
      d: '職場と家の往復。たまには知らない人と、違う話をしたい。',
    },
    {
      t: '気の合う相手を見つけたい人',
      d: '友達でも、仲間でも、もしかしたら。会ってから決めたい。',
    },
  ];
  return (
    <section
      style={{
        background: '#fff',
        padding: '96px 24px',
      }}
    >
      <div style={{ maxWidth: 520, margin: '0 auto' }}>
        <h2
          className="font-display"
          style={{ fontSize: 28, lineHeight: 1.3, marginBottom: 40 }}
        >
          こんな人に、
          <br />
          来てほしい。
        </h2>
        <div style={{ display: 'grid', gap: 24 }}>
          {items.map((it, i) => (
            <div
              key={it.t}
              style={{
                display: 'grid',
                gridTemplateColumns: 'auto 1fr',
                gap: 24,
                alignItems: 'start',
              }}
            >
              <div
                className="font-display"
                style={{
                  fontSize: 42,
                  color: '#FFCDB2',
                  lineHeight: 1,
                  minWidth: 56,
                }}
              >
                {String(i + 1).padStart(2, '0')}
              </div>
              <div>
                <h3 className="font-display" style={{ fontSize: 19, marginBottom: 10 }}>
                  {it.t}
                </h3>
                <p style={{ fontSize: 14, color: 'var(--color-ink-soft)', lineHeight: 2 }}>
                  {it.d}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SceneDelta() {
  const scenes = [
    { t: '乾杯', color: '#FFE59E', ratio: '4/5' },
    { t: 'おしゃべり', color: '#FFCDB2', ratio: '1/1' },
    { t: '席替え', color: '#FFAE9A', ratio: '4/5' },
    { t: '連絡先交換', color: '#FF9B8E', ratio: '1/1' },
    { t: '次回の約束', color: '#FFE59E', ratio: '4/5' },
    { t: '余韻の時間', color: '#FFCDB2', ratio: '1/1' },
  ];
  return (
    <section
      style={{
        background: '#FBF7EC',
        padding: '96px 24px',
      }}
    >
      <div style={{ maxWidth: 520, margin: '0 auto' }}>
        <h2
          className="font-display"
          style={{ fontSize: 28, lineHeight: 1.3, marginBottom: 12 }}
        >
          AGORAの、
          <br />
          <span className="brush-underline">ひととき。</span>
        </h2>
        <p style={{ fontSize: 13.5, color: 'var(--color-ink-soft)', lineHeight: 1.95, marginBottom: 32 }}>
          12時に集まって、16時に解散。4時間の、ゆるい密度。
        </p>
        <div
          style={{
            columns: 2,
            columnGap: 10,
          }}
        >
          {scenes.map((s, i) => (
            <div
              key={s.t}
              style={{
                breakInside: 'avoid',
                marginBottom: 10,
                background: `linear-gradient(135deg, ${s.color} 0%, #fff 100%)`,
                borderRadius: 18,
                aspectRatio: s.ratio,
                display: 'flex',
                alignItems: 'flex-end',
                padding: 16,
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <span
                style={{
                  position: 'absolute',
                  top: 12,
                  left: 14,
                  fontSize: 10,
                  fontWeight: 900,
                  color: 'rgba(28,20,14,0.4)',
                  letterSpacing: '0.2em',
                }}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="font-display" style={{ fontSize: 17, color: '#1C140E' }}>
                {s.t}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FlowDelta() {
  const steps = [
    { no: '01', t: '気になった日に、LINE予約', d: 'LINE友達追加 → 名前と参加プランを送信。' },
    { no: '02', t: '当日、AGORA CAFÉへ', d: '名古屋 栄。昼の12時、ふらっと。' },
    { no: '03', t: 'ドリンクを片手に、話す', d: '自己紹介 → 席替え → フリー。4時間。' },
    { no: '04', t: '気が合えば、アプリで繋がる', d: 'QRで交換して、自分のペースで続きを。' },
  ];
  return (
    <section style={{ background: '#fff', padding: '96px 24px' }}>
      <div style={{ maxWidth: 520, margin: '0 auto' }}>
        <h2 className="font-display" style={{ fontSize: 28, lineHeight: 1.3, marginBottom: 36 }}>
          参加の流れ。
        </h2>
        <div style={{ position: 'relative', paddingLeft: 36 }}>
          <div
            style={{
              position: 'absolute',
              left: 15,
              top: 12,
              bottom: 12,
              width: 2,
              background:
                'linear-gradient(180deg, #FFE59E 0%, #FF9B8E 100%)',
            }}
          />
          {steps.map((s) => (
            <div
              key={s.no}
              style={{
                position: 'relative',
                paddingBottom: 32,
              }}
            >
              <span
                aria-hidden
                style={{
                  position: 'absolute',
                  left: -36,
                  top: 0,
                  width: 32,
                  height: 32,
                  borderRadius: 999,
                  background: '#fff',
                  border: '2px solid #FF9B8E',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 11,
                  fontWeight: 900,
                  color: '#D94F4F',
                }}
              >
                {s.no}
              </span>
              <h3 className="font-display" style={{ fontSize: 18, marginBottom: 6, paddingTop: 2 }}>
                {s.t}
              </h3>
              <p style={{ fontSize: 13.5, color: 'var(--color-ink-soft)', lineHeight: 1.95 }}>
                {s.d}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function VoicesDelta() {
  const stats = [
    { n: '83%', l: '当日、連絡先が増えた' },
    { n: '74%', l: '次回も参加したい' },
    { n: '7割', l: '1人で参加' },
  ];
  return (
    <section
      style={{
        background: 'linear-gradient(180deg, #FBF7EC 0%, #FFCDB2 100%)',
        padding: '96px 24px',
      }}
    >
      <div style={{ maxWidth: 520, margin: '0 auto' }}>
        <h2 className="font-display" style={{ fontSize: 28, lineHeight: 1.3, marginBottom: 36 }}>
          参加した人は、
          <br />
          どうだった？
        </h2>
        <div style={{ display: 'grid', gap: 14 }}>
          {stats.map((s) => (
            <div
              key={s.l}
              style={{
                background: '#fff',
                padding: '28px 26px',
                borderRadius: 24,
                display: 'flex',
                alignItems: 'baseline',
                gap: 20,
              }}
            >
              <span
                className="font-display"
                style={{
                  fontSize: 48,
                  color: '#D94F4F',
                  lineHeight: 1,
                  letterSpacing: '-0.02em',
                  minWidth: 92,
                }}
              >
                {s.n}
              </span>
              <span
                style={{ fontSize: 14, color: 'var(--color-ink)', fontWeight: 700, lineHeight: 1.5 }}
              >
                {s.l}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CtaDelta() {
  return (
    <section
      style={{
        background: '#1C140E',
        color: '#FBF7EC',
        padding: '112px 24px',
        textAlign: 'center',
      }}
    >
      <div style={{ maxWidth: 520, margin: '0 auto' }}>
        <h2
          className="font-display"
          style={{ fontSize: 32, lineHeight: 1.3, marginBottom: 20 }}
        >
          まず、
          <br />
          会ってみる？
        </h2>
        <p style={{ fontSize: 13.5, color: 'rgba(251,247,236,0.6)', lineHeight: 1.95, marginBottom: 36 }}>
          次回 2027年1月23日(土) 12:00 - 16:00
          <br />
          AGORA CAFÉ (名古屋 栄)
        </p>
        <a
          href={LINE_URL}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            background: '#06C755',
            color: '#fff',
            padding: '20px 36px',
            borderRadius: 999,
            fontWeight: 900,
            fontSize: 15,
            boxShadow: '0 20px 60px -15px rgba(6,199,85,0.5)',
          }}
        >
          LINEで1分ではじめる
          <ArrowRightIcon size={16} color="#fff" />
        </a>
      </div>
    </section>
  );
}

const styles = `
  summary::-webkit-details-marker { display: none; }
`;
