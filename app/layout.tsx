import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"

import Navigation from "./_components/Navigation"

import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Ashel Learn",
  description: "Пока что просто какое-то описание",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ru">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased font-sans`}
      >
        <Navigation />
        <main className="pl-35">
          <div className="px-10 pt-16 pb-40 bg-zinc-800  min-h-screen rounded-2xl">
            {children}
          </div>
        </main>
      </body>
    </html>
  )
}
