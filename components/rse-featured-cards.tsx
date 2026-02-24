"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { useLocale } from "next-intl"
import { Card, CardContent } from "@/components/ui/card"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { ArrowRight, ExternalLink, ChevronLeft, ChevronRight } from "lucide-react"
import { ACTUALITES_LIST, type SocialAction } from "@/lib/actualites-data"

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

function getLinkedInEmbedUrl(postUrl: string): string {
  // Si l'URL contient déjà urn:li:, extraire le URN complet
  if (postUrl.includes('urn:li:')) {
    const urnMatch = postUrl.match(/urn:li:(ugcPost|activity|share):(\d+)/)
    if (urnMatch) {
      const fullUrn = `urn:li:${urnMatch[1]}:${urnMatch[2]}`
      return `https://www.linkedin.com/embed/feed/update/${fullUrn}`
    }
  }
  
  // Format activity:123456
  let match = postUrl.match(/activity[-:](\d+)/)
  if (match) {
    return `https://www.linkedin.com/embed/feed/update/urn:li:activity:${match[1]}`
  }
  
  // Format ugcPost:123456
  match = postUrl.match(/ugcPost[-:](\d+)/)
  if (match) {
    return `https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:${match[1]}`
  }
  
  // Format share:123456
  match = postUrl.match(/share[-:](\d+)/)
  if (match) {
    return `https://www.linkedin.com/embed/feed/update/urn:li:share:${match[1]}`
  }
  
  return postUrl
}

function mapApiToSocialAction(item: Record<string, unknown>): SocialAction {
  // Gérer les URLs d'images du backend Laravel
  let imageUrl = (item.image as string) || '/media/generique.jpg'
  
  // Si l'image vient du backend Laravel (chemin relatif)
  if (imageUrl && !imageUrl.startsWith('http') && !imageUrl.startsWith('/')) {
    imageUrl = `${API_URL}/${imageUrl}`
  }
  // Si c'est une URL complète du backend
  else if (imageUrl && imageUrl.includes('10.113.245.36:8000')) {
    imageUrl = imageUrl // Garder tel quel
  }
  
  return {
    id: String(item.id),
    title: (item.title as string) || '',
    titleEn: (item.title_en as string) || (item.title as string) || '',
    description: (item.content as string) || '',
    descriptionEn: (item.content_en as string) || (item.content as string) || '',
    date: (item.date_iso as string) || (item.date as string) || '',
    category: 'communautaire',
    image: imageUrl,
    linkedInUrl: (item.linkedin_url as string) || undefined,
  }
}

const VISIBLE_COUNT = 4

