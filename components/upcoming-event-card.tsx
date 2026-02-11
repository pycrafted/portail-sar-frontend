"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Calendar, X, ChevronLeft, Image as ImageIcon } from "lucide-react"
import Image from "next/image"

interface UpcomingEvent {
  id: number
  title: string
  description: string
  date: string
  image?: string | null
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

export default function UpcomingEventCard() {
  const [isExpanded, setIsExpanded] = useState(false)
  const [event, setEvent] = useState<UpcomingEvent | null>(null)
  const [loading, setLoading] = useState(true)
  const [navbarTop, setNavbarTop] = useState(40) // Position par défaut du navbar

  // Calculer la position du navbar dynamiquement
  useEffect(() => {
    const updateNavbarPosition = () => {
      const navbar = document.querySelector('nav')
      if (navbar) {
        const rect = navbar.getBoundingClientRect()
        // Position exacte au bas du navbar, sans espace
        setNavbarTop(rect.top + rect.height)
      }
    }

    // Mettre à jour au montage avec un petit délai pour s'assurer que le DOM est prêt
    const timeoutId = setTimeout(updateNavbarPosition, 100)
    updateNavbarPosition()

    // Mettre à jour lors du scroll et du resize
    window.addEventListener('scroll', updateNavbarPosition, { passive: true })
    window.addEventListener('resize', updateNavbarPosition)

    // Observer les changements de position du navbar
    const observer = new MutationObserver(updateNavbarPosition)
    const navbar = document.querySelector('nav')
    if (navbar) {
      observer.observe(navbar, { 
        attributes: true, 
        attributeFilter: ['class', 'style'],
        childList: false,
        subtree: false
      })
    }

    // Observer aussi les changements de layout
    const resizeObserver = new ResizeObserver(updateNavbarPosition)
    if (navbar) {
      resizeObserver.observe(navbar)
    }

    return () => {
      clearTimeout(timeoutId)
      window.removeEventListener('scroll', updateNavbarPosition)
      window.removeEventListener('resize', updateNavbarPosition)
      observer.disconnect()
      resizeObserver.disconnect()
    }
  }, [])

  // Récupérer le prochain événement depuis l'API
  useEffect(() => {
    const fetchUpcomingEvent = async () => {
      try {
        setLoading(true)
        // Pour l'instant, on utilise les actualités comme événements
        // Vous pouvez créer un endpoint spécifique pour les événements plus tard
        const response = await fetch(`${API_URL}/api/actualites/?locale=fr`, {
          signal: AbortSignal.timeout(5000),
        })
        
        if (response.ok) {
          const data = await response.json()
          const actualites = Array.isArray(data) ? data : (data.results || data.data || [])
          
          // Prendre la première actualité comme événement à venir
          if (actualites.length > 0) {
            const firstEvent = actualites[0]
            setEvent({
              id: firstEvent.id,
              title: firstEvent.title || "Événement à venir",
              description: firstEvent.summary || firstEvent.content?.substring(0, 150) || "Découvrez notre prochain événement",
              date: firstEvent.date || new Date().toISOString(),
              image: firstEvent.image
            })
          }
        }
      } catch (err) {
        console.error('Erreur lors de la récupération de l\'événement:', err)
        // Données de fallback pour la démo
        setEvent({
          id: 1,
          title: "Événement SAR à venir",
          description: "Rejoignez-nous pour notre prochain événement important. Découvrez les dernières innovations et réalisations de la Société Africaine de Raffinage.",
          date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), // Dans 7 jours
          image: null
        })
      } finally {
        setLoading(false)
      }
    }

    fetchUpcomingEvent()
  }, [])

