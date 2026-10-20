import { notFound } from "next/navigation"

import { PostLayout } from "../../_components/PostLayout"
import { SlotsExample } from "../_components/SlotsExample/SlotsExample"

import { getPostBySlug, getPosts } from "@/app/_lib/posts"

export async function generateStaticParams() {
  const posts = getPosts("paid")

  return posts.map((post) => ({
    slug: post.slug,
  }))
}

const BlogPostPage = async ({
  params,
}: {
  params: Promise<{ slug: string }>
}) => {
  const { slug } = await params
  const { meta, toc } = getPostBySlug("paid", slug)

  try {
    const Post = (await import(`@/content/paid/${slug}.mdx`)).default

    return (
      <PostLayout
        meta={meta}
        toc={toc}
        example={slug === "implementing-slots" ? <SlotsExample /> : undefined}
      >
        <Post />
      </PostLayout>
    )
  } catch {
    notFound()
  }
}

export default BlogPostPage
