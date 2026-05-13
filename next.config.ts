import type { NextConfig } from "next"
import nextMDX from "@next/mdx"

const withMDX = nextMDX({
  extension: /\.mdx?$/,
  options: {
    remarkPlugins: ["remark-frontmatter", "remark-mdx-frontmatter"],
    rehypePlugins: [
      [
        "rehype-pretty-code",
        {
          theme: "github-dark",
        },
      ],
      "rehype-slug",
      ["rehype-autolink-headings", { behavior: "wrap" }],
    ],
  },
})

const nextConfig: NextConfig = {
  /* config options here */
  pageExtensions: ["js", "ts", "jsx", "tsx", "md", "mdx"],
  images: {
    qualities: [75, 100],
  },
}

export default withMDX(nextConfig)
