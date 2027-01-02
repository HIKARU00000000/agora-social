'use client';

import { useEffect, useRef, useState } from 'react';
import { HeartIcon, PeopleIcon, SoloPersonIcon } from './stat-icons';

/**
 * 「こんな人が集まっていました。」参加者像セクション。
 *
 * 2026-11-14/15 AGORA の実データ (Supabase 集計テーブル) に基づく。
 *
 * 構成:
 *  [SLIDE 1] 概要ページ
 *    - 開催の雰囲気画像(左上の大タイル)
 *    - 年齢層 / 性別比 / 参加動機 (3 ミニタイル)
 *  [SLIDE 2] 詳細ページ
 *    - MBTI / 出身地 (上段 2 タイル)
 *    - 人気の趣味 (下段ワイドタイル)
 *
 * グラフの配色は各項目の意味に合わせる:
 *  - 男性=青, 女性=ピンク
 *  - 20代=ピーチ, 30代=ゴールド
 *  - 友達作り=オレンジ, 恋愛=ピンク, 人脈=ゴールド
 *  - 愛知=グリーン(地元), 岐阜=ブルー(山), 静岡=ピーチ
 *  - 旅行=ブルー(空), サウナ=レッド(熱), カフェ=ブラウン
 *  - MBTI: ENFP/ENFJ/ESFJ に暖色系
 */

type Segment = { name: string; pct: number; color: string };

const INK = '#1C140E';

// テーマカラー (AGORA 寄りのパレット)
const C_MALE = '#4A6D9E';      // 男性: 青
const C_FEMALE = '#E876A5';    // 女性: ピンク
const C_20 = '#F28F46';        // 20代: 明るいピーチ
const C_30 = '#8B6E2F';        // 30代: ゴールド
const C_FRIEND = '#F28F46';    // 友達: オレンジ
const C_LOVE = '#E876A5';      // 恋愛: ピンク
const C_NETWORK = '#8B6E2F';   // 人脈: ゴールド
const C_LOCAL = '#2E7D56';     // 愛知: グリーン (地元)
const C_GIFU = '#4A6D9E';      // 岐阜: ブルー (山)
const C_SHIZU = '#F28F46';     // 静岡: ピーチ
const C_TRAVEL = '#4A6D9E';    // 旅行: ブルー (空)
const C_SAUNA = '#D94F4F';     // サウナ: 赤 (熱)
const C_CAFE = '#6B4A2B';      // カフェ: ブラウン
const C_ENFP = '#F28F46';      // ENFP: 元気なオレンジ
const C_ENFJ = '#D94F4F';      // ENFJ: コーラル
const C_ESFJ = '#E876A5';      // ESFJ: ピンク
const C_OTHER = 'rgba(28,20,14,0.15)';

const AGE: Segment[] = [
  { name: '20代', pct: 60, color: C_20 },
  { name: '30代', pct: 40, color: C_30 },
];
const GENDER: Segment[] = [
  { name: '男性', pct: 45, color: C_MALE },
  { name: '女性', pct: 55, color: C_FEMALE },
];
const MOTIVE: Segment[] = [
  { name: '友達作り', pct: 50, color: C_FRIEND },
  { name: '恋愛・出会い', pct: 30, color: C_LOVE },
  { name: '人脈づくり', pct: 20, color: C_NETWORK },
];
const MBTI: Segment[] = [
  { name: 'ENFP', pct: 14, color: C_ENFP },
  { name: 'ENFJ', pct: 11, color: C_ENFJ },
  { name: 'ESFJ', pct: 10, color: C_ESFJ },
  { name: 'その他', pct: 65, color: C_OTHER },
];
const HOMETOWN: Segment[] = [
  { name: '愛知県', pct: 72, color: C_LOCAL },
  { name: '岐阜県', pct: 15, color: C_GIFU },
  { name: '静岡県', pct: 5, color: C_SHIZU },
  { name: 'その他', pct: 8, color: C_OTHER },
];
const HOBBY: Segment[] = [
  { name: '旅行', pct: 51, color: C_TRAVEL },
  { name: 'サウナ', pct: 27, color: C_SAUNA },
  { name: 'カフェ巡り', pct: 22, color: C_CAFE },
];

