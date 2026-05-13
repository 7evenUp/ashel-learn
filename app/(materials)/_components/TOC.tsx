"use client"

import { useEffect, useState } from "react"

import { TocItem } from "@/app/_lib/toc"
import { cn } from "@/app/_lib/cn"

export function Toc({ items }: { items: TocItem[] }) {
  const [activeId, setActiveId] = useState<string | null>(null)

  useEffect(() => {
    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter(Boolean) as HTMLElement[]

    if (headings.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        })
      },
      {
        rootMargin: "0px 0px -70% 0px",
        threshold: 1,
      }
    )

    headings.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [items])

  return (
    <nav className="sticky top-4">
      <strong className="text-lg">Оглавление</strong>
      <ul className="mt-4 flex flex-col gap-1">
        {items.map((item) => (
          <li
            key={item.id}
            className={cn(
              "relative text-base transition-all",
              activeId === item.id
                ? "font-bold opacity-100"
                : "font-normal opacity-70"
            )}
            style={{
              marginLeft: (item.level - 2) * 12,
            }}
          >
            <span
              className={cn(
                "absolute top-0 -left-2 h-full w-0.5",
                activeId === item.id ? "bg-white" : "bg-transparent"
              )}
            />
            <a href={`#${item.id}`}>{item.text}</a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
