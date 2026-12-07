/** LOWORLD 로고 — public/logo/wordmark(-dark).svg 파일을 쓴다(Loworld 커스텀). */
export function AuthWordmark() {
  return (
    <>
      <img src='/logo/wordmark-dark.svg' alt='LOWORLD' height={19} className='h-[19px] w-auto dark:hidden' />
      <img src='/logo/wordmark.svg' alt='LOWORLD' height={19} className='hidden h-[19px] w-auto dark:block' />
    </>
  )
}
