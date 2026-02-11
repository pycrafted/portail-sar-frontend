"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { useLocale } from "next-intl"
import { Card, CardContent } from "@/components/ui/card"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { Calendar, MapPin, ArrowRight, ExternalLink, ChevronLeft, ChevronRight } from "lucide-react"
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

const VISIBLE_COUNT = 3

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
  const maxStartIndex = Math.max(0, listLength - VISIBLE_COUNT)
  const isCyclic = listLength > VISIBLE_COUNT

  // Pourcentage de décalage pour le glissement (une carte = 100/listLength % de la bande)
  const translatePercent = listLength > 0 ? (startIndex * 100) / listLength : 0
  const stripWidthPercent = listLength > 0 ? (listLength * 100) / VISIBLE_COUNT : 100
  const cardFlexBasis = listLength > 0 ? `${100 / listLength}%` : '33.333%'

  return (
    <>
      <div className="relative flex items-center gap-2 md:gap-4">
        <button
          type="button"
          onClick={() => setStartIndex((i) => (i <= 0 ? maxStartIndex : i - 1))}
          disabled={!isCyclic}
          aria-label="Actualité précédente"
          className="flex-shrink-0 z-10 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white border-2 border-accent shadow-lg flex items-center justify-center text-primary hover:bg-primary hover:text-white hover:border-primary transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none"
        >
          <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
        </button>

        <div className="flex-1 min-w-0 overflow-hidden">
          <motion.div
            className="flex w-full"
            style={{
              width: `${stripWidthPercent}%`,
              flexWrap: 'nowrap',
            }}
            animate={{ x: `-${translatePercent}%` }}
            transition={{ duration: 0.55, ease: [0.25, 0.1, 0.25, 1] }}
          >
            {actions.map((action) => {
              const title = isFr ? action.title : action.titleEn
              const fullDescription = isFr ? action.description : action.descriptionEn
              
              // Tronquer la description à 130 caractères (espaces inclus)
              const description = fullDescription.length > 130 
                ? fullDescription.substring(0, 130) + '...'
                : fullDescription
              
              const hasLinkedIn = Boolean(action.linkedInUrl)

              return (
                <div
                  key={action.id}
                  className="group flex-shrink-0 px-2 md:px-4 first:pl-0 last:pr-0"
                  style={{ flexBasis: cardFlexBasis, minWidth: 0, height: '500px' }}
                >
                  <Card
                    className={`border-2 border-gray-200 hover:border-primary transition-all duration-300 overflow-hidden bg-white relative h-full flex flex-col shadow-none ${hasLinkedIn ? 'cursor-pointer' : ''}`}
                    onClick={() => hasLinkedIn && action.linkedInUrl && setModalLinkedInUrl(action.linkedInUrl)}
                  >
                    <div className="relative aspect-video w-full overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
                  <Image
                    src={action.image || '/media/generique.jpg'}
                    alt={title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.src = '/media/generique.jpg'
                    }}
                  />
                  {hasLinkedIn && (
                    <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-2 rounded-full flex items-center gap-2 text-sm font-semibold text-gray-900 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                      <span>Voir le post LinkedIn</span>
                      <ArrowRight size={14} />
                    </div>
                  )}
                </div>
                    <CardContent className="p-5 flex-1 flex flex-col min-h-0">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3 flex-shrink-0">
                        <Calendar className="text-primary" size={14} />
                        <span className="truncate">{new Date(action.date).toLocaleDateString(isFr ? 'fr-FR' : 'en-US', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                        {action.location && (
                          <>
                            <span className="text-primary">•</span>
                            <div className="flex items-center gap-1 min-w-0">
                              <MapPin size={12} className="flex-shrink-0" />
                              <span className="truncate">{action.location}</span>
                            </div>
                          </>
                        )}
                      </div>
                      <h3 className="text-lg font-bold mb-3 text-gray-900 group-hover:text-primary transition-colors line-clamp-2 flex-shrink-0">
                        {title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed flex-1 overflow-hidden">
                        {description}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              )
            })}
          </motion.div>
        </div>

        <button
          type="button"
          onClick={() => setStartIndex((i) => (i >= maxStartIndex ? 0 : i + 1))}
          disabled={!isCyclic}
          aria-label="Actualité suivante"
          className="flex-shrink-0 z-10 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white border-2 border-accent shadow-lg flex items-center justify-center text-primary hover:bg-primary hover:text-white hover:border-primary transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none"
        >
          <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
        </button>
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
