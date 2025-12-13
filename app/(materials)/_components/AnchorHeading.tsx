"use client"

import { useState } from "react"

export const AnchorHeading = ({
  id,
  level,
  children,
}: {
  id?: string
  level: 2 | 3 | 4
  children: React.ReactNode
}) => {
  const Tag = `h${level}` as const

  const [isCopied, setIsCopied] = useState(false)

  if (!id) return <Tag>{children}</Tag>

  const copyLink = async () => {
    const url = `${window.location.origin}${window.location.pathname}#${id}`

    await navigator.clipboard.writeText(url)

    setIsCopied(true)

    setTimeout(() => setIsCopied(false), 1500)
  }

  return (
    <Tag id={id} className="group relative scroll-mt-24">
      <button
        onClick={copyLink}
        aria-label="Скопировать ссылку"
        className="
          absolute -left-6 top-1/2 -translate-y-1/2
          opacity-0 group-hover:opacity-100
          transition text-gray-400 hover:text-gray-600
        "
      >
        {isCopied ? "✓" : "#"}
      </button>
      {children}
    </Tag>
  )
}
