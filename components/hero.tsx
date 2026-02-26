"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { useTranslations } from "next-intl"
import StatsBanner from "@/components/stats-banner"
import { useLoading } from "@/components/loading-context"

const DEFAULT_IMAGES = [
  "/bateau.jpg",
  "/1.jpeg",
  "/2.jpeg",
  "/3.jpeg",
  "/4.png",
]

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://10.113.245.36:8000'

function AnimatedCounter({ end, duration = 2, suffix = "" }: { end: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 })

  useEffect(() => {
    if (!inView) return
    let startTime: number
    let animationFrame: number

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / (duration * 1000), 1)

      setCount(Math.floor(progress * end))

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrame)
  }, [end, duration, inView])

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  )
}

interface ParticleConfig {
  width: number
  height: number
  initialX: number
  initialY: number
  animateY: number
  animateX: number
  scale: number
  duration: number
  background: string
}

interface HeroProps {
  latestNews: { title: string }[]
  loadingNews: boolean
}

export default function Hero({ latestNews, loadingNews }: HeroProps) {
  const { isLoaded } = useLoading()
  const tStats = useTranslations("statsBanner")
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [particles, setParticles] = useState<ParticleConfig[]>([])
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [backgroundImages, setBackgroundImages] = useState<string[]>(DEFAULT_IMAGES)

  // Charger les images depuis le backend ; fallback sur les images par défaut si vide
  useEffect(() => {
    fetch(`${API_URL}/api/hero-images`)
      .then((res) => res.json())
      .then((data: { id: number; url: string }[]) => {
        if (Array.isArray(data) && data.length > 0) {
          setBackgroundImages(data.map((img) => img.url))
          setCurrentImageIndex(0)
        }
      })
      .catch(() => {
        // Garde les images par défaut
      })
  }, [])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      })
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  // Carousel automatique avec transition tranche par tranche
  useEffect(() => {
    const total = backgroundImages.length
    const interval = setInterval(() => {
      setIsTransitioning(true)
      setTimeout(() => {
        setCurrentImageIndex((prev) => (prev + 1) % total)
        setIsTransitioning(false)
      }, 100)
    }, 7000) // Change d'image toutes les 7 secondes

    return () => clearInterval(interval)
  }, [backgroundImages.length])

  useEffect(() => {
    // Générer les valeurs aléatoires uniquement côté client
    const width = typeof window !== "undefined" ? window.innerWidth : 1000
    const height = typeof window !== "undefined" ? window.innerHeight : 1000

    const newParticles: ParticleConfig[] = Array.from({ length: 30 }, (_, i) => ({
      width: Math.random() * 4 + 2,
      height: Math.random() * 4 + 2,
      initialX: Math.random() * width,
      initialY: Math.random() * height,
      animateY: Math.random() * height,
      animateX: Math.random() * width,
      scale: Math.random() + 0.5,
      duration: Math.random() * 10 + 10,
      background: i % 3 === 0 ? "rgba(229, 38, 33, 0.3)" : "rgba(255, 255, 255, 0.2)",
    }))

    setParticles(newParticles)
  }, [])

  return (
    <section className={`relative min-h-[65vh] sm:min-h-[50vh] md:min-h-[55vh] lg:min-h-[calc(60vh+80px)] flex items-center justify-start overflow-hidden ${isLoaded ? 'bg-gradient-to-br from-primary via-primary/95 to-primary/90' : 'bg-black'}`}>
      {/* Background carousel avec transition tranche par tranche */}
      {isLoaded && (
      <div className="absolute left-0 right-0 bottom-0 z-0 top-[92px] sm:top-[100px] md:top-[116px] lg:top-[100px]">
        {/* Image précédente qui reste visible jusqu'à ce que les tranches la remplacent */}
        {backgroundImages.map((image, index) => {
          const prevIndex = currentImageIndex === 0 
            ? backgroundImages.length - 1 
            : currentImageIndex - 1
          if (index !== prevIndex) return null
          
          return (
            <div
              key={`prev-${image}-${prevIndex}`}
              className="absolute inset-0"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image}
                alt="Raffinerie SAR"
                loading="eager"
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center 50%',
                }}
              />
            </div>
          )
        })}
        
        {/* Nouvelle image qui se révèle tranche par tranche (puzzle progressif) */}
        {backgroundImages.map((image, index) => {
          if (index !== currentImageIndex) return null
          
          // Créer 5 bandes verticales collées pour former le puzzle de l'image
          const numberOfStrips = 5
          
          return (
            <div
              key={`${image}-${currentImageIndex}`}
              className="absolute inset-0"
            >
              {/* Tranches de l'image qui se révèlent progressivement de gauche à droite */}
              <div className="absolute inset-0">
                {Array.from({ length: numberOfStrips }).map((_, stripIndex) => {
                  // Chaque tranche fait exactement 20% de la largeur (100% / 5) + 1px
                  const stripWidthPercent = 100 / numberOfStrips // 20%
                  const stripLeftPercent = stripIndex * stripWidthPercent // 0%, 20%, 40%, 60%, 80%
                  // Délai progressif : la première tranche (gauche) commence en premier, puis les suivantes
                  const delay = stripIndex * 0.15 // Ralenti pour une transition plus douce
                  
                  return (
                    <motion.div
                      key={stripIndex}
                      className="absolute top-0 bottom-0 overflow-hidden"
                      style={{
                        left: `${stripLeftPercent}%`,
                        width: `calc(${stripWidthPercent}% + 1px)`,
                      }}
                      initial={{
                        clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)", // Caché à gauche
                      }}
                      animate={{
                        clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)", // Révélé complètement
                      }}
                      transition={{
                        duration: 0.8, // Durée plus longue pour ralentir
                        delay: delay, // Délai progressif de gauche à droite
                        ease: [0.25, 0.46, 0.45, 0.94],
                      }}
                    >
                      <div
                        className="absolute inset-0"
                        style={{
                          width: `${100 * numberOfStrips}%`, // Largeur totale = 500% pour 5 tranches
                          left: `-${stripLeftPercent * numberOfStrips}%`, // Décaler pour afficher la bonne portion
                        }}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={image}
                          alt={`Raffinerie SAR - Image ${index + 1}`}
                          loading="eager"
                          style={{
                            position: 'absolute',
                            inset: 0,
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            objectPosition: 'center 50%',
                          }}
                        />
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </div>
          )
        })}
        
        {/* Overlay for text readability - très léger */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-primary/10 to-primary/20" />
      </div>
      )}

      {/* Card certificat supprimée à la demande */}

      {/* Indicateurs de progression du carousel (points en bas au centre) */}
      {isLoaded && (
        <div className="absolute bottom-3 sm:bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-10 flex gap-1.5 sm:gap-2">
          {backgroundImages.map((_, index) => (
            <motion.button
              key={index}
              className={`h-1.5 sm:h-2 rounded-full transition-all ${
                index === currentImageIndex 
                  ? "w-6 sm:w-8 bg-white" 
                  : "w-1.5 sm:w-2 bg-white/40 hover:bg-white/60"
              }`}
              onClick={() => {
                setIsTransitioning(true)
                setTimeout(() => {
                  setCurrentImageIndex(index)
                  setIsTransitioning(false)
                }, 100)
              }}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
            >
              {index === currentImageIndex && (
                <motion.div
                  className="h-full bg-white rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 5, ease: "linear" }}
                />
              )}
            </motion.button>
          ))}
        </div>
      )}


      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((particle, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: particle.width,
              height: particle.height,
              background: particle.background,
            }}
            initial={{
              x: particle.initialX,
              y: particle.initialY,
            }}
            animate={{
              y: [null, particle.animateY],
              x: [null, particle.animateX],
              scale: [1, particle.scale, 1],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: particle.duration,
              repeat: Number.POSITIVE_INFINITY,
              repeatType: "reverse",
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Bande \"Actus SAR\" intégrée au hero, en bas, pleine largeur */}
      {isLoaded && (
        <div className="absolute bottom-0 left-0 right-0 z-10 pointer-events-none">
          <div className="bg-[#1e3a5f]/40 text-white pointer-events-auto overflow-hidden">
            {loadingNews ? (
              <div className="py-2 sm:py-3 md:py-4 text-center">
                <p className="text-white/80 text-xs sm:text-sm">
                  {tStats("loadingNews")}
                </p>
              </div>
            ) : latestNews.length > 0 ? (
              <StatsBanner
                news={latestNews}
                speed={40}
                direction="right"
              />
            ) : null}
          </div>
        </div>
      )}

    </section>
  )
}
