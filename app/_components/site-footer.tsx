import { AgoraLogo, AgoraTypeLogo } from './agora-logo';

/**
 * サイト最下部のフッター。地域名・固有イベント情報は含まない。
 */
export function SiteFooter() {
  return (
    <footer
      className="relative pt-14 pb-10 px-6 lg:px-10"
      style={{ background: 'linear-gradient(180deg, #FBF7EC 0%, #F3E8D4 100%)', borderTop: '1px solid rgba(28,20,14,0.06)' }}
    >
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="inline-flex w-8 h-8 items-center justify-center"><AgoraLogo color="#1C140E" /></span>
            <AgoraTypeLogo className="text-[17px]" />
          </div>
          <p className="text-[12px] leading-[1.9] text-[color:var(--color-ink-soft)] max-w-[22rem]">
            リアルに集まる場所と、アプリで繋がる仕組み。<br />
            会ってから繋がる、新しいマッチング体験を。
          </p>
        </div>

        <div>
          <p className="text-[10px] font-black tracking-[0.3em] text-[color:var(--color-ink-meta)] mb-3">SITEMAP</p>
          <ul className="space-y-2 text-[12.5px] text-[color:var(--color-ink-soft)]">
            <li><a href="#experience" className="hover:text-[color:var(--color-ink)]">アプリでできること</a></li>
            <li><a href="#app" className="hover:text-[color:var(--color-ink)]">アプリ画面</a></li>
            <li><a href="#event" className="hover:text-[color:var(--color-ink)]">開催情報</a></li>
            <li><a href="#faq" className="hover:text-[color:var(--color-ink)]">よくある質問</a></li>
          </ul>
        </div>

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
