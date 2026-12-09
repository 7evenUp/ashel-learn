import type { ReactNode } from "react"

import PostSidebar from "@/app/_components/PostSidebar"

import { getPosts } from "@/app/_lib/posts"

import type { TocItem } from "@/app/_lib/toc"
import type { PostMeta } from "@/app/_lib/posts"

import { cn } from "@/app/_lib/cn"
import { formatPostDate } from "@/app/_lib/formatPostDate"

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
    <>
      <PostSidebar posts={getPosts()} activeSlug={meta.slug} toc={toc} />

      <article
        data-reading-layout={example ? "interactive" : "article"}
        className={cn(
          "grid items-start gap-8 text-zinc-100",
          example &&
            "min-[1100px]:grid-cols-[minmax(0,1fr)_340px] min-[1700px]:grid-cols-[minmax(0,1fr)_360px]"
        )}
      >
        <div className="mx-auto w-full max-w-200 min-w-0">
          <header className="flex flex-col">
            <time
              dateTime={meta.date}
              className="text-xs font-medium text-white/50"
            >
              {formatPostDate(meta.date)}
            </time>
            <h1 className="mt-2 mb-3 text-2xl/tight font-bold">{meta.title}</h1>
            {meta.description && (
              <p className="text-base text-white/75">{meta.description}</p>
            )}
          </header>

          <section className="prose prose-lg mt-10 max-w-none wrap-anywhere prose-neutral prose-invert prose-headings:scroll-mt-10 prose-headings:no-underline">
            {children}
          </section>
        </div>

        {example && (
          <aside className="fixed right-4 bottom-[max(12px,env(safe-area-inset-bottom))] left-4 z-40 ml-auto max-w-105 min-[1024px]:left-76 min-[1100px]:sticky min-[1100px]:top-6 min-[1100px]:right-auto min-[1100px]:bottom-auto min-[1100px]:left-auto min-[1100px]:col-start-2 min-[1100px]:row-start-1 min-[1100px]:ml-0 min-[1100px]:max-w-none">
            {example}
          </aside>
        )}
      </article>
    </>
  )
}
