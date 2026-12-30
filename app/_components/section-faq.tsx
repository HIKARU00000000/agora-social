'use client';

import { useState } from 'react';

const QAS: Array<{ q: string; a: React.ReactNode }> = [
  {
    q: '1人で参加しても大丈夫ですか?',
    a: (
      <>
        むしろ1人参加の方が多いです。席は運営側で男女比と相性を見て調整し、
        最初の話題も用意しているので、初対面でも自然に話せます。
      </>
    ),
  },
  {
    q: '恋愛目的じゃなくても参加していいですか?',
    a: (
      <>
        もちろん大歓迎です。友達づくり、趣味仲間探し、転職の相談相手、
        同世代の空気感を知りたいだけ、どれも立派な理由です。
      </>
    ),
  },
  {
    q: 'アプリの登録は必須ですか?',
    a: (
      <>
        当日の連絡先交換に AGORA アプリを使います。会場で3分ほどで登録できます。
        予約だけ先に済ませて、アプリは当日で OK です。
      </>
    ),
  },
  {
    q: '料金はいくらですか?',
    a: (
      <>
        アプリの登録は無料です。イベント参加費は会ごとに設定されており、
        アプリ内の「会場」ページでご確認いただけます。
      </>
    ),
  },
  {
    q: '全国どこで開催していますか?',
    a: (
      <>
        現在は限られたエリアで小さく開催していますが、全国展開を予定しています。
        近隣の開催予定はアプリから、新エリアの開催予告は公式SNSでお知らせします。
      </>
    ),
  },
  {
    q: '個人情報の取り扱いは?',
    a: (
      <>
        連絡先 (LINE / Instagram) はお互いにいいねを送ってマッチ成立したときだけ
        相手に開示されます。それまでは運営以外は誰も見られません。
      </>
    ),
  },
];

export function SectionFaq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section
      id="faq"
      className="relative overflow-hidden"
      style={{ background: '#FBF7EC', padding: '96px 0 112px' }}
    >
      <div className="max-w-3xl mx-auto px-5 lg:px-10">
        <div className="reveal text-center mb-12 lg:mb-14">
          <p className="text-[10.5px] font-black tracking-[0.45em] text-[color:var(--color-ink-meta)] mb-4">
            よくある質問
          </p>
          <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[46px] leading-[1.22] tracking-[-0.01em]">
            気になることは、<br className="sm:hidden" />
            <span className="brush-underline">だいたい答えます。</span>
          </h2>
        </div>

        <ul className="reveal-stagger space-y-3">
          {QAS.map((qa, i) => {
            const isOpen = open === i;
            return (
              <li
                key={i}
                className="rounded-2xl bg-white overflow-hidden"
                style={{ boxShadow: '0 6px 20px -14px rgba(28,20,14,0.2), 0 0 0 1px rgba(28,20,14,0.04)' }}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-bold text-[13px] lg:text-[14px] leading-[1.6]">{qa.q}</span>
                  <span
                    aria-hidden
                    className="flex-shrink-0 inline-flex items-center justify-center w-7 h-7 rounded-full transition-transform"
                    style={{
                      background: isOpen ? '#D94F4F' : 'rgba(28,20,14,0.06)',
                      color: isOpen ? '#fff' : '#1C140E',
                      transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                    }}
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </button>
                <div
                  style={{
                    maxHeight: isOpen ? 400 : 0,
                    transition: 'max-height 0.35s ease',
                    overflow: 'hidden',
                  }}
                >
                  <p className="px-6 pb-5 text-[12.5px] leading-[2] text-[color:var(--color-ink-soft)]">
                    {qa.a}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
