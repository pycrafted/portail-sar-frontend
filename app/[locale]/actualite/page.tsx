"use client"

import { useState, useEffect } from "react"
import { useLocale } from "next-intl"
import ActualitePageLayout from "@/components/actualite-page-layout"
import type { SocialAction } from "@/lib/actualites-data"
import { ACTUALITES_LIST } from "@/lib/actualites-data"

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://10.113.245.36:8000"

function mapApiToSocialAction(item: Record<string, unknown>): SocialAction {
  let imageUrl = (item.image as string) || "/media/generique.jpg"
  if (imageUrl && !imageUrl.startsWith("http") && !imageUrl.startsWith("/")) {
    imageUrl = `${API_URL}/${imageUrl}`
  }
  return {
    id: String(item.id),
    title: (item.title as string) || "",
    titleEn: (item.title_en as string) || (item.title as string) || "",
    description: (item.content as string) || "",
    descriptionEn: (item.content_en as string) || (item.content as string) || "",
    date: (item.date_iso as string) || (item.date as string) || "",
    category: "communautaire",
    image: imageUrl,
    linkedInUrl: (item.linkedin_url as string) || undefined,
  }
}

const ITEMS_PER_PAGE = 10

export default function ActualitePage() {
  const locale = useLocale()
  const [apiActions, setApiActions] = useState<SocialAction[] | null>(null)
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const [modalLinkedInUrl, setModalLinkedInUrl] = useState<string | null>(null)

  useEffect(() => {
    fetch(`${API_URL}/api/actualites/?locale=${locale}`)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data: unknown[]) => {
        const list = Array.isArray(data) ? data : []
        setApiActions(list.map((item: Record<string, unknown>) => mapApiToSocialAction(item)))
      })
      .catch(() => setApiActions(null))
      .finally(() => setLoading(false))
  }, [locale])

  const actions = apiActions !== null && apiActions.length > 0 ? apiActions : ACTUALITES_LIST
  const totalPages = Math.max(1, Math.ceil(actions.length / ITEMS_PER_PAGE))
  const displayedActions = actions.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  )

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <ActualitePageLayout
      actions={displayedActions}
      loading={loading}
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={handlePageChange}
      modalLinkedInUrl={modalLinkedInUrl}
      onCloseModal={() => setModalLinkedInUrl(null)}
      onOpenLinkedIn={(url) => setModalLinkedInUrl(url)}
    />
  )
}
