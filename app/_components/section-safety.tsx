import { ShieldIcon, EyeIcon, LockIcon, FlagIcon, PeopleIcon, ChatOffIcon } from './icons';

/**
 * 安心・安全 — with/tappleの定番セクション。
 * 6項目カード。アイコンはアプリで使われているものと同系統 (線画・単色)。
 */
const ITEMS = [
  {
    Icon: PeopleIcon,
    title: '運営スタッフが常駐',
    body: '全イベントに運営スタッフが常に在中。トラブルの芽が見えた時点で迅速に対応します。',
  },
  {
    Icon: ShieldIcon,
    title: '本人確認を導入予定',
    body: '参加時の年齢・本人確認フローを順次強化中。サクラ・業者のいない場づくりを徹底します。',
  },
  {
    Icon: EyeIcon,
    title: '男女比を事前に調整',
    body: '席配置と参加人数をスタッフが事前に組み立て。偏った場にならないよう配慮しています。',
  },
  {
    Icon: FlagIcon,
    title: '通報・ブロック機能',
    body: '気になる相手は即時にブロック・通報可能。再発防止までを運営が追跡します。',
  },
  {
    Icon: LockIcon,
    title: '連絡先は両想いのみ',
    body: 'LINE / Instagram の ID は、お互いにいいねを送った時だけ公開。片想いでは相手に伝わりません。',
  },
  {
    Icon: ChatOffIcon,
    title: 'アプリ内チャットなし',
    body: 'だらだらとテキストをやり取りする設計ではありません。会った体験と、短い意思表示だけ。',
  },
];

export function SectionSafety() {
  return (
    <section
      id="safety"
      className="relative overflow-hidden"
      style={{ background: '#FBF7EC', padding: '96px 0 112px' }}
    >
      <div className="relative max-w-6xl mx-auto px-5 lg:px-10">
        <div className="reveal text-center max-w-[38rem] mx-auto mb-14 lg:mb-16">
          <p className="text-[10px] font-black tracking-[0.45em] text-[color:var(--color-ink-meta)] mb-3">
            ─ 安心・安全への取り組み ─
          </p>
          <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[46px] leading-[1.22] tracking-[-0.01em]">
            参加してよかった、を<br />
            <span className="brush-underline">全員に。</span>
          </h2>
        </div>

        <div className="reveal-stagger grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {ITEMS.map((it) => (
            <article
              key={it.title}
              className="relative rounded-[22px] p-6 lg:p-7 bg-white"
              style={{
                boxShadow: '0 10px 30px -22px rgba(28,20,14,0.3), 0 0 0 1px rgba(28,20,14,0.04)',
              }}
            >
              <span
                className="inline-flex items-center justify-center w-12 h-12 rounded-full mb-4"
                style={{
                  background: 'linear-gradient(135deg, #FFE59E 0%, #FFCDB2 100%)',
                  color: '#1C140E',
                }}
              >
                <it.Icon size={22} />
              </span>
              <h3 className="font-display text-[16px] lg:text-[17px] leading-[1.4] mb-3">
                {it.title}
              </h3>
              <p className="text-[12px] lg:text-[12.5px] leading-[1.95] text-[color:var(--color-ink-soft)]">
                {it.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