  if (loading || !event) {
    return null
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    })
  }

  const getDaysUntilEvent = (dateString: string) => {
    const eventDate = new Date(dateString)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    eventDate.setHours(0, 0, 0, 0)
    const diffTime = eventDate.getTime() - today.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  const daysUntil = getDaysUntilEvent(event.date)

  return (
    <div 
      className="fixed right-0 z-[60]"
      style={{ top: `${navbarTop}px`, marginTop: '0' }}
    >
      <AnimatePresence>
        {!isExpanded ? (
          // État réduit - Badge avec notification
          <motion.button
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 100, opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setIsExpanded(true)}
            className="relative rounded-l-lg shadow-lg hover:shadow-xl transition-shadow p-3 group overflow-hidden"
            aria-label="Voir l'événement à venir"
            animate={{
              backgroundColor: ["#ffffff", "#E52621", "#ffffff"],
              color: ["#E52621", "#ffffff", "#E52621"],
            }}
            transition={{
              duration: 2,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          >
            {/* Point de notification */}
            <div className="absolute -top-1 -left-1 w-3 h-3 bg-red-500 rounded-full animate-pulse" />
            
            <div className="flex items-center gap-2">
              <motion.div
                animate={{
                  color: ["#E52621", "#ffffff", "#E52621"],
                }}
                transition={{
                  duration: 2,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
              >
              <Calendar className="w-5 h-5" />
              </motion.div>
              <div className="text-left">
                <motion.p
                  className="text-xs font-semibold"
                  animate={{
                    color: ["#E52621", "#ffffff", "#E52621"],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                  }}
                >
                  Événement
                </motion.p>
                <motion.p
                  className="text-[10px]"
                  animate={{
                    color: ["#E52621", "#ffffff", "#E52621"],
                    opacity: [0.9, 1, 0.9],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                  }}
                >
                  À venir
                </motion.p>
              </div>
            </div>
            
            {/* Flèche pour indiquer qu'on peut déplier */}
            <motion.div
              className="absolute -left-2 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
              animate={{
                backgroundColor: ["#E52621", "#ffffff", "#E52621"],
              }}
              transition={{
                duration: 2,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            >
              <ChevronLeft className="w-full h-full" style={{ color: "currentColor" }} />
            </motion.div>
          </motion.button>
        ) : (
          // État déplié - Carte complète
          <motion.div
            initial={{ x: 400, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 400, opacity: 0 }}
            transition={{ duration: 0.3, type: "spring", stiffness: 300, damping: 30 }}
            className="w-[320px] sm:w-[380px] bg-white rounded-l-lg shadow-2xl border-l-4 border-primary"
          >
            {/* En-tête avec bouton fermer */}
            <motion.div
              className="relative p-4 rounded-tl-lg"
              animate={{
                backgroundColor: ["#ffffff", "#E52621", "#ffffff"],
                color: ["#E52621", "#ffffff", "#E52621"],
              }}
              transition={{
                duration: 2,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            >
              <button
                onClick={() => setIsExpanded(false)}
                className="absolute top-2 right-2 p-1 hover:bg-black/10 rounded-full transition-colors"
                aria-label="Réduire"
              >
                <motion.div
                  animate={{
                    color: ["#E52621", "#ffffff", "#E52621"],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                  }}
              >
                <X className="w-4 h-4" />
                </motion.div>
              </button>
              <motion.h3
                className="text-lg font-bold pr-8"
                animate={{
                  color: ["#E52621", "#ffffff", "#E52621"],
                }}
                transition={{
                  duration: 2,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
              >
                Événement à venir
              </motion.h3>
            </motion.div>

            {/* Contenu de la carte */}
            <div className="p-4 space-y-4">
              {/* Image */}
              {event.image ? (
                <div className="relative w-full h-48 rounded-lg overflow-hidden">
                  <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    className="object-cover"
                  />
                </div>
              ) : (
                <div className="relative w-full h-48 rounded-lg bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center">
                  <ImageIcon className="w-12 h-12 text-primary/30" />
                </div>
              )}

              {/* Titre */}
              <h4 className="text-lg font-bold text-foreground line-clamp-2">
                {event.title}
              </h4>

              {/* Date bien visible */}
              <div className="flex items-center gap-2 p-3 bg-primary/5 rounded-lg border border-primary/20">
                <Calendar className="w-5 h-5 text-primary flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-sm font-semibold text-primary">
                    {formatDate(event.date)}
                  </p>
                  {daysUntil > 0 && (
                    <p className="text-xs text-muted-foreground">
                      Dans {daysUntil} jour{daysUntil > 1 ? 's' : ''}
                    </p>
                  )}
                  {daysUntil === 0 && (
                    <p className="text-xs text-primary font-semibold">
                      Aujourd'hui !
                    </p>
                  )}
                  {daysUntil < 0 && (
                    <p className="text-xs text-muted-foreground">
                      Événement passé
                    </p>
                  )}
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-muted-foreground line-clamp-3">
                {event.description}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

