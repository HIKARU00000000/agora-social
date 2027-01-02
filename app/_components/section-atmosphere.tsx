/**
 * 開催の雰囲気セクション — 写真コラージュでその日の空気を伝える。
 *
 * - メインの大タイル + 小タイルの非対称グリッド
 * - 写真がまだない箇所はプレースホルダ (ピーチ/サンセット系グラデ)
 * - テキストは最小限、画像で訴求
 * - 背景は transparent (global の warm グラデを見せる)
 *
 * 既存のポスター画像 (public/videos/event-vibes-poster.jpg) を メインタイルに使用。
 * 他タイルは写真が揃い次第 <img src="..." /> に差し替え。
 */

type Tile = {
  /** 画像ソース (未設定ならプレースホルダ) */
  src?: string;
  /** プレースホルダ背景 */
  bg: string;
  /** プレースホルダ用のキャプション (写真入れ替え後は消える) */
  hint?: string;
};

const MAIN_TILE: Tile = {
  src: '/videos/event-vibes-poster.jpg',
  bg: 'linear-gradient(135deg, #FFE59E 0%, #FFAE9A 100%)',
};

const SUB_TILES: Tile[] = [
  { bg: 'linear-gradient(135deg, #FFCDB2 0%, #FF9B8E 100%)', hint: '乾杯' },
  { bg: 'linear-gradient(135deg, #FFE59E 0%, #FFCDB2 100%)', hint: '会話' },
  { bg: 'linear-gradient(135deg, #FFAE9A 0%, #FFCDB2 100%)', hint: '席替え' },
  { bg: 'linear-gradient(135deg, #FFCDB2 0%, #FFE59E 100%)', hint: '交換' },
];

export function SectionAtmosphere() {
  return (
    <section
      id="atmosphere"
      className="relative overflow-hidden"
      style={{
        background: 'transparent',
        padding: '48px 0 96px',
      }}
    >
      <div className="relative max-w-6xl mx-auto px-5 lg:px-10">
        {/* 見出し */}
        <div className="reveal text-center max-w-[36rem] mx-auto mb-10 lg:mb-14">
          <p className="text-[10.5px] font-black tracking-[0.45em] text-[color:var(--color-ink-meta)] mb-3">
            参加目的は自由
          </p>
          <h2 className="font-display text-[28px] sm:text-[36px] lg:text-[48px] leading-[1.22] tracking-[-0.01em]">
            目的は、
            <br className="sm:hidden" />
            <span className="brush-underline">人それぞれでOK。</span>
          </h2>
          <p className="mt-5 text-[13.5px] lg:text-[14.5px] leading-[2.05] text-[color:var(--color-ink-soft)]">
            友達作りや恋愛目的、
            <br className="sm:hidden" />
            人脈を広げたい人も。
            <br />
            どんな理由でも、気軽に参加できます。
          </p>
          <p className="mt-6 text-[11.5px] lg:text-[12px] leading-[1.9] text-[color:var(--color-ink-meta)] font-medium">
            ※ ビジネスの勧誘・MLM・宗教活動・その他営業目的での
            <br className="sm:hidden" />
            参加は固く禁止しています。
            <br />
            違反が発覚した場合は即時退会・再登録不可となります。
          </p>
        </div>

        {/* コラージュグリッド */}
        <div
          className="reveal-stagger"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(6, 1fr)',
            gridAutoRows: '80px',
            gap: 10,
          }}
        >
          {/* メイン: 4 カラム x 4 行 */}
          <PhotoTile tile={MAIN_TILE} cols={4} rows={4} rounded={28} />
          {/* サブ: 2 カラム x 2 行 x 2 個 */}
          <PhotoTile tile={SUB_TILES[0]} cols={2} rows={2} rounded={20} />
          <PhotoTile tile={SUB_TILES[1]} cols={2} rows={2} rounded={20} />
          {/* 下段: 2 カラム x 2 行 x 3 個 */}
          <PhotoTile tile={SUB_TILES[2]} cols={2} rows={2} rounded={20} />
          <PhotoTile tile={SUB_TILES[3]} cols={2} rows={2} rounded={20} />
          <PhotoTile tile={{ bg: 'linear-gradient(135deg, #FFCDB2 0%, #FFE59E 100%)', hint: 'そのほか' }} cols={2} rows={2} rounded={20} />
        </div>

        <p className="mt-10 text-center text-[11px] text-[color:var(--color-ink-meta)] font-medium leading-[1.8]">
          ※ 2026年11月開催時の様子。
          <br className="sm:hidden" />
          {' '}プライバシー配慮のため、顔はぼかしています。
        </p>
      </div>
    </section>
  );
}

function PhotoTile({
  tile,
  cols,
  rows,
  rounded,
}: {
  tile: Tile;
  cols: number;
  rows: number;
  rounded: number;
}) {
  return (
    <div
      style={{
        gridColumn: `span ${cols}`,
        gridRow: `span ${rows}`,
        position: 'relative',
        borderRadius: rounded,
        overflow: 'hidden',
        background: tile.bg,
        boxShadow:
          '0 20px 50px -24px rgba(28,20,14,0.35), 0 6px 14px -8px rgba(28,20,14,0.15), 0 0 0 1px rgba(28,20,14,0.04)',
      }}
    >
      {tile.src ? (
        // 実写真
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={tile.src}
          alt="開催の雰囲気"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      ) : (
        // プレースホルダ
        <>
          <svg
            aria-hidden
            viewBox="0 0 100 100"
            style={{
              position: 'absolute',
              right: -20,
              bottom: -20,
              width: 120,
              height: 120,
              opacity: 0.1,
            }}
          >
            <path
              d="M 20 85 L 20 50 Q 20 15 50 15 Q 80 15 80 50 L 80 85 L 68 85 L 68 50 Q 68 28 50 28 Q 32 28 32 50 L 32 85 Z"
              fill="#1C140E"
            />
          </svg>
          {tile.hint && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                padding: 8,
              }}
            >
              <span
                style={{
                  fontSize: 10,
                  fontWeight: 900,
                  letterSpacing: '0.3em',
                  color: 'rgba(28,20,14,0.42)',
                }}
              >
                {tile.hint}
              </span>
            </div>
          )}
        </>
      )}
    </div>
  );
}
