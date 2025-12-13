import GithubSlugger from "github-slugger"

export type TocItem = {
  id: string
  text: string
  level: number
}

const HEADING_REGEX = /^(#{2,4})\s+(.*)$/gm

export function getToc(source: string): TocItem[] {
  const slugger = new GithubSlugger()
  const toc: TocItem[] = []

  let match
  while ((match = HEADING_REGEX.exec(source))) {
    const level = match[1].length
    const text = match[2].trim()
    const id = slugger.slug(text)

    toc.push({ id, text, level })
  }

  return toc
}
