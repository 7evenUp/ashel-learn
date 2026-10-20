import type { ReactNode } from "react"

import { Toc } from "./TOC"

import type { TocItem } from "@/app/_lib/toc"
import type { PostMeta } from "@/app/_lib/posts"

import { cn } from "@/app/_lib/cn"

export const PostLayout = ({
  meta,
  toc,
  children,
  example,
}: {
  meta: PostMeta
  toc: TocItem[]
  children: ReactNode
  example?: ReactNode
}) => {
  return (
    <article
      data-reading-layout={example ? "interactive" : undefined}
      className={cn(
        "grid gap-8",
        example
          ? "grid-cols-1 items-start text-zinc-100 min-[1100px]:grid-cols-[minmax(0,1fr)_340px] min-[1700px]:grid-cols-[minmax(0,1fr)_360px_210px]"
          : "grid-cols-[1fr_250px]"
      )}
    >
      <div className={cn("mx-auto max-w-200", example && "w-full min-w-0")}>
        <header className="flex flex-col">
          <time className="text-xs font-medium text-white/50">{meta.date}</time>
          <h1 className="mt-2 mb-3 text-2xl/tight font-bold">{meta.title}</h1>
          {meta.description && (
            <p className="text-base text-white/75">{meta.description}</p>
          )}
        </header>

        {example && toc.length > 0 && (
          <details className="mt-6 rounded-[10px] border border-white/10 px-4 py-3.5 text-sm text-zinc-400 min-[1700px]:hidden">
            <summary className="cursor-pointer">Оглавление статьи</summary>
            <Toc
              items={toc}
              showTitle={false}
              className="static mt-4 [&_li]:text-[13px]"
            />
          </details>
        )}

        <section
          className={cn(
            "prose prose-lg mt-10 prose-neutral prose-invert prose-headings:scroll-mt-10 prose-headings:no-underline",
            example && "max-w-none wrap-anywhere prose-headings:scroll-mt-22"
          )}
        >
          {children}
        </section>
      </div>

      {example && (
        <aside className="fixed right-4 bottom-[max(12px,env(safe-area-inset-bottom))] left-4 z-40 ml-auto max-w-105 min-[1024px]:left-39 min-[1100px]:sticky min-[1100px]:top-6 min-[1100px]:right-auto min-[1100px]:bottom-auto min-[1100px]:left-auto min-[1100px]:col-start-2 min-[1100px]:row-start-1 min-[1100px]:ml-0 min-[1100px]:max-w-none">
          {example}
        </aside>
      )}

      {toc.length > 0 && (
        <aside
          className={cn(
            example &&
              "hidden min-w-0 min-[1700px]:col-start-3 min-[1700px]:row-start-1 min-[1700px]:block"
          )}
        >
          <Toc
            items={toc}
            className={
              example
                ? "max-h-[calc(100svh-48px)] scrollbar-thin overflow-y-auto pl-2.5 [&_li]:text-[13px]"
                : undefined
            }
          />
        </aside>
      )}
    </article>
  )
}
