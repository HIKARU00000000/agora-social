'use client';

import { AgoraLogo } from '@/app/_components/agora-logo';
import { ArrowRightIcon } from '@/app/_components/icons';

/**
 * Pattern β — モンパ型 (開催日ドン!)
 * - HERO: 大数字「1.23」で次回開催日を主役化
 * - ダーク基調 + ネオン風アクセント
 * - イベント型訴求に全振り
 */

const LINE_URL = 'https://line.me/R/ti/p/@agora_matching_official';

export default function PatternBetaPage() {
  return (
    <>
      <style>{styles}</style>
      <HeroBeta />
      <EventDetailBeta />
      <PricingBeta />
      <TimelineBeta />
      <VenueBeta />
      <CtaBeta />
    </>
  );
}

function HeroBeta() {
  return (
    <section
      style={{
        minHeight: '100svh',
        background:
          'radial-gradient(ellipse at 30% 20%, #3A1A14 0%, #1A0D0A 60%, #0A0506 100%)',
        position: 'relative',
        overflow: 'hidden',
        padding: '14vh 24px 10vh',
        color: '#fff',
      }}
    >
      <div
        aria-hidden
        style={{
          position: 'absolute',
          top: '-10%',
          right: '-20%',
          width: 'min(700px, 90vw)',
          height: 'min(700px, 90vw)',
          background: 'radial-gradient(circle, rgba(255,120,80,0.35) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />
      <div
        aria-hidden
        style={{
          position: 'absolute',
          bottom: '-10%',
          left: '-20%',
          width: 'min(600px, 80vw)',
          height: 'min(600px, 80vw)',
          background: 'radial-gradient(circle, rgba(255,180,100,0.2) 0%, transparent 70%)',
          filter: 'blur(50px)',
        }}
      />

      <div style={{ position: 'relative', maxWidth: 520, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 32 }}>
          <span style={{ display: 'inline-flex', width: 44, height: 44 }}>
            <AgoraLogo color="#FFE59E" />
          </span>
          <span
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 28,
              fontWeight: 600,
              letterSpacing: '0.2em',
              color: '#FFE59E',
            }}
          >
            AGORA
          </span>
        </div>

        <p
          style={{
            fontSize: 11,
            fontWeight: 900,
            letterSpacing: '0.4em',
            color: '#FF8A5C',
            marginBottom: 20,
          }}
        >
          次 回 開 催
        </p>

        <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, marginBottom: 24 }}>
          <span
            className="font-display"
            style={{
              fontSize: 'clamp(100px, 32vw, 180px)',
              lineHeight: 0.85,
              letterSpacing: '-0.04em',
              background:
                'linear-gradient(180deg, #FFE59E 0%, #FF8A5C 50%, #D94F4F 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              textShadow: '0 0 60px rgba(255,138,92,0.3)',
              fontWeight: 900,
            }}
          >
            1.23
          </span>
          <div style={{ paddingBottom: 12 }}>
            <p
              className="font-display"
              style={{ fontSize: 24, color: '#FFE59E', lineHeight: 1 }}
            >
              SAT
            </p>
            <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)', marginTop: 4 }}>
              2027
            </p>
          </div>
        </div>

        <div
          style={{
            background: 'rgba(255,229,158,0.08)',
            border: '1px solid rgba(255,229,158,0.2)',
            borderRadius: 16,
            padding: '18px 22px',
            marginBottom: 32,
          }}
        >
          <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', marginBottom: 6 }}>
            20代限定 リアルイベント
          </p>
          <p style={{ fontSize: 18, fontWeight: 900, color: '#fff' }}>
            12:00 - 16:00 / AGORA CAFÉ (名古屋)
          </p>
          <p style={{ fontSize: 12, color: '#FF8A5C', marginTop: 10, fontWeight: 700 }}>
            残席 あと 7 席
          </p>
        </div>

        <a
          href={LINE_URL}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: 'linear-gradient(90deg, #D94F4F 0%, #FF8A5C 100%)',
            color: '#fff',
            padding: '20px 24px',
            borderRadius: 999,
            fontWeight: 900,
            fontSize: 15,
            boxShadow: '0 20px 60px -15px rgba(217,79,79,0.6)',
          }}
        >
          <span>
            今すぐ予約する
            <span style={{ display: 'block', fontSize: 10.5, opacity: 0.85, marginTop: 2 }}>
              LINEで1分
            </span>
          </span>
          <ArrowRightIcon size={18} color="#fff" />
        </a>
      </div>
    </section>
  );
}

