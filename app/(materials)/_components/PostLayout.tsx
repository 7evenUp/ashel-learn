import { TocItem } from "@/app/_lib/toc"
import { PostMeta } from "@/app/_lib/posts"

import { Toc } from "./TOC"

export const PostLayout = ({
  meta,
  toc,
  children,
  example,
}: {
  meta: PostMeta
  toc: TocItem[]
  children: React.ReactNode
  example?: React.ReactNode
}) => {
  return (
    <article
      className={
        example
          ? "post-layout--interactive"
          : "grid grid-cols-[1fr_250px] gap-8"
      }
    >
      <div className="post-content mx-auto max-w-200">
        <header className="flex flex-col">
          <time className="text-xs font-medium text-white/50">{meta.date}</time>
          <h1 className="mt-2 mb-3 text-2xl/tight font-bold">{meta.title}</h1>
          {meta.description && (
            <p className="text-base text-white/75">{meta.description}</p>
          )}
        </header>

        {example && toc.length > 0 && (
          <details className="post-toc-inline">
            <summary>Оглавление статьи</summary>
            <Toc items={toc} />
          </details>
        )}

        <section className="post-prose prose prose-lg mt-10 prose-neutral prose-invert prose-headings:scroll-mt-10 prose-headings:no-underline">
          {children}
        </section>
      </div>

      {example && <aside className="post-example">{example}</aside>}

      {toc.length > 0 && (
        <aside className="post-toc">
          <Toc items={toc} />
        </aside>
      )}
    </article>
  )
}
