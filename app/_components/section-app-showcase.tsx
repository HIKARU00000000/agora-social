import { PhoneFrame } from './phone-frame';

type Screen = {
  key: string;
  eyebrow: string;
  title: React.ReactNode;
  body: string;
  bg: string;
  route: string;
  label: string;
};

const SCREENS: Screen[] = [
  {
    key: 'mypage',
    eyebrow: '01 · HOME',
    title: <>すべての活動が、<br />ひと画面に集約。</>,
    body: 'QRコード、交換した人、マッチした人、これまでの実績まで。アプリを開けばすぐに全部見える設計です。',
    bg: 'linear-gradient(180deg, #FFE59E 0%, #FFCDB2 100%)',
    route: '/mypage?preview=1',
    label: 'ホーム画面 (マイページ)',
  },
  {
    key: 'profile',
    eyebrow: '02 · PROFILE',
    title: <>お互いの人柄を、<br />深く知れるプロフィール。</>,
    body: 'MBTI、趣味、仕事、出身地、価値観。会って話したあとに見返して「この人ともっと話したい」を判断できます。',
    bg: 'linear-gradient(180deg, #FFCDB2 0%, #FFD3DE 100%)',
    route: '/profile/preview-other?preview=1',
    label: '相手のプロフィール詳細',
  },
  {
    key: 'qr',
    eyebrow: '03 · EXCHANGE',
    title: <>QRをかざすだけで、<br />その場で交換完了。</>,
    body: '複雑なID交換もアカウント検索も不要。目の前の人のQRを読み取れば、プロフィールと「いいね」のやり取りが即スタート。',
    bg: 'linear-gradient(180deg, #FFD3DE 0%, #FFE59E 100%)',
    route: '/qr?preview=1',
    label: 'QR 表示画面',
  },
  {
    key: 'match',
    eyebrow: '04 · MATCH',
    title: <>両想いの瞬間だけ、<br />連絡先が開示される。</>,
    body: 'お互いにいいねを送ったときだけマッチ成立。LINE や Instagram の ID はそこで初めてお互いに公開されます。',
    bg: 'linear-gradient(180deg, #FFE59E 0%, #FFAE9A 100%)',
    route: '/mypage?preview=1&celebrate=1',
    label: 'マッチ成立モーダル',
  },
];

/**
 * 実アプリ画面のショーケース。
 * スマホモックの中に iframe で実アプリ本体を表示することで、
 * サイト訪問者に「アプリの中はこうなっている」を体験として伝える。
 */
export function SectionAppShowcase() {
  return (
    <section id="app" className="relative">
      {/* 導入見出し */}
      <div
        className="relative overflow-hidden"
        style={{
          background: 'linear-gradient(180deg, #FBF7EC 0%, #FFE59E 100%)',
          padding: '96px 0 72px',
        }}
      >
        <div className="max-w-5xl mx-auto px-6 lg:px-10 text-center reveal">
          <p className="text-[10px] font-black tracking-[0.45em] text-[color:var(--color-ink-meta)] mb-3">
            ─ 実際のアプリ画面 ─
          </p>
          <h2 className="font-display text-[32px] lg:text-[48px] leading-[1.18] tracking-[-0.01em]">
            触る前に、<br />
            <span className="brush-underline">中身を見せます。</span>
          </h2>
          <p className="mt-5 text-[13px] lg:text-[14px] leading-[2] text-[color:var(--color-ink-soft)] max-w-[32rem] mx-auto">
            スマホを傾けてください。実際のアプリがそのまま動いています。
          </p>
        </div>
      </div>

      {/* スクリーン4枚 */}
      {SCREENS.map((s, i) => (
        <ScreenRow key={s.key} screen={s} index={i} />
      ))}
    </section>
  );
}

function ScreenRow({ screen, index }: { screen: Screen; index: number }) {
  const reverse = index % 2 === 1;
  return (
    <div
      className="relative overflow-hidden"
      style={{ background: screen.bg, padding: '80px 0 96px' }}
    >
      <div
        className="relative max-w-5xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center"
      >
        {/* スマホフレーム */}
        <div className={`reveal flex items-center justify-center ${reverse ? 'lg:order-2' : ''}`}>
          <PhoneFrame route={screen.route} label={screen.label} />
        </div>

        {/* テキスト */}
        <div className={`reveal ${reverse ? 'lg:order-1' : ''}`}>
          <p className="text-[10px] lg:text-[11px] font-black tracking-[0.4em] text-[color:var(--color-ink-meta)] mb-4">
            {screen.eyebrow}
          </p>
          <h3 className="font-display text-[26px] sm:text-[32px] lg:text-[40px] leading-[1.28] tracking-[-0.01em] mb-5 lg:mb-6">
            {screen.title}
          </h3>
          <p className="text-[13.5px] lg:text-[15px] leading-[2] text-[color:var(--color-ink-soft)] max-w-[30rem]">
            {screen.body}
          </p>
        </div>
      </div>
    </div>
  );
}
