import { AgoraLogo, AgoraTypeLogo } from './agora-logo';

/**
 * サイト最下部のフッター。
 * - 左: AGORAロゴ + ブランドの一行
 * - 中: サイト内リンク
 * - 右: 運営情報 / SNS
 * - 最下段: コピーライト + 法務リンク
 */
export function SiteFooter() {
  return (
    <footer
      className="relative pt-14 pb-10 px-6 lg:px-10"
      style={{ background: 'linear-gradient(180deg, #FBF7EC 0%, #F3E8D4 100%)', borderTop: '1px solid rgba(28,20,14,0.06)' }}
    >
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* ブランド */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="inline-flex w-8 h-8 items-center justify-center"><AgoraLogo color="#1C140E" /></span>
            <AgoraTypeLogo className="text-[17px]" />
          </div>
          <p className="text-[12px] leading-[1.9] text-[color:var(--color-ink-soft)] max-w-[22rem]">
            名古屋・大須の隠れ家カフェで開催する、友達作り × 昼飲み会。<br />
            顔を見て話してから、気が合えばアプリで繋がる。
          </p>
        </div>

        {/* サイト内リンク */}
        <div>
          <p className="text-[10px] font-black tracking-[0.3em] text-[color:var(--color-ink-meta)] mb-3">SITEMAP</p>
          <ul className="space-y-2 text-[12.5px] text-[color:var(--color-ink-soft)]">
            <li><a href="#experience" className="hover:text-[color:var(--color-ink)]">体験の流れ</a></li>
            <li><a href="#record" className="hover:text-[color:var(--color-ink)]">これまでの実績</a></li>
            <li><a href="#event" className="hover:text-[color:var(--color-ink)]">次回イベント</a></li>
            <li><a href="#faq" className="hover:text-[color:var(--color-ink)]">よくある質問</a></li>
          </ul>
        </div>

        {/* 運営 */}
        <div>
          <p className="text-[10px] font-black tracking-[0.3em] text-[color:var(--color-ink-meta)] mb-3">CONTACT</p>
          <ul className="space-y-2 text-[12.5px] text-[color:var(--color-ink-soft)]">
            <li>
              <a href="mailto:agora.nagoya.official@gmail.com" className="hover:text-[color:var(--color-ink)] break-all">
                agora.nagoya.official@gmail.com
              </a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/agora_matching_official/"
                target="_blank"
                rel="noopener"
                className="hover:text-[color:var(--color-ink)]"
              >
                Instagram @agora_matching_official
              </a>
            </li>
            <li>
              <a
                href="https://www.threads.net/@agora_matching_official"
                target="_blank"
                rel="noopener"
                className="hover:text-[color:var(--color-ink)]"
              >
                Threads @agora_matching_official
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-5xl mx-auto mt-10 pt-6 flex flex-col lg:flex-row items-center justify-between gap-3 text-[11px] text-[color:var(--color-ink-meta)]" style={{ borderTop: '1px solid rgba(28,20,14,0.06)' }}>
        <p>&copy; 2026 AGORA. All rights reserved.</p>
        <ul className="flex items-center gap-4">
          <li><a href="https://agora-social-system.vercel.app/terms" target="_blank" rel="noopener" className="hover:text-[color:var(--color-ink)]">利用規約</a></li>
          <li><a href="https://agora-social-system.vercel.app/privacy" target="_blank" rel="noopener" className="hover:text-[color:var(--color-ink)]">プライバシー</a></li>
        </ul>
      </div>
    </footer>
  );
}
