"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useLocale } from "next-intl"

export default function VisiteGuideePage() {
  const router = useRouter()
  const locale = useLocale()

  useEffect(() => {
    router.replace(`/${locale}/entreprise#visite-guidee`)
  }, [router, locale])

  return (
    <main className="min-h-screen bg-white pt-24 flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="h-10 w-10 rounded-full border-2 border-primary border-t-transparent animate-spin" />
        <p className="text-gray-600 text-sm">Redirection vers la visite guidée...</p>
      </div>
    </main>
  )
}