export function SectionParticipants() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const onScroll = () => {
      const cards = Array.from(el.children) as HTMLElement[];
      const center = el.scrollLeft + el.clientWidth / 2;
      let best = 0;
      let minDist = Infinity;
      cards.forEach((c, i) => {
        const cardCenter = c.offsetLeft + c.clientWidth / 2;
        const dist = Math.abs(cardCenter - center);
        if (dist < minDist) {
          minDist = dist;
          best = i;
        }
      });
      setActive(best);
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => el.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      id="participants"
      className="relative overflow-hidden"
      style={{
        background: 'transparent',
        padding: '48px 0 96px',
      }}
    >
      <div className="relative max-w-6xl mx-auto px-5 lg:px-10">
        {/* 見出し */}
        <div className="reveal text-center max-w-[42rem] mx-auto mb-10 lg:mb-14">
          <h2 className="font-display text-[28px] sm:text-[38px] lg:text-[50px] leading-[1.2] tracking-[-0.015em]">
            こんな人が、
            <br className="sm:hidden" />
            <span className="brush-underline">集まっていました。</span>
          </h2>
          <p
            className="mt-4 text-[11px] font-black tracking-[0.3em] text-[color:var(--color-ink-meta)]"
            aria-hidden
          >
            ← 横にスワイプ →
          </p>
        </div>
      </div>

      {/* カルーセル (2 ページ) */}
      <div
        ref={trackRef}
        style={{
          display: 'flex',
          gap: 16,
          overflowX: 'auto',
          scrollSnapType: 'x mandatory',
          WebkitOverflowScrolling: 'touch',
          padding: '12px 20px 32px',
          scrollPaddingLeft: 20,
          scrollbarWidth: 'none',
        }}
        className="no-scrollbar reveal"
      >
        <SlidePage page={1} total={2} kind="overview" />
        <SlidePage page={2} total={2} kind="detail" />
      </div>

      {/* ドットインジケータ (2 つ) */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: 8,
          marginTop: 4,
        }}
      >
        {[0, 1].map((i) => (
          <span
            key={i}
            aria-hidden
            style={{
              width: active === i ? 24 : 8,
              height: 8,
              borderRadius: 999,
              background: active === i ? INK : 'rgba(28,20,14,0.2)',
              transition: 'all 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          />
        ))}
      </div>

      <p className="text-center mt-8 text-[10.5px] text-[color:var(--color-ink-meta)] font-medium">
        ※ 2026年11月14日・15日 AGORA 参加者データより
      </p>

      <style>{`.no-scrollbar::-webkit-scrollbar { display: none; }`}</style>
    </section>
  );
}

// ═══════════ スライドページ (大枠カード) ═══════════
function SlidePage({
  page,
  total,
  kind,
}: {
  page: number;
  total: number;
  kind: 'overview' | 'detail';
}) {
  return (
    <article
      style={{
        scrollSnapAlign: 'start',
        flex: '0 0 92%',
        maxWidth: 520,
        borderRadius: 30,
        position: 'relative',
        background: 'linear-gradient(170deg, #FFFFFF 0%, #FFF8E8 100%)',
        boxShadow:
          '0 30px 70px -22px rgba(28,20,14,0.38), 0 10px 20px -12px rgba(28,20,14,0.15), 0 0 0 1px rgba(28,20,14,0.04)',
        padding: 14,
      }}
    >
      <span
        style={{
          position: 'absolute',
          top: 18,
          right: 20,
          fontSize: 10.5,
          fontWeight: 900,
          letterSpacing: '0.2em',
          color: 'var(--color-ink-meta)',
          zIndex: 3,
        }}
      >
        {String(page).padStart(2, '0')}
        <span style={{ opacity: 0.4 }}> / {String(total).padStart(2, '0')}</span>
      </span>

      {kind === 'overview' ? <OverviewGrid /> : <DetailGrid />}
    </article>
  );
}

// ═══════════ スライド1: 概要 ═══════════
function OverviewGrid() {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 10,
        paddingTop: 22,
      }}
    >
      {/* 左上: 画像 (2x1 分の大きさ — 上の1つ分のみ) */}
      <ImageTile />
      <MiniTile
        Icon={SoloPersonIcon}
        iconBg={INK}
        label="年齢層"
        segments={AGE}
        featured={AGE[0]}
      />
      <MiniTile
        Icon={PeopleIcon}
        iconBg={C_FEMALE}
        label="性別比"
        segments={GENDER}
        featured={GENDER[1]}
      />
      <MiniTile
        Icon={HeartIcon}
        iconBg={C_FRIEND}
        label="参加動機"
        segments={MOTIVE}
        featured={MOTIVE[0]}
      />
    </div>
  );
}

