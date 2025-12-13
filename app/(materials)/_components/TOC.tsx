"use client"

import { useEffect, useState } from "react"

import { TocItem } from "@/app/_lib/toc"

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
      <strong>Оглавление</strong>
      <ul>
        {items.map((item) => (
          <li
            key={item.id}
            style={{
              marginLeft: (item.level - 2) * 12,
              fontWeight: activeId === item.id ? "bold" : "normal",
              opacity: activeId === item.id ? 1 : 0.7,
              borderLeft:
                activeId === item.id
                  ? "2px solid currentColor"
                  : "2px solid transparent",
            }}
          >
            <a href={`#${item.id}`}>{item.text}</a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
