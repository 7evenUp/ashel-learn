import { notFound } from "next/navigation"

import { PostLayout } from "../../_components/PostLayout"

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
      <PostLayout meta={meta} toc={toc}>
        <Post />
      </PostLayout>
    )
  } catch {
    notFound()
  }
}

export default BlogPostPage
