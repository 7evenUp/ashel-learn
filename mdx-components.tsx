import {
  isValidElement,
  type ComponentProps,
  type ReactElement,
  type ReactNode,
} from "react"

import { CodeBlock } from "@/app/(materials)/_components/CodeBlock"

type MDXComponents = Record<string, unknown>

const extractCode = (node: ReactNode): string => {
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

  return extractCode(props.children)
}

const getLanguage = (node: ReactNode): string | undefined => {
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

const getPrettyCodeTitle = (node: ReactNode): string | undefined => {
  if (Array.isArray(node)) {
    for (const child of node) {
      const title = getPrettyCodeTitle(child)

      if (title) {
        return title
      }
    }

    return undefined
  }

  if (!isValidElement(node)) {
    return undefined
  }

  const props = node.props as {
    children?: ReactNode
    ["data-rehype-pretty-code-title"]?: string
  }

  if ("data-rehype-pretty-code-title" in props) {
    return extractCode(props.children).trim()
  }

  return getPrettyCodeTitle(props.children)
}

const getCodeBlockElement = (
  node: ReactNode
): ReactElement<ComponentProps<"pre">> | undefined => {
  if (Array.isArray(node)) {
    for (const child of node) {
      const codeBlock = getCodeBlockElement(child)

      if (codeBlock) {
        return codeBlock
      }
    }

    return undefined
  }

  if (!isValidElement<ComponentProps<"pre">>(node)) {
    return undefined
  }

  if (node.type === "pre" || getLanguage(node.props.children)) {
    return node
  }

  const props = node.props as {
    children?: ReactNode
  }

  return getCodeBlockElement(props.children)
}

export const useMDXComponents = (components: MDXComponents): MDXComponents => {
  return {
    figure: (
      props: ComponentProps<"figure"> & {
        ["data-rehype-pretty-code-figure"]?: string
      }
    ) => {
      if (!("data-rehype-pretty-code-figure" in props)) {
        return <figure {...props} />
      }

      const codeBlock = getCodeBlockElement(props.children)

      if (!codeBlock) {
        return <figure {...props} />
      }

      const code = extractCode(codeBlock.props.children).replace(/\n$/, "")
      const language = getLanguage(codeBlock.props.children)
      const title = getPrettyCodeTitle(props.children)

      return (
        <CodeBlock
          {...codeBlock.props}
          code={code}
          language={language}
          title={title}
        />
      )
    },
    figcaption: (
      props: ComponentProps<"figcaption"> & {
        ["data-rehype-pretty-code-title"]?: string
      }
    ) => {
      if ("data-rehype-pretty-code-title" in props) {
        return null
      }

      return <figcaption {...props} />
    },
    div: (
      props: ComponentProps<"div"> & {
        ["data-rehype-pretty-code-title"]?: string
      }
    ) => {
      if ("data-rehype-pretty-code-title" in props) {
        return null
      }

      return <div {...props} />
    },
    pre: (props: ComponentProps<"pre"> & { ["data-title"]?: string }) => {
      const code = extractCode(props.children).replace(/\n$/, "")
      const language = getLanguage(props.children)
      const title = props["data-title"]

      return (
        <CodeBlock {...props} code={code} language={language} title={title} />
      )
    },
    code: (props: ComponentProps<"code"> & { ["data-language"]?: string }) => {
      const isBlockCode = props["data-language"]

      if (isBlockCode) {
        return <code {...props} />
      }

      return (
        <code
          {...props}
          className="inline-flex h-7 items-center justify-center rounded-md bg-white/10 px-1.5 font-mono text-[0.9em] text-amber-300"
        />
      )
    },
    ...components,
  }
}
