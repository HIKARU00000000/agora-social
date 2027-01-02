/**
 * 前回の実績の直下に置く「開催の雰囲気」動画セクション。
 *
 * 表示スタイルは section-stats の「マッチ成立」大カードに合わせる:
 * - 同じ max-w-6xl コンテナ + 左右 20/40px パディング
 * - 同じ角丸 28px
 * - 同じドロップシャドウ + 1px ヘアライン
 * - アスペクトは 4:3 (マッチ成立カードと同等の横幅で、現状より少し縦長)
 * - 動画は object-fit: cover でカード枠内に収める
 */

export function SectionEventVibes() {
  return (
    <section
      id="vibes"
      className="relative"
      style={{
        padding: '0 0 96px',
        background: 'transparent',
      }}
    >
      <div className="relative max-w-6xl mx-auto px-5 lg:px-10">
        {/* セクションタイトル (動画カードの上に配置) */}
        <div className="reveal text-center max-w-[36rem] mx-auto mb-8 lg:mb-10">
          <h2 className="font-display text-[22px] sm:text-[28px] lg:text-[36px] leading-[1.55] tracking-[-0.005em]">
            友達作りや<span className="brush-underline">恋愛目的</span>、
            <br />
            人脈広げたい人も。
            <br />
            目的は<span className="brush-underline">人それぞれ</span>でOK。
          </h2>
        </div>

        {/* 動画カード — マッチ成立カードと同じスタイル */}
        <div
          className="reveal-pop relative rounded-[28px] overflow-hidden"
          style={{
            aspectRatio: '4 / 3',
            background: '#1C140E',
            boxShadow: '0 20px 56px -24px rgba(28,20,14,0.3), 0 0 0 1px rgba(28,20,14,0.04)',
          }}
        >
          <video
            src="/videos/event-vibes.mp4"
            poster="/videos/event-vibes-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
        </div>
      </div>
    </section>
  );
}
