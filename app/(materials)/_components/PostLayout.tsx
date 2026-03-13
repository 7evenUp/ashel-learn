import { TocItem } from "@/app/_lib/toc"
import { PostMeta } from "@/app/_lib/posts"

import { Toc } from "./TOC"

export function PostLayout({
  meta,
  toc,
  children,
}: {
  meta: PostMeta
  toc: TocItem[]
  children: React.ReactNode
}) {
  return (
    <article className="grid grid-cols-[1fr_250px] gap-8">
      <div>
        <header className="flex flex-col">
          <time className="font-medium text-xs text-white/50">{meta.date}</time>
          <h1 className="font-bold text-2xl/tight mt-2 mb-3">{meta.title}</h1>
          {meta.description && (
            <p className="text-white/75 text-base">{meta.description}</p>
          )}
        </header>

        <section className="mt-10 prose prose-neutral prose-lg prose-invert prose-headings:no-underline prose-headings:scroll-mt-10">
          {children}
        </section>
      </div>

      {toc.length > 0 && (
        <aside>
          <Toc items={toc} />
        </aside>
      )}
    </article>
  )
}
