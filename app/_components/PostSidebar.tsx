import Link from "next/link"
import { ChevronDown } from "lucide-react"

import { Toc } from "../(materials)/_components/TOC"

import type { PostMeta } from "../_lib/posts"
import type { TocItem } from "../_lib/toc"

import { cn } from "../_lib/cn"

const PostSidebar = ({
  posts,
  activeSlug,
  toc = [],
}: {
  posts: PostMeta[]
  activeSlug?: string
  toc?: TocItem[]
}) => {
  return (
    <aside className="fixed inset-y-0 left-0 hidden w-72 flex-col bg-zinc-900 text-zinc-100 lg:flex xl:w-80">
      <Link
        href="/"
        aria-label="Ashel Learn — все статьи"
        className="mx-6 my-6 w-fit rounded text-xl font-bold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300"
      >
        Ashel Learn
      </Link>

      <nav
        aria-label="Статьи"
        data-post-sidebar
        className="min-h-0 flex-1 [scrollbar-width:thin] [scrollbar-color:#52525b_transparent] overflow-y-auto overscroll-contain px-3 pb-8"
      >
        <p className="px-3 pt-2 pb-4 text-xs font-medium tracking-widest text-zinc-500 uppercase">
          Все статьи
        </p>

        <ul className="flex flex-col gap-2">
          {posts.map((post) => {
            const isActive = post.slug === activeSlug

            return (
              <li key={post.slug}>
                <Link
                  href={`/posts/${post.slug}`}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "flex items-start gap-3 rounded-lg px-3 py-3 text-sm/6 transition-colors hover:bg-white/5 hover:text-white focus-visible:outline-2 focus-visible:outline-amber-300",
                    isActive
                      ? "bg-white/5 font-medium text-amber-300"
                      : "text-zinc-400"
                  )}
                >
                  <span className="min-w-0 flex-1">{post.title}</span>
                  {isActive && toc.length > 0 && (
                    <ChevronDown
                      aria-hidden="true"
                      size={16}
                      className="mt-1 shrink-0"
                    />
                  )}
                </Link>

                {isActive && toc.length > 0 && (
                  <Toc items={toc} className="mt-3 mr-1 mb-4 ml-3" />
                )}
              </li>
            )
          })}
        </ul>
      </nav>
    </aside>
  )
}

export default PostSidebar
