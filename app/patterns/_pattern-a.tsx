import { PhoneFrame } from '@/app/_components/phone-frame';
import { BlobBg } from '@/app/_components/blob-bg';

/** パターンA: 既存の single phone + text 方式 (ベースライン) */
export function PatternA() {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #FFECC7 0%, #FFCDB2 70%, #FFB5A3 100%)',
        padding: '80px 0 96px',
      }}
    >
      <BlobBg variant="default" />

      <div className="relative max-w-5xl mx-auto px-5 lg:px-10 grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-16 items-center">
        <div className="flex items-center justify-center">
          <PhoneFrame route="/scan?preview=1" label="QRスキャナ" maxWidth={280} />
        </div>

        <div>
          <p className="font-serif italic text-[60px] lg:text-[80px] leading-none mb-5" style={{ color: '#D94F4F' }}>
            02
          </p>
          <h3 className="font-display text-[28px] sm:text-[34px] lg:text-[44px] leading-[1.25] tracking-[-0.01em] mb-6">
            話した相手のQRを、<br />
            その場で読み取り。
          </h3>
          <p className="text-[13.5px] lg:text-[15px] leading-[2.1] text-[color:var(--color-ink-soft)] max-w-[32rem]">
            会場で会話した人のQRをスキャン。その瞬間に相手のプロフィールが表示され、連絡先交換の第一歩がはじまります。
          </p>
        </div>
      </div>
    </section>
  );
}
