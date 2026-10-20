import Link from "next/link"

const Navigation = () => {
  return (
    <div className="fixed inset-x-0 top-0 z-50 flex h-14 items-center justify-between gap-4 bg-zinc-900 px-4 text-zinc-100 lg:inset-y-0 lg:right-auto lg:h-auto lg:w-35 lg:flex-col lg:justify-start lg:gap-6 lg:px-0 lg:py-4">
      <p className="hidden text-xl font-bold sm:block">Ashel Learn</p>
      <div className="flex gap-3 text-xs sm:text-sm lg:flex-col lg:gap-1 lg:text-base">
        <Link href="/">Главная</Link>
        <Link href="/free">Бесплатные</Link>
        <Link href="/paid">Платные</Link>
      </div>
      <Link href="/auth" className="text-xs sm:text-sm lg:mt-auto lg:text-base">
        Авторизация
      </Link>
    </div>
  )
}

export default Navigation
