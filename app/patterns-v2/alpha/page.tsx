'use client';

import { AgoraLogo } from '@/app/_components/agora-logo';
import { ArrowRightIcon, MapPinIcon } from '@/app/_components/icons';

/**
 * Pattern α — tapple+with ハイブリッド
 * - HERO: 現状踏襲 (強いので触らず)
 * - 全セクション「AGORAの○○」接頭辞で統一感
 * - 数字タイル・カードUI主体、スマホフレーム依存なし
 */

const LINE_URL = 'https://line.me/R/ti/p/@agora_matching_official';

export default function PatternAlphaPage() {
  return (
    <>
      <style>{globalStyles}</style>
      <HeroAlpha />
      <StatsAlpha />
      <FeaturesAlpha />
      <HowtoAlpha />
      <SafetyAlpha />
      <FaqAlpha />
      <CtaAlpha />
    </>
  );
}

function HeroAlpha() {
  return (
    <section
      style={{
        minHeight: '92svh',
        background: 'linear-gradient(180deg, #FFE59E 0%, #FFAE9A 55%, #FF9B8E 100%)',
        position: 'relative',
        overflow: 'hidden',
        padding: '18vh 20px 10vh',
      }}
    >
      <div
        aria-hidden
        style={{
          position: 'absolute',
          top: '5%',
          right: '-20%',
          width: 'min(820px, 95vw)',
          height: 'min(820px, 95vw)',
          opacity: 0.08,
        }}
      >
        <AgoraLogo color="#1C140E" />
      </div>

      <div style={{ position: 'relative', maxWidth: 520, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28 }}>
          <span style={{ display: 'inline-flex', width: 48, height: 48 }}>
            <AgoraLogo color="#1C140E" />
          </span>
          <span
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 30,
              fontWeight: 600,
              letterSpacing: '0.2em',
            }}
          >
            AGORA
          </span>
        </div>

        <h1
          className="font-display"
          style={{ fontSize: 40, lineHeight: 1.18, letterSpacing: '-0.015em' }}
        >
          会ってから、
          <br />
          <span className="brush-underline">繋がるアプリ。</span>
        </h1>

        <p
          style={{
            marginTop: 22,
            fontSize: 14.5,
            lineHeight: 2.05,
            color: 'var(--color-ink-soft)',
          }}
        >
          リアルイベントで出会って、話して、
          <br />
          気が合えばアプリで繋がる。
          <br />
          「まず会う」からはじまる、新しいマッチング。
        </p>

        <div style={{ marginTop: 36, display: 'flex', flexDirection: 'column', gap: 12 }}>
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
              boxShadow: '0 18px 40px -14px rgba(6,199,85,0.6)',
            }}
          >
            <span>
              LINEで1分ではじめる
              <span style={{ display: 'block', fontSize: 11, opacity: 0.85, marginTop: 2 }}>
                登録無料・名前だけでOK
              </span>
            </span>
            <ArrowRightIcon size={16} color="#fff" />
          </a>
          <a
            href="#venues"
            style={{
              background: '#fff',
              padding: '14px 22px',
              borderRadius: 999,
              fontWeight: 900,
              fontSize: 14,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              color: 'var(--color-ink)',
            }}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <MapPinIcon size={16} />
              次回の開催を見る
            </span>
            <span
              style={{
                width: 28,
                height: 28,
                borderRadius: 999,
                background: '#D94F4F',
                color: '#fff',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ArrowRightIcon size={12} color="#fff" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

function StatsAlpha() {
  const stats = [
    { num: '2,400+', label: '累計参加者数', hint: '2026年9月開催以降' },
    { num: '83%', label: '当日連絡先が増えた', hint: '当日アンケート結果' },
    { num: '4.6', label: '満足度 / 5.0', hint: '参加後アンケート平均' },
  ];
  return (
    <section style={{ background: '#FBF7EC', padding: '72px 20px' }}>
      <SectionHead eyebrow="AGORAの実績" title="数字で見るAGORA。" />
      <div style={{ maxWidth: 520, margin: '36px auto 0', display: 'grid', gap: 14 }}>
        {stats.map((s) => (
          <div
            key={s.label}
            style={{
              background: '#fff',
              padding: '24px 22px',
              borderRadius: 24,
              display: 'grid',
              gridTemplateColumns: '1fr auto',
              alignItems: 'center',
              gap: 12,
              boxShadow: '0 1px 0 rgba(28,20,14,0.06)',
            }}
          >
            <div>
              <p style={{ fontSize: 13, color: 'var(--color-ink-soft)', fontWeight: 700 }}>
                {s.label}
              </p>
              <p style={{ fontSize: 11, color: 'var(--color-ink-meta)', marginTop: 4 }}>{s.hint}</p>
            </div>
            <p
              className="font-display"
              style={{ fontSize: 40, color: '#D94F4F', lineHeight: 1, letterSpacing: '-0.02em' }}
            >
              {s.num}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function FeaturesAlpha() {
  const features = [
    {
      key: 'A',
      title: '友達作り × リアルイベント',
      body: 'ふらっと寄れる気軽さ。はじめましての人と、ゆるく深く話せる場所です。',
    },
    {
      key: 'B',
      title: '会ってから、繋がる',
      body: 'プロフィールのスワイプではなく、まず会って話す。相性が合った人だけ、アプリで繋がる仕組み。',
    },
    {
      key: 'C',
      title: '20代-30代のための場',
      body: '参加者の年齢層を揃えて開催。「話が合う人がいない」をなくしています。',
    },
  ];
  return (
    <section
      style={{
        padding: '88px 20px',
        background: 'linear-gradient(180deg, #FBF7EC 0%, #FFE59E 100%)',
      }}
    >
      <SectionHead eyebrow="AGORAの特徴" title="3つの、AGORAらしさ。" />
      <div style={{ maxWidth: 520, margin: '32px auto 0', display: 'grid', gap: 16 }}>
        {features.map((f) => (
          <div
            key={f.key}
            style={{
              background: '#fff',
              padding: '28px 24px',
              borderRadius: 24,
              display: 'grid',
              gridTemplateColumns: 'auto 1fr',
              gap: 18,
              alignItems: 'start',
            }}
          >
            <div
              className="font-display"
              style={{
                width: 48,
                height: 48,
                borderRadius: 999,
                background: 'linear-gradient(135deg, #FFE59E 0%, #FFAE9A 100%)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 22,
                color: '#1C140E',
              }}
            >
              {f.key}
            </div>
            <div>
              <h3 className="font-display" style={{ fontSize: 20, marginBottom: 8 }}>
                {f.title}
              </h3>
              <p style={{ fontSize: 13.5, lineHeight: 1.9, color: 'var(--color-ink-soft)' }}>
                {f.body}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function HowtoAlpha() {
  const steps = [
    { no: '01', title: '次回開催をチェック', body: '公式サイトで日程・会場・雰囲気を確認。' },
    { no: '02', title: 'LINEで予約', body: 'LINE友達追加 → 名前と参加プランを送るだけ。' },
    { no: '03', title: '当日、会場に集合', body: '名古屋のAGORA CAFÉへ。ドリンク片手にスタート。' },
    { no: '04', title: '気が合えばアプリで繋がる', body: 'QRで交換してアプリ内で連絡を続ける。' },
  ];
  return (
    <section style={{ background: '#FBF7EC', padding: '88px 20px' }}>
      <SectionHead eyebrow="AGORAのはじめかた" title="4つのステップで、参加完了。" />
      <div style={{ maxWidth: 520, margin: '36px auto 0', display: 'grid', gap: 12 }}>
        {steps.map((s) => (
          <div
            key={s.no}
            style={{
              background: '#fff',
              padding: '20px 22px',
              borderRadius: 20,
              display: 'grid',
              gridTemplateColumns: 'auto 1fr',
              gap: 18,
              alignItems: 'center',
            }}
          >
            <div
              className="font-display"
              style={{
                fontSize: 30,
                color: '#D94F4F',
                lineHeight: 1,
                width: 56,
                textAlign: 'center',
              }}
            >
              {s.no}
            </div>
            <div>
              <h4 style={{ fontSize: 15, fontWeight: 900, marginBottom: 4 }}>{s.title}</h4>
              <p style={{ fontSize: 13, color: 'var(--color-ink-soft)', lineHeight: 1.8 }}>
                {s.body}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function SafetyAlpha() {
  const items = [
    { t: '身分証確認', d: '全参加者の本人確認を実施。年齢・独身確認も。' },
    { t: 'スタッフ常駐', d: '不安なときはすぐに声かけ・サポート。' },
    { t: '違反者ブロック', d: '規約違反は即時退会+再登録不可。' },
    { t: '少人数制', d: '10-20名規模で、全員と話せる距離感。' },
  ];
  return (
    <section
      style={{
        padding: '88px 20px',
        background: 'linear-gradient(180deg, #FBF7EC 0%, #FFCDB2 100%)',
      }}
    >
      <SectionHead eyebrow="AGORAの安心・安全" title="安心して来てもらうために。" />
      <div
        style={{
          maxWidth: 520,
          margin: '32px auto 0',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 12,
        }}
      >
        {items.map((it) => (
          <div
            key={it.t}
            style={{
              background: '#fff',
              padding: '22px 18px',
              borderRadius: 20,
              minHeight: 150,
            }}
          >
            <h4 style={{ fontSize: 14.5, fontWeight: 900, marginBottom: 10 }}>{it.t}</h4>
            <p style={{ fontSize: 12.5, color: 'var(--color-ink-soft)', lineHeight: 1.85 }}>
              {it.d}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function FaqAlpha() {
  const qas = [
    { q: 'お酒は飲めないと参加できませんか？', a: 'ソフトドリンク参加も歓迎です。飲まない方も多くいます。' },
    { q: '1人参加でも大丈夫？', a: '7割以上が1人参加です。スタッフが席を回って紹介します。' },
    { q: '恋愛目的じゃなくてもOK？', a: '友達作り目的の方が過半数です。目的は自由です。' },
  ];
  return (
    <section style={{ background: '#FBF7EC', padding: '88px 20px' }}>
      <SectionHead eyebrow="AGORAのよくある質問" title="参加前の疑問。" />
      <div style={{ maxWidth: 520, margin: '32px auto 0', display: 'grid', gap: 10 }}>
        {qas.map((qa) => (
          <details
            key={qa.q}
            style={{
              background: '#fff',
              padding: '18px 22px',
              borderRadius: 18,
            }}
          >
            <summary
              style={{
                fontSize: 14,
                fontWeight: 900,
                cursor: 'pointer',
                listStyle: 'none',
              }}
            >
              {qa.q}
            </summary>
            <p
              style={{
                fontSize: 13,
                color: 'var(--color-ink-soft)',
                lineHeight: 1.95,
                marginTop: 14,
              }}
            >
              {qa.a}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}

function CtaAlpha() {
  return (
    <section
      style={{
        background: 'linear-gradient(180deg, #FFCDB2 0%, #FF9B8E 100%)',
        padding: '96px 20px 112px',
        textAlign: 'center',
      }}
    >
      <h2
        className="font-display"
        style={{ fontSize: 30, lineHeight: 1.3, letterSpacing: '-0.015em' }}
      >
        まず、会ってみませんか。
      </h2>
      <p style={{ marginTop: 18, fontSize: 13.5, color: 'var(--color-ink-soft)', lineHeight: 1.9 }}>
        次回開催は、2027年1月23日(土)。
        <br />
        AGORA CAFÉ (名古屋) にて。
      </p>
      <a
        href={LINE_URL}
        style={{
          marginTop: 28,
          display: 'inline-flex',
          alignItems: 'center',
          gap: 10,
          background: '#06C755',
          color: '#fff',
          padding: '18px 32px',
          borderRadius: 999,
          fontWeight: 900,
          fontSize: 15,
          boxShadow: '0 18px 40px -14px rgba(6,199,85,0.6)',
        }}
      >
        LINEで1分ではじめる
        <ArrowRightIcon size={16} color="#fff" />
      </a>
    </section>
  );
}

function SectionHead({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div style={{ maxWidth: 520, margin: '0 auto', textAlign: 'center' }}>
      <p
        style={{
          fontSize: 11,
          fontWeight: 900,
          letterSpacing: '0.35em',
          color: 'var(--color-ink-meta)',
          marginBottom: 12,
        }}
      >
        {eyebrow}
      </p>
      <h2
        className="font-display"
        style={{ fontSize: 28, lineHeight: 1.32, letterSpacing: '-0.015em' }}
      >
        {title}
      </h2>
    </div>
  );
}

const globalStyles = `
  summary::-webkit-details-marker { display: none; }
`;
