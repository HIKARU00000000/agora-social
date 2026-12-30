import { ShieldIcon, EyeIcon, LockIcon, FlagIcon, PeopleIcon, ChatOffIcon } from './icons';
import { BlobBg } from './blob-bg';

/** 安心・安全 — 6項目。アイコンは丸いカラフルバッジ (アプリの3カードに合わせる)。 */
const ITEMS = [
  { Icon: PeopleIcon,  title: '運営スタッフが常駐',       body: '全イベントに運営が常に在中。トラブルの芽が見えた時点で迅速に対応します。',       bg: '#2E7D56' },
  { Icon: ShieldIcon,  title: '本人確認を強化中',         body: '参加時の年齢・本人確認フローを順次強化中。サクラ・業者のいない場づくりを徹底。', bg: '#8B6E2F' },
  { Icon: EyeIcon,     title: '男女比を事前に調整',       body: '席配置と参加人数をスタッフが事前に調整。偏った場にならないよう配慮しています。', bg: '#4A6D9E' },
  { Icon: FlagIcon,    title: '通報・ブロック機能',       body: '気になる相手は即時にブロック・通報可能。再発防止までを運営が追跡します。',       bg: '#D94F4F' },
  { Icon: LockIcon,    title: '連絡先は両想いだけ開示',   body: 'LINE / Instagram の ID は、お互いに「いいね」を送ったときだけ公開。',           bg: '#1C140E' },
  { Icon: ChatOffIcon, title: 'アプリ内チャットなし',     body: 'だらだらとテキストをやり取りする設計はしません。会った体験と、短い意思表示だけ。', bg: '#9C2E5B' },
];

export function SectionSafety() {
  return (
    <section
      id="safety"
      className="relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #FBF7EC 0%, #FFE59E 100%)',
        padding: '96px 0 112px',
      }}
    >
      <BlobBg variant="cream" />

      <div className="relative max-w-6xl mx-auto px-5 lg:px-10">
        <div className="reveal text-center max-w-[40rem] mx-auto mb-14 lg:mb-16">
          <p className="text-[10.5px] font-black tracking-[0.45em] text-[color:var(--color-ink-meta)] mb-4">
            安心・安全への取り組み
          </p>
          <h2 className="font-display text-[28px] sm:text-[36px] lg:text-[48px] leading-[1.22] tracking-[-0.01em]">
            参加してよかった、を<br />
            <span className="brush-underline">全員に。</span>
          </h2>
        </div>

        <div className="reveal-stagger grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {ITEMS.map((it) => (
            <article
              key={it.title}
              className="relative rounded-[24px] p-7 lg:p-8 bg-[#FBF7EC]"
              style={{
                boxShadow: '0 14px 42px -24px rgba(28,20,14,0.3), 0 0 0 1px rgba(28,20,14,0.04)',
              }}
            >
              <span
                className="inline-flex items-center justify-center w-14 h-14 rounded-full mb-5"
                style={{ background: it.bg, color: '#fff' }}
              >
                <it.Icon size={24} />
              </span>
              <h3 className="font-display text-[17px] lg:text-[18px] leading-[1.4] mb-3">
                {it.title}
              </h3>
              <p className="text-[12.5px] lg:text-[13px] leading-[1.95] text-[color:var(--color-ink-soft)]">
                {it.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