// ═══════════ スライド2: 詳細 ═══════════
function DetailGrid() {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 10,
        paddingTop: 22,
      }}
    >
      <MiniTile
        Icon={SoloPersonIcon}
        iconBg="#2E7D56"
        label="MBTI"
        lead="F型が多数"
        segments={MBTI}
        featured={MBTI[0]}
      />
      <MiniTile
        Icon={PeopleIcon}
        iconBg={C_LOCAL}
        label="出身地"
        lead="東海中心"
        segments={HOMETOWN}
        featured={HOMETOWN[0]}
      />
      <WideTile
        Icon={HeartIcon}
        iconBg={C_SAUNA}
        label="人気の趣味"
        lead="会話のきっかけがたくさん"
        segments={HOBBY}
        featured={HOBBY[0]}
      />
    </div>
  );
}

// ═══════════ 画像タイル ═══════════
function ImageTile() {
  return (
    <div
      style={{
        position: 'relative',
        borderRadius: 20,
        overflow: 'hidden',
        aspectRatio: '1 / 1',
        background:
          'linear-gradient(145deg, #FFE59E 0%, #FFCDB2 45%, #FFAE9A 75%, #FF9B8E 100%)',
        boxShadow: '0 12px 28px -18px rgba(28,20,14,0.3), 0 0 0 1px rgba(28,20,14,0.04)',
      }}
    >
      <svg
        aria-hidden
        viewBox="0 0 100 100"
        style={{
          position: 'absolute',
          right: -30,
          bottom: -20,
          width: 160,
          height: 160,
          opacity: 0.12,
        }}
      >
        <path
          d="M 20 85 L 20 50 Q 20 15 50 15 Q 80 15 80 50 L 80 85 L 68 85 L 68 50 Q 68 28 50 28 Q 32 28 32 50 L 32 85 Z"
          fill={INK}
        />
      </svg>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
          padding: 14,
        }}
      >
        <p
          style={{
            fontSize: 9.5,
            fontWeight: 900,
            letterSpacing: '0.3em',
            color: 'rgba(28,20,14,0.5)',
            marginBottom: 6,
          }}
        >
          開催の雰囲気
        </p>
        <p
          style={{
            fontSize: 9,
            fontWeight: 700,
            color: 'rgba(28,20,14,0.42)',
            lineHeight: 1.6,
          }}
        >
          (開催時の
          <br />
          写真を差し込み)
        </p>
      </div>
    </div>
  );
}

