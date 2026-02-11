import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Société Africaine de Raffinage",
  description: "Raffinage innovant du pétrole au Sénégal depuis 1961. Capacité de 1,5M tonnes/an.",
  generator: "v0.app",
  icons: {
    icon: "/logosar.png",
    apple: "/logosar.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  // Layout racine minimal - le lang sera géré par le layout [locale]
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={`${inter.className} antialiased`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  )
}
