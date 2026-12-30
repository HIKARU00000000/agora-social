import { PhoneFrame } from '@/app/_components/phone-frame';
import { BlobBg } from '@/app/_components/blob-bg';

/**
 * パターンD: 斜めに傾けた2枚のスマホフレームを少し重ねて、
 * 奥行き・浮遊感を出すデザイン性重視のパターン。
 * テキストは画面の上に重ねるように配置。
 */
export function PatternD() {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #1C140E 0%, #3D2B1F 100%)',
        color: '#FBF7EC',
        padding: '112px 0 128px',
      }}
    >
      {/* 暗背景用の装飾 */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(800px 400px at 0% 0%, rgba(255,205,178,0.15), transparent 60%), radial-gradient(600px 300px at 100% 100%, rgba(217,79,79,0.18), transparent 60%)',
        }}
      />

      <div className="relative max-w-6xl mx-auto px-5 lg:px-10 grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-20 items-center">
        {/* 左: テキスト */}
        <div>
          <p className="font-serif italic text-[70px] lg:text-[110px] leading-none mb-4" style={{ color: '#FFE59E' }}>
            02
          </p>
          <p
            className="text-[10.5px] font-black mb-4"
            style={{ letterSpacing: '0.45em', color: 'rgba(251,247,236,0.5)' }}
          >
            QR を読み取る
          </p>
          <h3 className="font-display text-[30px] sm:text-[40px] lg:text-[56px] leading-[1.14] tracking-[-0.02em] mb-7">
            かざして、<br />
            <span style={{ color: '#FFE59E' }}>その場で</span>繋がる。
          </h3>
          <p
            className="text-[14px] lg:text-[16px] leading-[2.1] max-w-[32rem]"
            style={{ color: 'rgba(251,247,236,0.75)' }}
          >
            話した人のQRを読み取れば、プロフィール閲覧と「いいね」のやり取りが即スタート。<br />
            文字でのやり取りに何週間も費やす時間は、もう必要ありません。
          </p>
        </div>

        {/* 右: 斜めに配置した2スマホ */}
        <div className="relative h-[480px] lg:h-[600px] flex items-center justify-center">
          {/* 後ろのスマホ (スキャナ) */}
          <div
            className="absolute"
            style={{
              left: '8%',
              top: '12%',
              transform: 'rotate(-10deg)',
              zIndex: 1,
              filter: 'drop-shadow(0 30px 40px rgba(0,0,0,0.4))',
            }}
          >
            <PhoneFrame route="/scan?preview=1" label="QRスキャナ" maxWidth={240} />
          </div>

          {/* 前のスマホ (プロフィール) */}
          <div
            className="absolute"
            style={{
              right: '8%',
              top: '0%',
              transform: 'rotate(8deg)',
              zIndex: 2,
              filter: 'drop-shadow(0 30px 50px rgba(0,0,0,0.5))',
            }}
          >
            <PhoneFrame route="/profile/preview?preview=1" label="プロフィール" maxWidth={260} />
          </div>

          {/* 矢印装飾 */}
          <span
            aria-hidden
            className="absolute inline-flex items-center justify-center"
            style={{
              top: '46%',
              left: '42%',
              transform: 'translate(-50%, -50%) rotate(10deg)',
              zIndex: 3,
            }}
          >
            <span
              className="inline-flex items-center justify-center w-14 h-14 rounded-full"
              style={{
                background: 'linear-gradient(135deg, #FFE59E 0%, #D94F4F 100%)',
                color: '#1C140E',
                boxShadow: '0 20px 40px -10px rgba(255,229,158,0.5)',
              }}
            >
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14" />
                <path d="m13 6 6 6-6 6" />
              </svg>
            </span>
          </span>
        </div>
      </div>
    </section>
  );
}
