import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import PostSidebar from "./_components/PostSidebar"

import { getPosts } from "./_lib/posts"

import { formatPostDate } from "./_lib/formatPostDate"

const Home = () => {
  const posts = getPosts()

  return (
    <>
      <PostSidebar posts={posts} />

      <div className="mx-auto max-w-360">
        <header className="mb-10">
          <h1 className="text-3xl font-bold tracking-tight">Все статьи</h1>
          <p className="mt-3 text-base text-zinc-400">
            Практика, рабочий код и опыт разработки.
          </p>
        </header>

        <div className="grid gap-5 lg:grid-cols-2 min-[100rem]:grid-cols-3">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/posts/${post.slug}`}
              className="group flex min-h-64 flex-col rounded-2xl border border-white/7 bg-zinc-900/60 p-6 transition-colors hover:border-white/20 hover:bg-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300"
            >
              <time dateTime={post.date} className="text-xs text-zinc-500">
                {formatPostDate(post.date)}
              </time>

              <h2 className="mt-4 text-xl/7 font-semibold text-zinc-100 transition-colors group-hover:text-amber-300">
                {post.title}
              </h2>
              {post.description && (
                <p className="mt-3 text-sm/6 text-zinc-400">
                  {post.description}
                </p>
              )}

              <span className="mt-auto flex items-center justify-between pt-8 text-sm text-zinc-400 transition-colors group-hover:text-amber-300">
                Читать статью
                <ArrowUpRight aria-hidden="true" size={18} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </>
  )
}

export default Home
