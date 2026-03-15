import type { MDXComponents } from "mdx/types"
import { isValidElement, type ReactNode } from "react"

import { CodeBlock } from "@/app/(materials)/_components/CodeBlock"

function extractCode(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") {
    return String(node)
  }

  if (Array.isArray(node)) {
    return node.map(extractCode).join("")
  }

  if (!isValidElement(node)) {
    return ""
  }

  const props = node.props as {
    children?: ReactNode
    ["data-line"]?: string
  }

  if (node.type === "br") {
    return "\n"
  }

  const text = extractCode(props.children)

  if (props["data-line"] !== undefined) {
    return `${text}\n`
  }

  return text
}

function getLanguage(node: ReactNode): string | undefined {
  if (!isValidElement(node)) {
    return undefined
  }

  const props = node.props as {
    className?: string
    ["data-language"]?: string
  }

  if (typeof props["data-language"] === "string") {
    return props["data-language"]
  }

  if (typeof props.className === "string") {
    const match = props.className.match(/language-([a-z0-9+-]+)/i)
    return match?.[1]
  }

  return undefined
}

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    pre: (props) => {
      const code = extractCode(props.children).replace(/\n$/, "")
      const language = getLanguage(props.children)

      return <CodeBlock {...props} code={code} language={language} />
    },
    code: (props) => {
      const isBlockCode = props["data-language"]

      if (isBlockCode) {
        return <code {...props} />
      }

      return (
        <code
          {...props}
          className="rounded-md bg-white/10 px-1.5 py-0.5 font-mono text-[0.9em] text-amber-300"
        />
      )
    },
    ...components,
  }
}