export default function RSEFeaturedCards() {
  const locale = useLocale()
  const [modalLinkedInUrl, setModalLinkedInUrl] = useState<string | null>(null)
  const [startIndex, setStartIndex] = useState(0)
  const [apiActions, setApiActions] = useState<SocialAction[] | null>(null)

  useEffect(() => {
    fetch(`${API_URL}/api/actualites/?locale=${locale}`)
      .then((res) => res.ok ? res.json() : Promise.reject())
      .then((data: unknown[]) => {
        const list = Array.isArray(data) ? data : []
        setApiActions(list.map((item: Record<string, unknown>) => mapApiToSocialAction(item)))
      })
      .catch(() => setApiActions(null))
  }, [locale])

  const actions = (apiActions !== null && apiActions.length > 0) ? apiActions : ACTUALITES_LIST
  const isFr = locale === 'fr'
  const listLength = actions.length
  const isCyclic = listLength > VISIBLE_COUNT

  // Calcule les cartes visibles (jusqu'à 4) avec wrap si besoin
  const getVisibleActions = () => {
    if (listLength <= VISIBLE_COUNT) return actions
    const slice: SocialAction[] = []
    for (let i = 0; i < VISIBLE_COUNT; i++) {
      const index = (startIndex + i) % listLength
      slice.push(actions[index])
    }
    return slice
  }

  const visibleActions = getVisibleActions()

  return (
    <>
      <div className="space-y-4">
        {/* Grille de cartes façon listing d’actualités */}
        <motion.div
          key={startIndex}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6 pt-4"
        >
          {visibleActions.map((action) => {
            const title = isFr ? action.title : action.titleEn
            const fullDescription = isFr ? action.description : action.descriptionEn

            const description =
              fullDescription.length > 130
                ? fullDescription.substring(0, 130) + "..."
                : fullDescription

            const hasLinkedIn = Boolean(action.linkedInUrl)

            return (
              <Card
                key={action.id}
                className="flex flex-col !rounded-none border border-gray-200 hover:border-primary/70 transition-colors duration-300 shadow-sm hover:shadow-md bg-white overflow-visible"
              >
                <button
                  type="button"
                  className={`relative w-full aspect-[4/3] overflow-hidden bg-gray-100 !rounded-none ${hasLinkedIn ? "cursor-pointer" : "cursor-default"}`}
                  onClick={() => hasLinkedIn && action.linkedInUrl && setModalLinkedInUrl(action.linkedInUrl)}
                >
                  <Image
                    src={action.image || "/media/generique.jpg"}
                    alt={title}
                    fill
                    className="object-cover transition-transform duration-500 hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.src = "/media/generique.jpg"
                    }}
                  />
                </button>

                <CardContent className="p-4 sm:p-5 flex-1 flex flex-col min-h-0 !rounded-none">
                  <h3 className="text-sm sm:text-base font-semibold mb-2 text-gray-900 hover:text-primary transition-colors line-clamp-2 flex-shrink-0">
                    {title}
                  </h3>

                  <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed flex-1 overflow-hidden mb-3">
                    {description}
                  </p>

                  <div className="mt-auto">
                    <Link
                      href={`/${locale}/actualite`}
                      className="text-primary text-xs sm:text-sm font-semibold hover:underline tracking-wide"
                    >
                      {isFr ? "LIRE PLUS" : "READ MORE"}
                    </Link>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </motion.div>

        {/* Contrôles pagination façon flèches en bas à droite */}
        {listLength > VISIBLE_COUNT && (
          <div className="flex justify-end gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() =>
                setStartIndex((i) =>
                  i === 0 ? (listLength - 1 + listLength) % listLength : (i - 1 + listLength) % listLength
                )
              }
              aria-label="Actualités précédentes"
              className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center border border-primary/60 bg-white text-primary hover:bg-primary hover:text-white transition-colors text-xs"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setStartIndex((i) => (i + 1) % listLength)}
              aria-label="Actualités suivantes"
              className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center border border-primary/60 bg-white text-primary hover:bg-primary hover:text-white transition-colors text-xs"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      <Dialog open={!!modalLinkedInUrl} onOpenChange={(open) => !open && setModalLinkedInUrl(null)}>
        <DialogContent className="sm:max-w-[90vw] md:max-w-4xl h-[85vh] flex flex-col p-0 gap-0">
          <DialogTitle className="sr-only">Post LinkedIn</DialogTitle>
          <div className="flex-1 min-h-0 flex flex-col">
            {modalLinkedInUrl && (
              <>
                <iframe
                  src={getLinkedInEmbedUrl(modalLinkedInUrl)}
                  title="Post LinkedIn"
                  className="w-full flex-1 min-h-[400px] border-0 rounded-b-lg"
                  sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
                />
                <div className="p-4 border-t bg-muted/30 flex justify-between items-center">
                  <Link
                    href={`/${locale}/actualite`}
                    className="text-sm font-semibold text-primary hover:underline"
                  >
                    Voir toutes les actualités
                  </Link>
                  <a
                    href={modalLinkedInUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                  >
                    <ExternalLink size={16} />
                    Ouvrir sur LinkedIn
                  </a>
                </div>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
