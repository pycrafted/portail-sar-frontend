"use client"

import { useTranslations, useLocale } from "next-intl"
import Link from "next/link"
import Image from "next/image"
import { ChevronRight, ChevronLeft, Search, X } from "lucide-react"
import type { SocialAction } from "@/lib/actualites-data"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { ExternalLink } from "lucide-react"
import { useState, useMemo } from "react"

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"

function getLinkedInEmbedUrl(postUrl: string): string {
  if (postUrl.includes("urn:li:")) {
    const urnMatch = postUrl.match(/urn:li:(ugcPost|activity|share):(\d+)/)
    if (urnMatch) {
      return `https://www.linkedin.com/embed/feed/update/urn:li:${urnMatch[1]}:${urnMatch[2]}`
    }
  }
  const match = postUrl.match(/activity[-:](\d+)/)
  if (match) return `https://www.linkedin.com/embed/feed/update/urn:li:activity:${match[1]}`
  const m2 = postUrl.match(/ugcPost[-:](\d+)/)
  if (m2) return `https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:${m2[1]}`
  const m3 = postUrl.match(/share[-:](\d+)/)
  if (m3) return `https://www.linkedin.com/embed/feed/update/urn:li:share:${m3[1]}`
  return postUrl
}

function HighlightedText({ text, searchTerm }: { text: string; searchTerm: string }): React.ReactNode {
  if (!searchTerm.trim()) return text

  const parts = text.split(new RegExp(`(${searchTerm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi"))

  return (
    <>
      {parts.map((part, index) =>
        part.toLowerCase() === searchTerm.toLowerCase() ? (
          <mark key={index} className="bg-yellow-200 font-semibold">
            {part}
          </mark>
        ) : (
          <span key={index}>{part}</span>
        )
      )}
    </>
  )
}

export interface ActualitePageLayoutProps {
  actions: SocialAction[]
  loading?: boolean
  currentPage?: number
  totalPages?: number
  onPageChange?: (page: number) => void
  modalLinkedInUrl: string | null
  onCloseModal: () => void
  onOpenLinkedIn?: (url: string) => void
}

export default function ActualitePageLayout({
  actions,
  loading = false,
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  modalLinkedInUrl,
  onCloseModal,
  onOpenLinkedIn,
}: ActualitePageLayoutProps) {
  const t = useTranslations("actualite")
  const tCommon = useTranslations("common")
  const tNav = useTranslations("navbar")
  const locale = useLocale()
  const isEn = locale === "en"
  const [searchTerm, setSearchTerm] = useState("")

  // Filtrer les actions en fonction de la recherche
  const filteredActions = useMemo(() => {
    if (!searchTerm.trim()) return actions
    
    const term = searchTerm.toLowerCase()
    return actions.filter((action) => {
      const title = isEn ? action.titleEn : action.title
      const description = isEn ? action.descriptionEn : action.description
      return title.toLowerCase().includes(term) || description.toLowerCase().includes(term)
    })
  }, [actions, searchTerm, isEn])

  return (
    <main className="pt-24 min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
        <div className="flex flex-col md:flex-row gap-8 md:gap-12">
          {/* Sidebar gauche - Champ de recherche */}
          <aside className="w-full md:w-56 lg:w-64 flex-shrink-0">
            <div className="bg-white border border-gray-200 md:sticky md:top-24 p-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder={isEn ? "Search news..." : "Rechercher une actualité..."}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-8 py-2.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
                {searchTerm && (
                  <button
                    type="button"
                    onClick={() => setSearchTerm("")}
                    className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              {searchTerm && (
                <p className="text-xs text-gray-500 mt-3 px-1">
                  {filteredActions.length} {filteredActions.length === 1 ? "résultat" : "résultats"}
                </p>
              )}
            </div>
          </aside>

          {/* Contenu principal */}
          <div className="flex-1 min-w-0">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 uppercase tracking-tight">
              {t("sectionLabel")}
            </h1>

            {loading && (
              <div className="space-y-6">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="flex gap-6">
                    <div className="w-40 h-28 sm:w-48 sm:h-32 flex-shrink-0 bg-gray-200 animate-pulse" />
                    <div className="flex-1 space-y-2">
                      <div className="h-5 bg-gray-200 rounded w-3/4 animate-pulse" />
                      <div className="h-4 bg-gray-100 rounded w-full animate-pulse" />
                      <div className="h-4 bg-gray-100 rounded w-2/3 animate-pulse" />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {!loading && actions.length === 0 && (
              <p className="text-gray-500">{t("noNews")}</p>
            )}

            {!loading && filteredActions.length > 0 && (
              <ul className="space-y-0 divide-y divide-gray-100">
                {filteredActions.map((action) => {
                  const title = isEn ? action.titleEn : action.title
                  const description = isEn ? action.descriptionEn : action.description
                  const excerpt = description.length > 200 ? description.slice(0, 200) + "..." : description
                  const hasLinkedIn = Boolean(action.linkedInUrl)
                  let imageUrl = action.image || "/media/generique.jpg"
                  if (imageUrl && !imageUrl.startsWith("http") && !imageUrl.startsWith("/")) {
                    imageUrl = `${API_URL}/${imageUrl}`
                  }

                  return (
                    <li key={action.id} className="py-6 md:py-8 first:pt-0">
                      <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                        <div className="flex-shrink-0 w-full sm:w-40 md:w-48 aspect-video sm:aspect-[4/3] max-h-40 sm:max-h-none relative overflow-hidden bg-gray-100 rounded-none">
                          {hasLinkedIn && action.linkedInUrl ? (
                            <button
                              type="button"
                              onClick={() => onOpenLinkedIn?.(action.linkedInUrl!)}
                              className="block w-full h-full text-left"
                            >
                              <Image
                                src={imageUrl}
                                alt={title}
                                fill
                                className="object-cover rounded-none"
                                sizes="(max-width: 640px) 100vw, 192px"
                                onError={(e) => {
                                  const target = e.target as HTMLImageElement
                                  target.src = "/media/generique.jpg"
                                }}
                              />
                            </button>
                          ) : (
                            <Image
                              src={imageUrl}
                              alt={title}
                              fill
                              className="object-cover rounded-none"
                              sizes="(max-width: 640px) 100vw, 192px"
                              onError={(e) => {
                                const target = e.target as HTMLImageElement
                                target.src = "/media/generique.jpg"
                              }}
                            />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h2 className="text-base md:text-lg font-semibold text-gray-900 mb-2 leading-snug">
                            <HighlightedText text={title} searchTerm={searchTerm} />
                          </h2>
                          <p className="text-sm text-gray-600 leading-relaxed line-clamp-3 mb-3">
                            <HighlightedText text={excerpt} searchTerm={searchTerm} />
                          </p>
                          {hasLinkedIn && action.linkedInUrl ? (
                            <button
                              type="button"
                              onClick={() => onOpenLinkedIn?.(action.linkedInUrl!)}
                              className="text-primary text-sm font-semibold hover:underline"
                            >
                              {tCommon("readMore")}
                            </button>
                          ) : (
                            <Link
                              href={`/${locale}/actualite`}
                              className="text-primary text-sm font-semibold hover:underline"
                            >
                              {tCommon("readMore")}
                            </Link>
                          )}
                        </div>
                      </div>
                    </li>
                  )
                })}
              </ul>
            )}

            {!loading && searchTerm && filteredActions.length === 0 && (
              <div className="py-12 text-center">
                <p className="text-gray-500 text-base">
                  {t("noResults") || "Aucun résultat trouvé pour votre recherche"}
                </p>
              </div>
            )}

            {/* Pagination */}
            {!loading && totalPages > 1 && onPageChange && (
              <nav
                className="mt-10 flex items-center justify-center gap-2"
                aria-label="Pagination"
              >
                <button
                  type="button"
                  onClick={() => onPageChange(Math.max(1, currentPage - 1))}
                  disabled={currentPage <= 1}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:pointer-events-none"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Précédent
                </button>
                <span className="px-3 text-sm text-gray-600">
                  {currentPage} / {totalPages}
                </span>
                <button
                  type="button"
                  onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage >= totalPages}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:pointer-events-none"
                >
                  Suivant
                  <ChevronRight className="w-4 h-4" />
                </button>
              </nav>
            )}
          </div>
        </div>
      </div>

      <Dialog open={!!modalLinkedInUrl} onOpenChange={(open) => !open && onCloseModal()}>
        <DialogContent className="sm:max-w-[90vw] md:max-w-4xl h-[85vh] flex flex-col p-0 gap-0">
          <DialogTitle className="sr-only">Post LinkedIn</DialogTitle>
          {modalLinkedInUrl && (
            <>
              <iframe
                src={getLinkedInEmbedUrl(modalLinkedInUrl)}
                title="Post LinkedIn"
                className="w-full flex-1 min-h-[400px] border-0 rounded-b-lg"
                sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
              />
              <div className="p-4 border-t bg-muted/30 flex justify-end">
                <a
                  href={modalLinkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                >
                  <ExternalLink size={16} />
                  {t("openOnLinkedIn")}
                </a>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </main>
  )
}
