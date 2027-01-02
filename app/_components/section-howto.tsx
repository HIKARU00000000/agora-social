'use client';

import { useEffect, useRef, useState } from 'react';
import { Lottie } from './lottie-player';
import { PhoneFrame } from './phone-frame';

/**
 * 使い方・楽しみ方セクション — アプリの本体をそのまま画面に見せる。
 * iframeで実アプリの7画面を順に紹介。
 * - 会場 / QR読み取り / プロフィール / マッチ成立モーダル / ホーム / 会った人 / 予約祝福
 * スクロールで一つずつ現れる体験 (オンボードを参考に)。
 */
type Slide = {
  key: string;
  no: string;
  title: React.ReactNode;
  body: string;
  bg: string;
  route: string;
  label: string;
  /** モーダル系は iframe を少し大きめに見せる */
  maxWidth?: number;
};

const SLIDES: Slide[] = [
  {
    key: 'venues',
    no: '01',
    title: <>気になる会場を、<br />アプリから予約。</>,
    body: '開催日程・参加費・現在の男女比をアプリで確認。気になる会場をタップして、そのまま予約まで進めます。',
    bg: 'linear-gradient(180deg, #FFF3E0 0%, #FFE59E 100%)',
    route: '/venues?preview=1',
    label: '会場一覧',
  },
  {
    key: 'scan',
    no: '02',
    title: <>話した相手のQRを、<br />その場で読み取り。</>,
    body: '会場で会話した人のQRをスキャン。その瞬間に相手のプロフィールが表示され、連絡先交換の第一歩がはじまります。',
    bg: 'linear-gradient(180deg, #FFE59E 0%, #FFCDB2 100%)',
    route: '/scan?preview=1',
    label: 'QRスキャナ',
  },
  {
    key: 'profile',
    no: '03',
    title: <>お互いの人柄を、<br />深く知れる。</>,
    body: 'MBTI・趣味・仕事・価値観。会って話したあとに読み返して、「もっと知りたい人」を自分のペースで選べます。',
    bg: 'linear-gradient(180deg, #FFCDB2 0%, #FFD3DE 100%)',
    route: '/profile/preview?preview=1',
    label: '相手のプロフィール詳細',
  },
  {
    key: 'match',
    no: '04',
    title: <>お互いに気になれば、<br />アプリがお祝い。</>,
    body: 'お互いに「いいね」を送ったら連絡先が開示。LINE / Instagram がその瞬間に見えて、帰り道からすぐに繋がれます。',
    bg: 'linear-gradient(180deg, #FFD3DE 0%, #FFCDB2 100%)',
    route: '/mypage?preview=1&celebrate=1',
    label: 'マッチ成立モーダル',
  },
  {
    key: 'mypage',
    no: '05',
    title: <>すべての活動が、<br />ひと画面に。</>,
    body: 'QR・交換した人・マッチした人・これまでの実績まで。アプリを開けばすぐに全部見えて、迷うポイントがありません。',
    bg: 'linear-gradient(180deg, #FFE8D4 0%, #FFCDB2 100%)',
    route: '/mypage?preview=1',
    label: 'マイページ',
  },
  {
    key: 'connections',
    no: '06',
    title: <>会った人は、<br />一覧で振り返れる。</>,
    body: 'スキャンで交換した相手がリストに残り、いつでも振り返りが可能。マッチした人はタブで切り替えて確認できます。',
    bg: 'linear-gradient(180deg, #FFCDB2 0%, #FFE59E 100%)',
    route: '/connections?preview=1',
    label: '会った人一覧',
  },
  {
    key: 'celebrate-reservation',
    no: '07',
    title: <>予約完了の瞬間も、<br />特別に演出。</>,
    body: '予約が決まったら、アプリ内で演出付きのお祝い画面。開催日までの気分を少し高めてくれます。',
    bg: 'linear-gradient(180deg, #FFE59E 0%, #FFAE9A 100%)',
    route: '/qr?preview=1&as=celebrate-rep',
    label: '予約完了モーダル',
  },
];

export function SectionHowto() {
  return (
    <section id="howto" className="relative">
      {/* 導入見出し — 背景は第1スライドのトップ色 (#FFF3E0) に向かってクリームからフェード。
          これで intro と第1スライドの背景が途切れずに繋がる。 */}
      <div
        className="relative overflow-hidden"
        style={{
          background: 'linear-gradient(180deg, #FBF7EC 0%, #FFF3E0 100%)',
          padding: '96px 0 72px',
        }}
      >
        <div className="relative max-w-5xl mx-auto px-5 lg:px-10 text-center reveal">
          <p className="text-[10.5px] font-black tracking-[0.45em] text-[color:var(--color-ink-meta)] mb-4">
            アプリでできること
          </p>
          <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[48px] leading-[1.22] tracking-[-0.01em]">
            触る前に、<br />
            <span className="brush-underline">中身をお見せします。</span>
          </h2>
          <p className="mt-5 text-[13px] lg:text-[14px] leading-[2] text-[color:var(--color-ink-soft)] max-w-[30rem] mx-auto">
            7つの画面で、予約から繋がる瞬間までを順にご紹介します。
            すべてのスマホ画面は、実際のアプリがそのまま動いています。
          </p>
        </div>
      </div>

      {SLIDES.map((s, i) => (
        <SlideBlock key={s.key} slide={s} index={i} />
      ))}
    </section>
  );
}

function SlideBlock({ slide, index }: { slide: Slide; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const reverse = index % 2 === 1;

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(true);
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="relative overflow-hidden"
      style={{ background: slide.bg, padding: '80px 0 96px' }}
    >
      {/* 装飾 */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(500px 240px at 0% 0%, rgba(255,255,255,0.4), transparent 60%), radial-gradient(400px 200px at 100% 100%, rgba(217,79,79,0.08), transparent 60%)',
        }}
      />

      <div
        className="relative max-w-5xl mx-auto px-5 lg:px-10 grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-16 items-center"
      >
        {/* スマホフレーム */}
        <div
          className={`flex items-center justify-center ${reverse ? 'lg:order-2' : ''}`}
          style={{ animation: active ? 'rise-slow 1s 0.15s both' : 'none' }}
        >
          <PhoneFrame
            route={slide.route}
            label={slide.label}
            maxWidth={slide.maxWidth || 280}
          />
        </div>

        {/* テキスト */}
        <div className={`${reverse ? 'lg:order-1' : ''}`}>
          <p
            className="font-serif italic text-[60px] lg:text-[80px] leading-none mb-5"
            style={{
              color: '#D94F4F',
              animation: active ? 'rise 0.7s 0.1s both' : 'none',
            }}
          >
            {slide.no}
          </p>
          <h3
            className="font-display text-[28px] sm:text-[34px] lg:text-[44px] leading-[1.25] tracking-[-0.01em] mb-6"
            style={{ animation: active ? 'rise 0.7s 0.25s both' : 'none' }}
          >
            {slide.title}
          </h3>
          <p
            className="text-[13.5px] lg:text-[15px] leading-[2.1] text-[color:var(--color-ink-soft)] max-w-[32rem]"
            style={{ animation: active ? 'rise 0.7s 0.4s both' : 'none' }}
          >
            {slide.body}
          </p>
        </div>
      </div>
    </div>
  );
}
