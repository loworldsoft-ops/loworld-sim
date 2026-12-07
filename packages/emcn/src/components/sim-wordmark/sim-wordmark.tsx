const WORDMARK_SIZES = {
  nav: { height: 18, className: '-translate-y-[1.5px] h-[18px] w-auto' },
  tag: { height: 10, className: 'h-[10px] w-auto' },
  loading: { height: 32, className: 'h-8 w-auto' },
} as const

const WORDMARK_TONES = ['body', 'brand-muted', 'inherit', 'muted-inverse'] as const

export interface SimWordmarkProps {
  /** Navbar, compact 20px ChipTag, or centered application loading mark. */
  size?: keyof typeof WORDMARK_SIZES
  /** Body ink, inherited foreground, muted brand ink, or light ink for inverse surfaces. */
  tone?: (typeof WORDMARK_TONES)[number]
}

/** LOWORLD 로고 — public/logo/wordmark(-dark).svg 파일을 쓴다(Loworld 커스텀). */
export function SimWordmark({ size = 'nav', tone = 'body' }: SimWordmarkProps) {
  const { height, className } = WORDMARK_SIZES[size]
  if (tone === 'muted-inverse') {
    return <img src='/logo/wordmark.svg' alt='LOWORLD' height={height} className={className} />
  }
  return (
    <>
      <img src='/logo/wordmark-dark.svg' alt='LOWORLD' height={height} className={`${className} dark:hidden`} />
      <img src='/logo/wordmark.svg' alt='LOWORLD' height={height} className={`${className} hidden dark:block`} />
    </>
  )
}
