import Link from "next/link"

import { getPosts } from "@/app/_lib/posts"

const PaidMaterials = () => {
  const posts = getPosts("paid")

  return (
    <div className="flex flex-col gap-6">
      <h1>Paid materials</h1>
      <div className="grid grid-cols-3 gap-4">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`paid/${post.slug}`}
            className="size-45 flex flex-col justify-between rounded-lg bg-zinc-700 p-4"
          >
            <h2 className="text-lg">{post.title}</h2>
            <span className="text-sm">{post.date}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default PaidMaterials
