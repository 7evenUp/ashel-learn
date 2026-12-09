import { notFound } from "next/navigation"

import { PostLayout } from "../../_components/PostLayout"
import { SlotsExample } from "../../_components/SlotsExample/SlotsExample"

import { getPostBySlug, getPosts } from "@/app/_lib/posts"

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }))
}

const PostPage = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = await params
  const post = getPostBySlug(slug)

  if (!post) notFound()

  const Post = (await import(`@/content/posts/${slug}.mdx`)).default

  return (
    <PostLayout
      meta={post.meta}
      toc={post.toc}
      example={slug === "implementing-slots" ? <SlotsExample /> : undefined}
    >
      <Post />
    </PostLayout>
  )
}

export default PostPage
