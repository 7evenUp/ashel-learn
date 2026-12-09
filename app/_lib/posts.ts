import fs from "fs"
import path from "path"
import matter from "gray-matter"

import type { TocItem } from "./toc"

import { getToc } from "./toc"

export type PostMeta = {
  title: string
  date: string
  description?: string
  slug: string
}

type GetPostBySlugResponse = { meta: PostMeta; toc: TocItem[] }

const POSTS_DIR = path.join(process.cwd(), "content", "posts")

const getPostSlugs = () => {
  return fs
    .readdirSync(POSTS_DIR)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""))
}

const readPost = (slug: string) => {
  const fullPath = path.join(POSTS_DIR, `${slug}.mdx`)
  const file = fs.readFileSync(fullPath, "utf-8")
  const { data, content } = matter(file)
  const date = String(data.date)
  const normalizedDate = /^\d{2}\.\d{2}\.\d{4}$/.test(date)
    ? date.split(".").reverse().join("-")
    : date

  return {
    meta: {
      title: data.title,
      date: normalizedDate,
      description: data.description ?? "",
      slug,
    },
    content,
  }
}

export function getPostBySlug(slug: string): GetPostBySlugResponse | undefined {
  if (!getPostSlugs().includes(slug)) return undefined

  const { meta, content } = readPost(slug)

  return { meta, toc: getToc(content) }
}

export function getPosts(): PostMeta[] {
  return getPostSlugs()
    .map((slug) => readPost(slug).meta)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}
