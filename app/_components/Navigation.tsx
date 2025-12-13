import Link from "next/link"
import React from "react"

const Navigation = () => {
  return (
    <div className="flex flex-col items-center py-4 gap-6 bg-zinc-900 fixed inset-y-0 left-0 w-35">
      <p className="text-xl font-bold">Navigation</p>
      <div className="flex flex-col gap-1">
        <Link href="/">Главная</Link>
        <Link href="/free">Бесплатные</Link>
        <Link href="/paid">Платные</Link>
      </div>
      <Link href="/auth" className="mt-auto">
        Авторизация
      </Link>
    </div>
  )
}

export default Navigation
