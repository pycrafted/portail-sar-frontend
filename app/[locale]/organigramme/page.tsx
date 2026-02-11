"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useLocale } from "next-intl"

export default function OrganigrammePage() {
  const router = useRouter()
  const locale = useLocale()

  useEffect(() => {
    // Redirection vers la section organigramme de la page entreprise
    router.replace(`/${locale}/entreprise#organigramme`)
  }, [router, locale])

  return (
    <main className="pt-20 bg-white min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
        <p className="text-gray-600">Redirection vers la page Entreprise...</p>
      </div>
    </main>
  )
}