// ═══════════ ミニタイル (正方形) ═══════════
function MiniTile({
  Icon,
  iconBg,
  label,
  lead,
  segments,
  featured,
}: {
  Icon: React.ComponentType<{ size?: number }>;
  iconBg: string;
  label: string;
  lead?: string;
  segments: Segment[];
  featured: Segment;
}) {
  return (
    <div
      style={{
        position: 'relative',
        borderRadius: 20,
        background: '#FBF7EC',
        boxShadow: '0 12px 28px -18px rgba(28,20,14,0.3), 0 0 0 1px rgba(28,20,14,0.04)',
        padding: 14,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* ヘッダ */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 24,
            height: 24,
            borderRadius: 999,
            background: iconBg,
            color: '#fff',
            flexShrink: 0,
            boxShadow: `0 6px 14px -8px ${iconBg}80`,
          }}
        >
          <Icon size={12} />
        </span>
        <p style={{ fontSize: 11.5, fontWeight: 900, color: INK, lineHeight: 1 }}>{label}</p>
      </div>
      {lead && (
        <p style={{ fontSize: 9.5, color: 'var(--color-ink-soft)', lineHeight: 1.3, marginBottom: 4 }}>
          {lead}
        </p>
      )}

      {/* ドーナツ */}
      <div
        style={{
          position: 'relative',
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: 0,
        }}
      >
        <div style={{ position: 'relative', width: '100%', maxWidth: 110, aspectRatio: '1/1' }}>
          <Donut segments={segments} size={110} stroke={14} />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
            }}
          >
            <p
              style={{
                fontSize: 8.5,
                fontWeight: 900,
                letterSpacing: '0.12em',
                color: 'var(--color-ink-meta)',
                marginBottom: 1,
              }}
            >
              {featured.name}
            </p>
            <p
              className="font-display"
              style={{
                fontSize: 26,
                color: featured.color,
                lineHeight: 1,
                letterSpacing: '-0.03em',
              }}
            >
              {featured.pct}
              <span style={{ fontSize: 12, color: 'var(--color-ink-soft)', marginLeft: 1 }}>%</span>
            </p>
          </div>
        </div>
      </div>

      {/* 凡例 (コンパクト) */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 3, marginTop: 6 }}>
        {segments.map((s) => (
          <div
            key={s.name}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 6,
              fontSize: 10,
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontWeight: 700, color: INK, minWidth: 0 }}>
              <span
                style={{ width: 7, height: 7, borderRadius: 999, background: s.color, flexShrink: 0 }}
              />
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {s.name}
              </span>
            </span>
            <span
              className="font-display"
              style={{
                fontSize: 12,
                color: s.color.startsWith('rgba') ? INK : s.color,
                lineHeight: 1,
                letterSpacing: '-0.02em',
                flexShrink: 0,
              }}
            >
              {s.pct}
              <span style={{ fontSize: 8.5, color: 'var(--color-ink-soft)', marginLeft: 1 }}>%</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ═══════════ ワイドタイル (2 カラム分) ═══════════
function WideTile({
  Icon,
  iconBg,
  label,
  lead,
  segments,
  featured,
}: {
  Icon: React.ComponentType<{ size?: number }>;
  iconBg: string;
  label: string;
  lead?: string;
  segments: Segment[];
  featured: Segment;
}) {
  return (
    <div
      style={{
        position: 'relative',
        gridColumn: 'span 2',
        borderRadius: 20,
        background: '#FBF7EC',
        boxShadow: '0 12px 28px -18px rgba(28,20,14,0.3), 0 0 0 1px rgba(28,20,14,0.04)',
        padding: 16,
      }}
    >
      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 14, alignItems: 'center' }}>
        {/* 左: ヘッダ + リスト */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 28,
                height: 28,
                borderRadius: 999,
                background: iconBg,
                color: '#fff',
                boxShadow: `0 8px 16px -8px ${iconBg}80`,
              }}
            >
              <Icon size={14} />
            </span>
            <p style={{ fontSize: 13, fontWeight: 900, color: INK }}>{label}</p>
          </div>
          {lead && (
            <p style={{ fontSize: 10.5, color: 'var(--color-ink-soft)', lineHeight: 1.6, marginBottom: 10 }}>
              {lead}
            </p>
          )}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {segments.map((s) => (
              <div key={s.name}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'baseline',
                    justifyContent: 'space-between',
                    marginBottom: 2,
                  }}
                >
                  <span style={{ fontSize: 11.5, fontWeight: 900, color: INK }}>{s.name}</span>
                  <span
                    className="font-display"
                    style={{
                      fontSize: 15,
                      color: s.color,
                      lineHeight: 1,
                      letterSpacing: '-0.02em',
                    }}
                  >
                    {s.pct}
                    <span style={{ fontSize: 9, color: 'var(--color-ink-soft)', marginLeft: 1 }}>%</span>
                  </span>
                </div>
                <div
                  style={{
                    height: 5,
                    borderRadius: 999,
                    background: 'rgba(28,20,14,0.07)',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      width: `${s.pct}%`,
                      height: '100%',
                      background: s.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* 右: フィーチャード大数字 */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            minWidth: 86,
          }}
        >
          <p
            style={{
              fontSize: 9.5,
              fontWeight: 900,
              letterSpacing: '0.18em',
              color: 'var(--color-ink-meta)',
              marginBottom: 2,
            }}
          >
            {featured.name}
          </p>
          <p
            className="font-display"
            style={{
              fontSize: 40,
              color: featured.color,
              lineHeight: 1,
              letterSpacing: '-0.03em',
            }}
          >
            {featured.pct}
            <span style={{ fontSize: 18, color: 'var(--color-ink-soft)', marginLeft: 1 }}>%</span>
          </p>
        </div>
      </div>
    </div>
  );
}

// ═══════════ ドーナツチャート ═══════════
function Donut({
  segments,
  size,
  stroke,
}: {
  segments: Segment[];
  size: number;
  stroke: number;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  let offset = 0;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="rgba(28,20,14,0.06)"
        strokeWidth={stroke}
      />
      {segments.map((s, i) => {
        const len = (s.pct / 100) * c;
        const el = (
          <circle
            key={i}
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke={s.color}
            strokeWidth={stroke}
            strokeDasharray={`${len} ${c - len}`}
            strokeDashoffset={-offset}
            strokeLinecap="butt"
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
          />
        );
        offset += len;
        return el;
      })}
    </svg>
  );
}
