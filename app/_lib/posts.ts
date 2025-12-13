import fs from "fs"
import path from "path"
import matter from "gray-matter"

import { getToc, TocItem } from "./toc"

export type PostMeta = {
  title: string
  date: string
  description?: string
  slug: string
}

type GetPostBySlugResponse = { meta: PostMeta; toc: TocItem[] }

const FREE_POSTS_DIR = path.join(process.cwd(), "content", "free")
const PAID_POSTS_DIR = path.join(process.cwd(), "content", "paid")

export function getPostBySlug(
  postType: "free" | "paid",
  slug: string
): GetPostBySlugResponse {
  const POSTS_DIR = postType === "paid" ? PAID_POSTS_DIR : FREE_POSTS_DIR

  const fullPath = path.join(POSTS_DIR, `${slug}.mdx`)
  const file = fs.readFileSync(fullPath, "utf-8")

  const { data, content } = matter(file)

  return {
    meta: {
      title: data.title,
      date: data.date,
      description: data.description ?? "",
      slug,
    },
    toc: getToc(content),
  }
}

export function getPosts(postsType: "free" | "paid"): PostMeta[] {
  const POSTS_DIR = postsType === "paid" ? PAID_POSTS_DIR : FREE_POSTS_DIR

  const files = fs.readdirSync(POSTS_DIR)

  return files
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => {
      const slug = file.replace(/\.mdx$/, "")
      const fullPath = path.join(POSTS_DIR, file)
      const fileContent = fs.readFileSync(fullPath, "utf-8")

      const { data } = matter(fileContent)

      return {
        title: data.title,
        date: data.date,
        description: data.description ?? "",
        slug,
      }
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}