function EventDetailBeta() {
  const details = [
    { label: '開催日', value: '2027年1月23日(土)' },
    { label: '時間', value: '12:00 - 16:00' },
    { label: '会場', value: 'AGORA CAFÉ (名古屋 栄)' },
    { label: '定員', value: '男性15名 / 女性15名' },
    { label: '対象', value: '20代独身 (未婚)' },
    { label: '雰囲気', value: 'ゆるめ・初対面歓迎' },
  ];
  return (
    <section style={{ background: '#0A0506', padding: '88px 24px', color: '#fff' }}>
      <div style={{ maxWidth: 520, margin: '0 auto' }}>
        <p
          style={{
            fontSize: 11,
            fontWeight: 900,
            letterSpacing: '0.4em',
            color: '#FF8A5C',
            marginBottom: 12,
          }}
        >
          開 催 詳 細
        </p>
        <h2
          className="font-display"
          style={{ fontSize: 30, lineHeight: 1.3, marginBottom: 32 }}
        >
          当日の、ぜんぶ。
        </h2>
        <div
          style={{
            background: 'rgba(255,255,255,0.04)',
            borderRadius: 20,
            overflow: 'hidden',
            border: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          {details.map((d, i) => (
            <div
              key={d.label}
              style={{
                display: 'grid',
                gridTemplateColumns: '100px 1fr',
                padding: '18px 22px',
                borderTop: i === 0 ? 'none' : '1px solid rgba(255,255,255,0.06)',
                alignItems: 'center',
              }}
            >
              <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', fontWeight: 700 }}>
                {d.label}
              </span>
              <span style={{ fontSize: 14.5, fontWeight: 900 }}>{d.value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PricingBeta() {
  const plans = [
    {
      name: '通常プラン',
      sub: '1ドリンクチケット付き',
      male: '¥2,500',
      female: '¥1,500',
      highlight: false,
    },
    {
      name: '飲み放題プラン',
      sub: '当日乾杯し放題',
      male: '¥3,500',
      female: '¥2,500',
      highlight: true,
    },
  ];
  return (
    <section
      style={{
        background: 'linear-gradient(180deg, #0A0506 0%, #1A0D0A 100%)',
        padding: '88px 24px',
        color: '#fff',
      }}
    >
      <div style={{ maxWidth: 520, margin: '0 auto' }}>
        <p
          style={{
            fontSize: 11,
            fontWeight: 900,
            letterSpacing: '0.4em',
            color: '#FF8A5C',
            marginBottom: 12,
          }}
        >
          料 金
        </p>
        <h2 className="font-display" style={{ fontSize: 30, lineHeight: 1.3, marginBottom: 28 }}>
          2つのプランから。
        </h2>
        <div style={{ display: 'grid', gap: 14 }}>
          {plans.map((p) => (
            <div
              key={p.name}
              style={{
                background: p.highlight
                  ? 'linear-gradient(135deg, rgba(217,79,79,0.2) 0%, rgba(255,138,92,0.15) 100%)'
                  : 'rgba(255,255,255,0.04)',
                border: p.highlight
                  ? '1px solid rgba(255,138,92,0.4)'
                  : '1px solid rgba(255,255,255,0.08)',
                borderRadius: 20,
                padding: '24px 22px',
                position: 'relative',
              }}
            >
              {p.highlight && (
                <span
                  style={{
                    position: 'absolute',
                    top: -11,
                    left: 22,
                    background: 'linear-gradient(90deg, #D94F4F, #FF8A5C)',
                    padding: '4px 12px',
                    borderRadius: 999,
                    fontSize: 10.5,
                    fontWeight: 900,
                    letterSpacing: '0.1em',
                  }}
                >
                  おすすめ
                </span>
              )}
              <h3 className="font-display" style={{ fontSize: 22, marginBottom: 4 }}>
                {p.name}
              </h3>
              <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)', marginBottom: 20 }}>
                {p.sub}
              </p>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: 12,
                  paddingTop: 16,
                  borderTop: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <div>
                  <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', marginBottom: 4 }}>
                    男性
                  </p>
                  <p className="font-display" style={{ fontSize: 24, color: '#fff' }}>
                    {p.male}
                  </p>
                </div>
                <div>
                  <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', marginBottom: 4 }}>
                    女性
                  </p>
                  <p className="font-display" style={{ fontSize: 24, color: '#FF8A5C' }}>
                    {p.female}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TimelineBeta() {
  const times = [
    { t: '12:00', a: '受付・ドリンク1杯目' },
    { t: '12:30', a: '乾杯・自己紹介' },
    { t: '13:30', a: '席替えタイム' },
    { t: '14:30', a: 'フリータイム' },
    { t: '15:30', a: 'クロージング・交換タイム' },
    { t: '16:00', a: '終了' },
  ];
  return (
    <section style={{ background: '#1A0D0A', padding: '88px 24px', color: '#fff' }}>
      <div style={{ maxWidth: 520, margin: '0 auto' }}>
        <p
          style={{
            fontSize: 11,
            fontWeight: 900,
            letterSpacing: '0.4em',
            color: '#FF8A5C',
            marginBottom: 12,
          }}
        >
          当 日 の 流 れ
        </p>
        <h2 className="font-display" style={{ fontSize: 30, lineHeight: 1.3, marginBottom: 32 }}>
          4時間のタイムライン。
        </h2>
        <div style={{ position: 'relative', paddingLeft: 20 }}>
          <div
            style={{
              position: 'absolute',
              left: 7,
              top: 10,
              bottom: 10,
              width: 2,
              background:
                'linear-gradient(180deg, #FF8A5C 0%, #D94F4F 100%)',
            }}
          />
          {times.map((t) => (
            <div
              key={t.t}
              style={{
                position: 'relative',
                paddingBottom: 24,
                display: 'grid',
                gridTemplateColumns: '80px 1fr',
                gap: 16,
              }}
            >
              <span
                aria-hidden
                style={{
                  position: 'absolute',
                  left: -20,
                  top: 4,
                  width: 16,
                  height: 16,
                  borderRadius: 999,
                  background: '#FF8A5C',
                  border: '3px solid #1A0D0A',
                  boxShadow: '0 0 12px rgba(255,138,92,0.6)',
                }}
              />
              <span
                className="font-display"
                style={{ fontSize: 18, color: '#FFE59E', lineHeight: 1.1 }}
              >
                {t.t}
              </span>
              <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.85)', lineHeight: 1.5 }}>
                {t.a}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function VenueBeta() {
  return (
    <section style={{ background: '#0A0506', padding: '88px 24px', color: '#fff' }}>
      <div style={{ maxWidth: 520, margin: '0 auto' }}>
        <p
          style={{
            fontSize: 11,
            fontWeight: 900,
            letterSpacing: '0.4em',
            color: '#FF8A5C',
            marginBottom: 12,
          }}
        >
          会 場
        </p>
        <h2 className="font-display" style={{ fontSize: 30, lineHeight: 1.3, marginBottom: 24 }}>
          AGORA CAFÉ
          <br />
          <span style={{ color: '#FFE59E', fontSize: 20 }}>名古屋 栄</span>
        </h2>
        <div
          style={{
            aspectRatio: '4/3',
            background:
              'linear-gradient(135deg, #3A1A14 0%, #1A0D0A 100%)',
            borderRadius: 20,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 24,
            border: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.2em' }}>
            会場写真プレースホルダ
          </span>
        </div>
        <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.75)', lineHeight: 2 }}>
          昼は陽光が差し込むカフェ、夜はネオンが灯るバー。
          <br />
          AGORAだけの貸切空間で、出会いが生まれます。
        </p>
      </div>
    </section>
  );
}

function CtaBeta() {
  return (
    <section
      style={{
        background:
          'radial-gradient(ellipse at 50% 50%, #3A1A14 0%, #0A0506 100%)',
        padding: '112px 24px',
        color: '#fff',
        textAlign: 'center',
      }}
    >
      <p
        style={{
          fontSize: 11,
          fontWeight: 900,
          letterSpacing: '0.4em',
          color: '#FF8A5C',
          marginBottom: 12,
        }}
      >
        次 回 開 催 ま で
      </p>
      <div
        className="font-display"
        style={{
          fontSize: 'clamp(80px, 24vw, 140px)',
          lineHeight: 0.85,
          letterSpacing: '-0.04em',
          background: 'linear-gradient(180deg, #FFE59E 0%, #FF8A5C 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: 32,
        }}
      >
        1.23
      </div>
      <a
        href={LINE_URL}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 10,
          background: 'linear-gradient(90deg, #D94F4F 0%, #FF8A5C 100%)',
          color: '#fff',
          padding: '20px 36px',
          borderRadius: 999,
          fontWeight: 900,
          fontSize: 15,
          boxShadow: '0 20px 60px -15px rgba(217,79,79,0.7)',
        }}
      >
        LINEで予約する
        <ArrowRightIcon size={16} color="#fff" />
      </a>
    </section>
  );
}

const styles = `
  summary::-webkit-details-marker { display: none; }
`;
