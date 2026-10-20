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
        className={`${geistSans.variable} ${geistMono.variable} bg-zinc-900 font-sans text-zinc-100 antialiased`}
      >
        <Navigation />
        <main className="pt-14 lg:pt-0 lg:pl-35">
          <div className="min-h-screen rounded-2xl bg-zinc-800 px-4 pt-8 pb-40 min-[1100px]:has-data-[reading-layout=interactive]:pb-6 sm:px-6 xl:px-10 xl:pt-16">
            {children}
          </div>
        </main>
      </body>
    </html>
  )
}
