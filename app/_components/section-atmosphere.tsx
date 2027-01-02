/**
 * 開催の雰囲気セクション — 2枚横並びの自動スライドカルーセルで空気感を伝える。
 *
 * - 見出し「参加目的は自由」
 * - 画像は 2 枚並べて見える状態で横方向に自動スライド(ループ)
 * - CSS keyframes で滑らかに流す、seamless loop のために画像配列を2回繰り返す
 * - 写真が揃い次第 tiles の src を実画像パスに置換
 */

type Tile = {
  src?: string;
  bg: string;
  hint?: string;
};

const TILES: Tile[] = [
  { src: '/videos/event-vibes-poster.jpg', bg: 'linear-gradient(135deg, #FFE59E 0%, #FFAE9A 100%)' },
  { bg: 'linear-gradient(135deg, #FFCDB2 0%, #FF9B8E 100%)', hint: '乾杯' },
  { bg: 'linear-gradient(135deg, #FFE59E 0%, #FFCDB2 100%)', hint: '会話' },
  { bg: 'linear-gradient(135deg, #FFAE9A 0%, #FFCDB2 100%)', hint: '席替え' },
  { bg: 'linear-gradient(135deg, #FFCDB2 0%, #FFE59E 100%)', hint: '交換' },
  { bg: 'linear-gradient(135deg, #FFCDB2 0%, #FF9B8E 100%)', hint: 'そのほか' },
];

export function SectionAtmosphere() {
  /* seamless loop のためにタイル配列を 2 回繰り返す */
  const loopTiles = [...TILES, ...TILES];
  /* 1 枚の時間 × 枚数で全体の秒数 (1 枚 = 5s) */
  const durationSec = TILES.length * 5;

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
        </div>
      </div>

      {/* カルーセル (端まで使うため max-w 外) */}
      <div
        className="reveal relative"
        style={{
          overflow: 'hidden',
          maskImage:
            'linear-gradient(90deg, transparent 0, black 6%, black 94%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(90deg, transparent 0, black 6%, black 94%, transparent 100%)',
        }}
      >
        <div
          style={{
            display: 'flex',
            width: 'max-content',
            animation: `atmosphere-slide ${durationSec}s linear infinite`,
          }}
          className="atmosphere-track"
        >
          {loopTiles.map((tile, i) => (
            <PhotoTile key={i} tile={tile} />
          ))}
        </div>
      </div>

      <div className="relative max-w-6xl mx-auto px-5 lg:px-10">
        <p className="mt-10 text-center text-[11.5px] lg:text-[12px] text-[color:var(--color-ink-meta)] font-medium leading-[1.9] max-w-[34rem] mx-auto">
          ※ ビジネスの勧誘・MLM・宗教活動・その他営業目的での
          <br className="sm:hidden" />
          参加は固く禁止しています。
          <br />
          違反が発覚した場合は即時退会・再登録不可となります。
        </p>
      </div>

      <style>{`
        @keyframes atmosphere-slide {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        /* ホバー時に動きを止める (PC UX) */
        @media (hover: hover) {
          .atmosphere-track:hover { animation-play-state: paused; }
        }
      `}</style>
    </section>
  );
}

function PhotoTile({ tile }: { tile: Tile }) {
  return (
    <div
      style={{
        flex: '0 0 auto',
        /* モバイルは 2 枚が横に並ぶサイズ (48vw ぐらい) + gap */
        width: 'clamp(160px, 46vw, 340px)',
        aspectRatio: '4 / 5',
        marginRight: 12,
        borderRadius: 22,
        overflow: 'hidden',
        position: 'relative',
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
        // プレースホルダ (n ロゴ + キャプション)
        <>
          <svg
            aria-hidden
            viewBox="0 0 100 100"
            style={{
              position: 'absolute',
              right: -20,
              bottom: -20,
              width: 140,
              height: 140,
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
                  fontSize: 11,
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
