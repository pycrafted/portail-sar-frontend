"use client"

import { useState, useEffect, useRef } from "react"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { useTranslations } from 'next-intl'
import SectionLabel from "./section-label"
import { Play, Clock, Eye, ArrowRight, Sparkles, Calendar, VideoOff, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export default function InstitutionalVideo() {
  console.log('[InstitutionalVideo] 🎬 Component rendering')
  
  const t = useTranslations('institutionalVideo')
  const [ref, inView] = useInView({ triggerOnce: false, threshold: 0.2 })
  const [videoRef, videoInView] = useInView({ triggerOnce: false, threshold: 0.3 })
  const [featuredIndex, setFeaturedIndex] = useState(0)
  const [isMobile, setIsMobile] = useState(false)
  const [player, setPlayer] = useState<any>(null)
  const [gridStyle, setGridStyle] = useState<React.CSSProperties>({})
  const [youtubeBlocked, setYoutubeBlocked] = useState(true) // Commence bloqué par défaut
  const [playerReady, setPlayerReady] = useState(false)
  const playerContainerRef = useRef<HTMLDivElement>(null)
  
  console.log('[InstitutionalVideo] 📊 State:', {
    featuredIndex,
    isMobile,
    hasPlayer: !!player,
    youtubeBlocked,
    playerReady,
    inView,
    videoInView
  })

  // Cleanup final quand le composant est démonté
  useEffect(() => {
    console.log('[InstitutionalVideo] 🎬 Component mounted')
    
    return () => {
      console.log('[InstitutionalVideo] 💀 Component unmounting, destroying player')
      if (player) {
        try {
          player.destroy()
        } catch (error) {
          console.error('[InstitutionalVideo] ❌ Error destroying player on unmount:', error)
        }
      }
    }
  }, [])

  // Détecter si on est en mode mobile et ajuster le grid
  useEffect(() => {
    const checkMobile = () => {
      const isMobileView = window.innerWidth < 1024 // lg breakpoint
      setIsMobile(isMobileView)
      
      // Ajuster le style du grid pour desktop
      if (!isMobileView) {
        setGridStyle({
          gridTemplateColumns: 'calc(66.666% - 100px) calc(33.333% + 100px)'
        })
      } else {
        setGridStyle({
          gridTemplateColumns: '1fr'
        })
      }
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => {
      console.log('[InstitutionalVideo] 🧹 Removing resize listener')
      window.removeEventListener('resize', checkMobile)
    }
  }, [])

  // Charger l'API YouTube IFrame et détecter si YouTube est bloqué (réseau entreprise)
  useEffect(() => {
    console.log('[InstitutionalVideo] 📡 Loading YouTube API')
    
    if (typeof window === 'undefined') {
      console.log('[InstitutionalVideo] ⚠️ Window undefined, skipping')
      return
    }
    
    if ((window as any).YT?.Player) {
      console.log('[InstitutionalVideo] ✅ YouTube API already loaded')
      return
    }

    let timeoutId: ReturnType<typeof setTimeout>
    const tag = document.createElement('script')
    tag.src = 'https://www.youtube.com/iframe_api'
    tag.onerror = () => {
      console.error('[InstitutionalVideo] ❌ Failed to load YouTube API (network blocked)')
      setYoutubeBlocked(true)
    }
    tag.onload = () => {
      console.log('[InstitutionalVideo] ✅ YouTube API script loaded successfully')
      if (timeoutId) clearTimeout(timeoutId)
      // Ne pas marquer comme non bloqué ici, attendre que le player soit prêt
    }
    const firstScriptTag = document.getElementsByTagName('script')[0]
    firstScriptTag?.parentNode?.insertBefore(tag, firstScriptTag)

    timeoutId = setTimeout(() => {
      if (!(window as any).YT) {
        console.warn('[InstitutionalVideo] ⏰ Timeout: YouTube API not loaded, marking as blocked')
        setYoutubeBlocked(true)
      }
    }, 8000)

    return () => {
      console.log('[InstitutionalVideo] 🧹 Cleanup: YouTube API loading timeout')
      clearTimeout(timeoutId)
    }
  }, [])

  // Contrôler play/pause en fonction de la visibilité
  useEffect(() => {
    console.log('[InstitutionalVideo] 👁️ Visibility changed', {
      videoInView,
      hasPlayer: !!player
    })
    
    if (!player) return

    try {
      if (videoInView) {
        console.log('[InstitutionalVideo] ▶️ Playing video')
        player.playVideo()
      } else {
        console.log('[InstitutionalVideo] ⏸️ Pausing video')
        player.pauseVideo()
      }
    } catch (error) {
      console.error('[InstitutionalVideo] ❌ Error controlling video:', error)
    }
  }, [videoInView, player])

  const videos = [
    {
      videoKey: "video1",
      thumbnail: "https://img.youtube.com/vi/QOTPxn9Wg-A/hqdefault.jpg",
      duration: "8:45",
      views: "25,430",
      videoId: "QOTPxn9Wg-A",
    },
    {
      videoKey: "video2",
      thumbnail: "https://img.youtube.com/vi/KXhNSOKrjiE/hqdefault.jpg",
      duration: "5:32",
      views: "12,450",
      videoId: "KXhNSOKrjiE",
    },
    {
      videoKey: "video4",
      thumbnail: "https://img.youtube.com/vi/IqWLkMQxZiI/hqdefault.jpg",
      duration: "6:45",
      views: "15,230",
      videoId: "IqWLkMQxZiI",
    },
    {
      videoKey: "video5",
      thumbnail: "https://img.youtube.com/vi/5fyKXeZmoUk/hqdefault.jpg",
      duration: "5:20",
      views: "9,850",
      videoId: "5fyKXeZmoUk",
    },
    {
      videoKey: "video6",
      thumbnail: "https://img.youtube.com/vi/fxeaFBfZGHw/hqdefault.jpg",
      duration: "4:50",
      views: "11,200",
      videoId: "fxeaFBfZGHw",
    },
  ]

  const featuredVideo = videos[featuredIndex]
  const otherVideos = videos.filter((_, index) => index !== featuredIndex)

  // Initialiser le player YouTube quand la vidéo change
  useEffect(() => {
    console.log('[InstitutionalVideo] 🎬 useEffect player triggered', {
      featuredIndex,
      videoId: featuredVideo.videoId,
      hasYT: !!(window as any).YT,
      hasPlayer: !!player
    })

    let fallbackTimer: ReturnType<typeof setTimeout> | null = null
    let checkInterval: ReturnType<typeof setInterval> | null = null

    function initYouTubePlayer() {
      const playerId = `youtube-player-${featuredVideo.videoId}`
      const container = document.getElementById(playerId)
      
      console.log('[InstitutionalVideo] 🔧 initYouTubePlayer', {
        playerId,
        containerExists: !!container,
        containerHasChildren: container?.children.length
      })
      
      if (!container) {
        console.warn('[InstitutionalVideo] ⚠️ Container not found:', playerId)
        return
      }

      // Réinitialiser les états
      setPlayerReady(false)

      if (player) {
        console.log('[InstitutionalVideo] 🗑️ Destroying previous player')
        try {
          // Vider le conteneur avant de détruire le player
          if (container) {
            while (container.firstChild) {
              container.removeChild(container.firstChild)
            }
          }
          player.destroy()
          setPlayer(null)
        } catch (e) {
          console.error('[InstitutionalVideo] ❌ Error destroying player:', e)
          // En cas d'erreur, forcer le nettoyage du conteneur
          if (container) {
            container.innerHTML = ''
          }
        }
      }

      try {
        console.log('[InstitutionalVideo] 🚀 Creating new YT.Player')
        new (window as any).YT.Player(playerId, {
          videoId: featuredVideo.videoId,
          playerVars: {
            autoplay: 0,
            loop: 1,
            playlist: featuredVideo.videoId,
            controls: 1,
            mute: 0,
            rel: 0,
            enablejsapi: 1,
            modestbranding: 1,
            // Paramètres de qualité maximale
            vq: 'hd1080',           // Force 1080p si disponible
            hd: 1,                  // Active le mode HD
            quality: 'highres',     // Qualité la plus élevée disponible
          },
          events: {
            onReady: (e: { target: any }) => {
              console.log('[InstitutionalVideo] ✅ Player ready - video loaded successfully')
              setPlayer(e.target)
              setYoutubeBlocked(false)
              setPlayerReady(true)
              
              // Forcer la qualité maximale dès que le player est prêt
              try {
                const availableQualities = e.target.getAvailableQualityLevels()
                console.log('[InstitutionalVideo] 📊 Qualités disponibles:', availableQualities)
                
                if (availableQualities && availableQualities.length > 0) {
                  // Les qualités sont triées de la meilleure à la moins bonne
                  const bestQuality = availableQualities[0]
                  console.log('[InstitutionalVideo] 🎬 Définition de la qualité à:', bestQuality)
                  e.target.setPlaybackQuality(bestQuality)
                }
              } catch (error) {
                console.warn('[InstitutionalVideo] ⚠️ Impossible de définir la qualité:', error)
              }
              
              if (videoInView) e.target.playVideo()
            },
            onStateChange: (e: any) => {
              // Quand la vidéo commence à jouer, s'assurer qu'on a la meilleure qualité
              if (e.data === 1) { // 1 = Playing
                try {
                  const currentQuality = e.target.getPlaybackQuality()
                  const availableQualities = e.target.getAvailableQualityLevels()
                  console.log('[InstitutionalVideo] 🎬 Lecture en cours - Qualité actuelle:', currentQuality)
                  
                  // Si ce n'est pas la meilleure qualité, la changer
                  if (availableQualities && availableQualities.length > 0 && currentQuality !== availableQualities[0]) {
                    console.log('[InstitutionalVideo] ⬆️ Amélioration de la qualité à:', availableQualities[0])
                    e.target.setPlaybackQuality(availableQualities[0])
                  }
                } catch (error) {
                  console.warn('[InstitutionalVideo] ⚠️ Erreur changement qualité:', error)
                }
              }
            },
            onError: (e: any) => {
              console.error('[InstitutionalVideo] ❌ Player error:', e)
              setYoutubeBlocked(true)
              setPlayerReady(false)
            }
          },
        })
        fallbackTimer = setTimeout(() => {
          const el = document.getElementById(playerId)
          console.log('[InstitutionalVideo] ⏰ Fallback timer triggered (checking if player loaded)', {
            elementExists: !!el,
            hasIframe: !!el?.querySelector('iframe'),
            playerReady
          })
          if (el && !el.querySelector('iframe') && !playerReady) {
            console.warn('[InstitutionalVideo] ⚠️ No iframe found after 4s, YouTube likely blocked')
            setYoutubeBlocked(true)
          }
        }, 4000)
      } catch (error) {
        console.error('[InstitutionalVideo] ❌ Error creating player:', error)
        setYoutubeBlocked(true)
      }
    }

    if (!(window as any).YT || !(window as any).YT.Player) {
      console.log('[InstitutionalVideo] ⏳ Waiting for YT API to load...')
      checkInterval = setInterval(() => {
        if ((window as any).YT && (window as any).YT.Player) {
          console.log('[InstitutionalVideo] ✅ YT API loaded!')
          if (checkInterval) clearInterval(checkInterval)
          initYouTubePlayer()
        }
      }, 100)
    } else {
      console.log('[InstitutionalVideo] ✅ YT API already loaded, init player directly')
      initYouTubePlayer()
    }

    return () => {
      console.log('[InstitutionalVideo] 🧹 Cleanup: effect cleanup', {
        hasFallbackTimer: !!fallbackTimer,
        hasCheckInterval: !!checkInterval,
        hasPlayer: !!player
      })
      
      if (fallbackTimer) {
        console.log('[InstitutionalVideo] 🧹 Clearing fallbackTimer')
        clearTimeout(fallbackTimer)
      }
      
      if (checkInterval) {
        console.log('[InstitutionalVideo] 🧹 Clearing checkInterval')
        clearInterval(checkInterval)
      }
      
      console.log('[InstitutionalVideo] 🧹 Cleanup complete')
    }
  }, [featuredIndex, featuredVideo.videoId])

  // Déclarer les types pour TypeScript
  declare global {
    interface Window {
      YT: any
      onYouTubeIframeAPIReady: () => void
    }
  }

  return (
    <section ref={ref} className="pt-6 sm:pt-8 md:pt-10 lg:pt-12 pb-12 sm:pb-16 md:pb-20 lg:pb-24 bg-white overflow-hidden">
      <div className="px-3 sm:px-4 md:px-5 lg:px-6">
        <div className="max-w-full sm:max-w-[98%] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            {/* Étiquette alternative pour la section Vidéos */}
            <div className="mb-6 sm:mb-8">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center shadow-sm">
                    <Play className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-primary/80 font-semibold">
                      Médias
                    </p>
                    <h2 className="text-base sm:text-xl md:text-2xl font-bold text-gray-900 leading-snug">
                      {t('sectionTitle')}
                    </h2>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="px-3 sm:px-4 md:px-5 lg:px-6">
        <div className="max-w-full sm:max-w-[98%] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div 
              className="grid grid-cols-1 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] gap-0 sm:gap-4 md:gap-5 lg:gap-6" 
              style={isMobile ? {} : gridStyle}
            >
              {/* Featured Video - Main ou fallback si YouTube bloqué */}
              <motion.div
                key={featuredIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="order-2 lg:order-1 min-w-0 -mt-8 sm:mt-0"
                ref={videoRef}
              >
                <div className="relative w-full aspect-video min-h-[200px] sm:min-h-[280px] md:min-h-[320px] rounded-lg sm:rounded-xl md:rounded-2xl overflow-hidden group bg-black">
                  {/* Vidéo YouTube */}
                  <div 
                    className="absolute inset-0 w-full h-full" 
                    key={`player-wrapper-${featuredVideo.videoId}`}
                  >
                    <div
                      id={`youtube-player-${featuredVideo.videoId}`}
                      key={`player-${featuredVideo.videoId}`}
                      className="w-full h-full"
                    />
                  </div>
                </div>
              </motion.div>

              {/* Other Videos - Sidebar */}
              <div className="relative order-1 lg:order-2 min-w-0 flex flex-col">
                {/* Conteneur unifié pour toutes les cards */}
                <div 
                  className="bg-white overflow-hidden lg:h-full min-h-[140px] sm:min-h-[180px] overflow-x-auto lg:overflow-x-hidden lg:overflow-y-auto pb-0 sm:pb-3 lg:pb-4 snap-x lg:snap-none scrollbar-thin"
                  style={{ scrollbarWidth: 'thin', scrollbarColor: '#cbd5e1 #f1f5f9' }}
                >
                  {isMobile ? (
                    <div className="flex flex-row pt-3 px-3 pb-0 sm:p-4 gap-3 sm:gap-4 lg:gap-0 lg:flex-col lg:space-y-3">
                      {otherVideos.map((video, index) => {
                        return (
                          <motion.div
                            key={`mobile-${video.videoId}`}
                            initial={{ opacity: 0, scale: 0.9, x: -20 }}
                            animate={{ opacity: 1, scale: 1, x: 0 }}
                            transition={{ 
                              duration: 0.4,
                              ease: [0.34, 1.56, 0.64, 1],
                              delay: index * 0.06
                            }}
                            whileHover={{ 
                              scale: 1.02,
                              x: -4,
                              transition: { duration: 0.2 }
                            }}
                    onClick={() => {
                      const newIndex = videos.findIndex(v => v.videoId === video.videoId)
                      setFeaturedIndex(newIndex)
                      // La vidéo se lancera automatiquement si la section est visible
                    }}
                    className="relative h-[72px] sm:h-[88px] w-[260px] min-w-[260px] sm:w-[300px] sm:min-w-[300px] md:min-w-[320px] lg:w-full lg:min-w-0 lg:h-[120px] xl:h-[131px] rounded-lg overflow-hidden group cursor-pointer flex-shrink-0 snap-start"
                  >
                    {/* Layout flex avec image à gauche ou fallback YouTube bloqué */}
                    <div className="relative z-10 h-full flex items-center gap-2 sm:gap-3 p-2 sm:p-3">
                      {/* Thumbnail vidéo à gauche */}
                      <div className="relative flex-shrink-0 w-[100px] sm:w-[120px] md:w-[140px] lg:w-[168px] h-full rounded-md sm:rounded-lg overflow-hidden bg-black">
                        <Image
                          src={video.thumbnail}
                          alt={t(`videos.${video.videoKey}.title`)}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-300"
                          sizes="(max-width: 640px) 100px, (max-width: 768px) 120px, (max-width: 1024px) 140px, 168px"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement
                            target.src = '/media/generique.jpg'
                          }}
                        />
                        <motion.div
                          className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                          initial={false}
                        >
                          <motion.div
                            initial={{ scale: 0 }}
                            whileHover={{ scale: 1.1 }}
                            className="w-10 h-10 rounded-full bg-[#E52621] flex items-center justify-center"
                          >
                            <Play size={16} className="text-white ml-0.5" fill="white" />
                          </motion.div>
                        </motion.div>
                        <div className="absolute bottom-1 right-1 bg-black/80 text-white text-[10px] px-1.5 py-0.5 rounded">
                          {video.duration}
                        </div>
                      </div>

                      {/* Content à droite */}
                      <div className="flex-1 flex flex-col justify-center min-w-0 pr-2">
                        <motion.h4
                          className="text-xs sm:text-sm font-semibold text-gray-900 mb-1 line-clamp-2 group-hover:text-[#E52621] transition-colors duration-300"
                          whileHover={{ x: 2 }}
                          transition={{ type: "spring", stiffness: 400, damping: 17 }}
                        >
                          {t(`videos.${video.videoKey}.title`)}
                        </motion.h4>

                        <div className="space-y-0.5">
                          <div className="flex items-center gap-1.5 text-gray-500 text-[10px] sm:text-xs">
                            <Eye size={10} />
                            <span>{video.views} {t('views')}</span>
                          </div>
                          <div className="text-gray-500 text-[9px] sm:text-[10px] line-clamp-1">
                            {t(`videos.${video.videoKey}.channel`)}
                          </div>
                          <div className="flex items-center gap-1 text-gray-400 text-[9px] sm:text-[10px]">
                            <Calendar size={8} />
                            <span>{t(`videos.${video.videoKey}.publishedDate`)}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                  </motion.div>
                        )
                      })}
                    </div>
                  ) : (
                      <div className="flex lg:flex-col flex-row gap-3 sm:gap-4 lg:gap-3 lg:space-y-0 lg:pr-1 pb-2">
                        {otherVideos.map((video, index) => {
                          return (
                          <motion.div
                            key={video.videoId}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ 
                              duration: 0.4,
                              delay: index * 0.05
                            }}
                            whileHover={{ 
                              scale: 1.01,
                              y: -2,
                              transition: { duration: 0.2 }
                            }}
                              onClick={() => {
                                const newIndex = videos.findIndex(v => v.videoId === video.videoId)
                                setFeaturedIndex(newIndex)
                                // La vidéo se lancera automatiquement si la section est visible
                              }}
                              className="relative h-[72px] sm:h-[88px] lg:h-[120px] xl:h-[131px] w-[260px] min-w-[260px] sm:w-[300px] sm:min-w-[300px] md:min-w-[320px] lg:w-full lg:min-w-0 group cursor-pointer flex-shrink-0 lg:flex-shrink hover:bg-gray-50 transition-colors duration-200 rounded-lg overflow-hidden"
                            >
                              {/* Layout flex avec image à gauche ou fallback YouTube bloqué */}
                              <div className="relative z-10 h-full flex items-center gap-2 sm:gap-3 p-2 sm:p-3 lg:p-3">
                                {/* Thumbnail vidéo à gauche */}
                                <div className="relative flex-shrink-0 w-[100px] sm:w-[120px] lg:w-[168px] h-full rounded-md sm:rounded-lg overflow-hidden bg-black">
                                  <Image
                                    src={video.thumbnail}
                                    alt={t(`videos.${video.videoKey}.title`)}
                                    fill
                                    onError={(e) => {
                                      const target = e.target as HTMLImageElement
                                      target.src = '/media/generique.jpg'
                                    }}
                                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                                    sizes="(max-width: 640px) 100px, (max-width: 768px) 120px, (max-width: 1024px) 140px, 168px"
                                  />
                                  <motion.div
                                    className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                    initial={false}
                                  >
                                    <motion.div
                                      initial={{ scale: 0 }}
                                      whileHover={{ scale: 1.1 }}
                                      className="w-10 h-10 rounded-full bg-[#E52621] flex items-center justify-center"
                                    >
                                      <Play size={16} className="text-white ml-0.5" fill="white" />
                                    </motion.div>
                                  </motion.div>
                                  <div className="absolute bottom-1 right-1 bg-black/80 text-white text-[10px] px-1.5 py-0.5 rounded">
                                    {video.duration}
                                  </div>
                                </div>

                                {/* Content à droite */}
                                <div className="flex-1 flex flex-col justify-center min-w-0 pr-2">
                                  <motion.h4
                                    className="text-xs sm:text-sm font-semibold text-gray-900 mb-1 line-clamp-2 group-hover:text-[#E52621] transition-colors duration-300"
                                    whileHover={{ x: 2 }}
                                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                                  >
                                    {t(`videos.${video.videoKey}.title`)}
                                  </motion.h4>

                                  {youtubeBlocked ? (
                                    <a
                                      href={`https://www.youtube.com/watch?v=${video.videoId}`}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs text-primary hover:underline mt-1"
                                      onClick={(e) => e.stopPropagation()}
                                    >
                                      <ExternalLink size={10} />
                                      {t('youtubeBlocked.watchLater')}
                                    </a>
                                  ) : (
                                    <div className="space-y-0.5">
                                      <div className="flex items-center gap-1.5 text-gray-500 text-[10px] sm:text-xs">
                                        <Eye size={10} />
                                        <span>{video.views} {t('views')}</span>
                                      </div>
                                      <div className="text-gray-500 text-[9px] sm:text-[10px] line-clamp-1">
                                        {t(`videos.${video.videoKey}.channel`)}
                                      </div>
                                      <div className="flex items-center gap-1 text-gray-400 text-[9px] sm:text-[10px]">
                                        <Calendar size={8} />
                                        <span>{t(`videos.${video.videoKey}.publishedDate`)}</span>
                                      </div>
                                    </div>
                                  )}
                                </div>
                              </div>
                            </motion.div>
                          )
                        })}
                      </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
