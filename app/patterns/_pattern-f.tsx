import { PhoneFrame } from '@/app/_components/phone-frame';
import { BlobBg } from '@/app/_components/blob-bg';

/**
 * パターンF: モンパdeコンパ スタイル
 * - 極大テキストで機能名/特徴を列挙
 * - 「CONTENTS 01, 02, ...」の章立てナビ
 * - 小さなスマホを横に添える (添え物扱い)
 * - ヒーロー級の「出会い放題」的な大見出し
 */
const CONTENTS = [
  { no: '01', big: '話し放題', small: '気が済むまで、会場で何人とでも話せる。' },
  { no: '02', big: '飲み放題', small: 'カフェ貸切。乾杯で温度を上げてから、本音を話せる。' },
  { no: '03', big: '繋がり放題', small: '気になった人は全員とQRを交換。両想いなら連絡先が開く。' },
];

export function PatternF() {
  return (
    <section
      className="relative overflow-hidden"
      style={{ background: '#FBF7EC', padding: '96px 0 112px' }}
    >
      <BlobBg variant="cream" />

      <div className="relative max-w-6xl mx-auto px-5 lg:px-10">
        {/* 章番号ナビ */}
        <div className="reveal flex items-center justify-center gap-6 lg:gap-10 mb-14 lg:mb-20">
          {CONTENTS.map((c) => (
            <a
              key={c.no}
              href={`#f-${c.no}`}
              className="group inline-flex flex-col items-center"
            >
              <span
                className="font-serif italic text-[22px] lg:text-[28px]"
                style={{ color: '#D94F4F', letterSpacing: '0.02em' }}
              >
                {c.no}
              </span>
              <span className="text-[9px] lg:text-[10px] font-black tracking-[0.25em] text-[color:var(--color-ink-meta)] mt-1">
                CONTENTS
              </span>
            </a>
          ))}
        </div>

        <div className="space-y-24 lg:space-y-32">
          {CONTENTS.map((c, i) => (
            <div
              key={c.no}
              id={`f-${c.no}`}
              className={`reveal grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-10 lg:gap-16 items-center`}
            >
              {/* 左: 極大テキスト */}
              <div>
                {/* 章番号 */}
                <div className="flex items-center gap-4 mb-4 lg:mb-6">
                  <span className="font-serif italic text-[38px] lg:text-[46px]" style={{ color: '#D94F4F' }}>
                    {c.no}
                  </span>
                  <span className="w-12 h-px bg-[color:var(--color-ink-meta)]" />
                  <span className="text-[10px] font-black tracking-[0.3em] text-[color:var(--color-ink-meta)]">
                    CONTENTS
                  </span>
                </div>

                {/* 極大テキスト */}
                <h3 className="font-display text-[64px] sm:text-[88px] lg:text-[124px] leading-[0.95] tracking-[-0.035em] mb-6 lg:mb-8">
                  <span className="brush-underline">{c.big}</span>
                </h3>

                <p className="text-[14.5px] lg:text-[17px] leading-[2] text-[color:var(--color-ink)] font-medium max-w-[32rem]">
                  {c.small}
                </p>
              </div>

              {/* 右: 小さなスマホ (添え物) */}
              <div className={`flex items-center justify-center ${i % 2 === 1 ? 'lg:order-first' : ''}`}>
                <PhoneFrame
                  route={
                    c.no === '01'
                      ? '/mypage?preview=1'
                      : c.no === '02'
                      ? '/venues?preview=1'
                      : '/mypage?preview=1&celebrate=1'
                  }
                  label={c.big}
                  maxWidth={200}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
