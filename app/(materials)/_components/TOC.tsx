"use client"

import { useEffect, useRef, useState } from "react"

import type { TocItem } from "@/app/_lib/toc"

import { cn } from "@/app/_lib/cn"

export const Toc = ({
  items,
  className,
}: {
  items: TocItem[]
  className?: string
}) => {
  const [activeId, setActiveId] = useState(items[0]?.id ?? null)
  const listRef = useRef<HTMLUListElement>(null)

  useEffect(() => {
    const article = document.querySelector<HTMLElement>("[data-reading-layout]")
    if (!article) return

    let frame = 0

    const updateActiveHeading = () => {
      frame = 0
      const headings = items
        .map((item) => document.getElementById(item.id))
        .filter((heading) => heading !== null)
      if (headings.length === 0) return

      const readingLine = Math.min(window.innerHeight * 0.2, 160)
      const isAtBottom =
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >=
          document.documentElement.scrollHeight - 2
      let nextId = headings[0].id

      for (const heading of headings) {
        if (isAtBottom || heading.getBoundingClientRect().top <= readingLine) {
          nextId = heading.id
        }
      }

      setActiveId(nextId)
    }

    const scheduleUpdate = () => {
      if (!frame) frame = requestAnimationFrame(updateActiveHeading)
    }

    const resizeObserver = new ResizeObserver(scheduleUpdate)
    resizeObserver.observe(article)
    const mutationObserver = new MutationObserver(scheduleUpdate)
    mutationObserver.observe(article, { childList: true, subtree: true })

    scheduleUpdate()
    window.addEventListener("scroll", scheduleUpdate, { passive: true })
    window.addEventListener("resize", scheduleUpdate)
    window.addEventListener("hashchange", scheduleUpdate)

    return () => {
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      mutationObserver.disconnect()
      window.removeEventListener("scroll", scheduleUpdate)
      window.removeEventListener("resize", scheduleUpdate)
      window.removeEventListener("hashchange", scheduleUpdate)
    }
  }, [items])

  useEffect(() => {
    const activeLink = listRef.current?.querySelector<HTMLElement>(
      '[aria-current="location"]'
    )
    const sidebar = activeLink?.closest<HTMLElement>("[data-post-sidebar]")
    if (!activeLink || !sidebar) return

    const linkBounds = activeLink.getBoundingClientRect()
    const sidebarBounds = sidebar.getBoundingClientRect()

    if (linkBounds.top < sidebarBounds.top) {
      sidebar.scrollTop += linkBounds.top - sidebarBounds.top - 12
    } else if (linkBounds.bottom > sidebarBounds.bottom) {
      sidebar.scrollTop += linkBounds.bottom - sidebarBounds.bottom + 12
    }
  }, [activeId])

  return (
    <div className={className}>
      <p className="mb-3 pl-3 text-[11px] font-medium tracking-wide text-zinc-500 uppercase">
        Оглавление статьи
      </p>

      <ul
        ref={listRef}
        className="flex flex-col gap-0.5 border-l border-white/10"
      >
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={activeId === item.id ? "location" : undefined}
              className={cn(
                "-ml-px block border-l-2 border-transparent py-1.5 pr-2 text-[13px]/5 transition-colors hover:text-zinc-100 focus-visible:outline-2 focus-visible:outline-amber-300",
                activeId === item.id
                  ? "border-amber-300 bg-amber-300/5 font-medium text-amber-300"
                  : "text-zinc-400"
              )}
              style={{ paddingLeft: 12 + (item.level - 2) * 12 }}
            >
              {item.text}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
