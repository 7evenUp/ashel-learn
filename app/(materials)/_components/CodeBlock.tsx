"use client"

import { ClipboardCheckIcon, ClipboardIcon } from "lucide-react"
import { ComponentProps, useState } from "react"

export function CodeBlock({
  code,
  language,
  className,
  children,
  ...props
}: ComponentProps<"pre"> & {
  code: string
  language?: string
}) {
  const [isCopied, setIsCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code)

    setIsCopied(true)

    window.setTimeout(() => setIsCopied(false), 1500)
  }

  return (
    <div className="not-prose relative my-6">
      <div className="absolute top-3 right-3 z-10 flex h-8 items-center gap-2">
        {language && (
          <span className="flex h-full items-center rounded-md border border-white/10 bg-black/30 px-2 text-xs tracking-[0.12em] text-white/55">
            {language}
          </span>
        )}
        <button
          type="button"
          onClick={handleCopy}
          aria-label={isCopied ? "Скопировано" : "Скопировать"}
          className="flex aspect-square h-full items-center justify-center rounded-md border border-white/10 bg-black/50 text-white/80 transition hover:bg-black/70 hover:text-white"
        >
          {isCopied ? (
            <ClipboardCheckIcon className="size-4.5" />
          ) : (
            <ClipboardIcon className="size-4.5" />
          )}
        </button>
      </div>

      <pre
        {...props}
        className={[
          "overflow-x-auto rounded-xl border border-white/10 p-4 pr-24 text-sm",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {children}
      </pre>
    </div>
  )
}
