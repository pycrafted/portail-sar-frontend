"use client"

import { Calendar, ChevronLeft, ChevronRight, Flame } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { useState, useEffect } from "react"
import { useTranslations } from 'next-intl'
import { Button } from "@/components/ui/button"
import SectionLabel from "@/components/section-label"

interface TimelineEvent {
  year: string
  eventKey: string
}

export default function Timeline() {
  const t = useTranslations('timeline')
  const [ref, inView] = useInView({ triggerOnce: false, threshold: 0.1 })
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const [itemsPerView, setItemsPerView] = useState(3) // Initialiser à 3 pour desktop

  const events: TimelineEvent[] = [
    { year: "1961", eventKey: "1961" },
    { year: "1963", eventKey: "1963" },
    { year: "1964", eventKey: "1964" },
    { year: "1983", eventKey: "1983" },
    { year: "2004", eventKey: "2004" },
    { year: "2009", eventKey: "2009" },
    { year: "2016", eventKey: "2016" },
    { year: "2022", eventKey: "2022" },
    { year: "2025", eventKey: "2025" },
    { year: "2028", eventKey: "2028" },
    { year: "2030", eventKey: "2030" },
  ]

  // Responsive itemsPerView: 2 sur mobile, 3 sur desktop
  useEffect(() => {
    const updateItemsPerView = () => {
      if (window.innerWidth < 1280) {
        setItemsPerView(2) // Mobile / tablette / petit desktop (< xl): 2 cards
      } else {
        setItemsPerView(3) // Grand desktop (xl+, ≥ 1280px): 3 cards
      }
    }
    
    updateItemsPerView()
    window.addEventListener('resize', updateItemsPerView)
    return () => window.removeEventListener('resize', updateItemsPerView)
  }, [])

  const totalSlides = Math.ceil(events.length / itemsPerView)

  useEffect(() => {
    if (!isAutoPlaying || !inView) return

    const interval = setInterval(() => {
      setDirection(1)
      setCurrentIndex((prev) => (prev + 1) % totalSlides)
    }, 6000) // 6 secondes pour ralentir le carousel

    return () => clearInterval(interval)
  }, [isAutoPlaying, inView, totalSlides])

  const nextSlide = () => {
    setDirection(1)
    setCurrentIndex((prev) => (prev + 1) % totalSlides)
    setIsAutoPlaying(false)
    // Reprendre l'auto-play après 6 secondes
    setTimeout(() => setIsAutoPlaying(true), 6000)
  }

  const prevSlide = () => {
    setDirection(-1)
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides)
    setIsAutoPlaying(false)
    // Reprendre l'auto-play après 6 secondes
    setTimeout(() => setIsAutoPlaying(true), 6000)
  }

  const goToSlide = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1)
    setCurrentIndex(index)
    setIsAutoPlaying(false)
  }

  const visibleEvents = events.slice(currentIndex * itemsPerView, (currentIndex + 1) * itemsPerView)

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  }

  return (
    <section className="pt-8 sm:pt-12 md:pt-16 pb-6 sm:pb-8 bg-white overflow-hidden relative" ref={ref}>
      {/* Image de fond */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/histoire_background.jpeg')",
        }}
      />
      {/* Overlay rouge pour teinter l'image */}
      <div className="absolute inset-0 bg-red-500/25" />

      <div className="px-2 sm:px-4 lg:px-6 relative z-10">
        <div className="max-w-[98%] mx-auto">
          <SectionLabel title={t('title')} size="small" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 sm:mt-12 md:mt-16 relative z-10">
        <div 
          className="relative"
          onMouseEnter={() => {
            if (window.innerWidth >= 1280) {
              setIsAutoPlaying(false)
            }
          }}
          onMouseLeave={() => {
            if (window.innerWidth >= 1280) {
              setIsAutoPlaying(true)
            }
          }}
        >
          {/* Main Timeline Container */}
          <div className="relative py-8 min-h-[500px]">

            {/* Carousel Container */}
            <div className="relative overflow-visible pt-4 pb-4">
              <AnimatePresence initial={false} custom={direction} mode="wait">
                <motion.div
                  key={currentIndex}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    x: { type: "spring", stiffness: 300, damping: 30 },
                    opacity: { duration: 0.2 },
                  }}
                  className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-6 xl:gap-8"
                >
                  {visibleEvents.slice(0, 3).map((event, index) => {
                    const globalIndex = currentIndex * itemsPerView + index
                    const isEven = index % 2 === 0

                    return (
                      <motion.div
                        key={`${currentIndex}-${index}`}
                        className="relative"
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.15, duration: 0.6 }}
                      >
                        {/* Connection Line - Hidden on mobile */}
                        <motion.div
                          className={`hidden sm:block absolute left-1/2 -translate-x-1/2 w-0.5 ${
                            isEven 
                              ? "top-0 h-24 sm:h-32 md:h-36" 
                              : "bottom-0 h-24 sm:h-32 md:h-36"
                          } bg-gradient-to-b from-white via-white/80 to-transparent`}
                          initial={{ scaleY: 0 }}
                          animate={{ scaleY: 1 }}
                          transition={{ delay: index * 0.15 + 0.3, duration: 0.5 }}
                          style={{ transformOrigin: isEven ? "top" : "bottom" }}
                        />

                        {/* Year Badge */}
                        <motion.div
                          className={`absolute left-1/2 -translate-x-1/2 ${
                            isEven ? "-top-10 sm:-top-10 md:-top-12" : "-bottom-10 sm:-bottom-10 md:-bottom-12"
                          } z-20`}
                          initial={{ scale: 0, rotate: -180 }}
                          animate={{ scale: 1, rotate: 0 }}
                          transition={{ delay: index * 0.15 + 0.5, type: "spring", stiffness: 200 }}
                        >
                          <div className="relative">
                            <div className="w-16 h-16 sm:w-18 sm:h-18 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-accent to-accent/80 border-2 sm:border-4 border-white shadow-2xl flex items-center justify-center backdrop-blur-sm">
                              <span className="text-white font-bold text-xs sm:text-sm">{event.year}</span>
                            </div>
                            <motion.div
                              className="absolute inset-0 rounded-full bg-accent/30"
                              animate={{
                                scale: [1, 1.4, 1],
                                opacity: [0.5, 0, 0.5],
                              }}
                              transition={{
                                duration: 3,
                                repeat: Number.POSITIVE_INFINITY,
                                ease: "easeInOut",
                              }}
                            />
                          </div>
                        </motion.div>

                        {/* Event Card */}
                        <motion.div
                          className={`bg-white border border-gray-200 rounded-xl sm:rounded-2xl p-3 sm:p-6 md:p-8 shadow-lg hover:shadow-2xl transition-all duration-500 group relative overflow-hidden ${
                            isEven 
                              ? "mt-10 mb-4 sm:mt-20 md:mt-24 sm:mb-0" 
                              : "mt-4 mb-10 sm:mt-0 md:mt-0 sm:mb-20 md:mb-24"
                          }`}
                          whileHover={{ y: -8, scale: 1.02 }}
                        >
                          {/* Accent Top Border */}
                          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent via-accent/80 to-accent" />

                          {/* Decorative Corner */}
                          <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Flame className="w-8 h-8 text-accent" />
                          </div>

                          {/* Content */}
                          <div className="relative z-10">
                            <div className="flex items-start gap-3 sm:gap-4 mb-4 sm:mb-6">
                              <motion.div
                                className="p-2 sm:p-3 bg-gradient-to-br from-accent/10 to-accent/5 rounded-lg sm:rounded-xl border border-accent/20 flex-shrink-0"
                                whileHover={{ rotate: 360, scale: 1.1 }}
                                transition={{ duration: 0.5 }}
                              >
                                <Calendar className="text-accent" size={20} />
                              </motion.div>
                              <div className="flex-1">
                                <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-900 mb-2 group-hover:text-accent transition-colors duration-300">
                                  {t(`events.${event.eventKey}.title`)}
                                </h3>
                              </div>
                            </div>

                            <p className="text-gray-600 leading-relaxed text-xs sm:text-sm">
                              {t(`events.${event.eventKey}.description`)}
                            </p>

                            {/* Bottom Accent Line */}
                            <motion.div
                              className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-accent/50 to-transparent"
                              initial={{ scaleX: 0 }}
                              whileInView={{ scaleX: 1 }}
                              transition={{ delay: 0.5, duration: 0.6 }}
                            />
                          </div>

                          {/* Hover Gradient Overlay */}
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                            initial={false}
                          />
                        </motion.div>
                      </motion.div>
                    )
                  })}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Flèches desktop : masquées en dessous de xl */}
            <div className="absolute inset-0 hidden xl:block pointer-events-none">
              <Button
                variant="ghost"
                size="icon"
                className="pointer-events-auto absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 md:-translate-x-16 lg:-translate-x-20 xl:-translate-x-24 w-12 h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 rounded-full bg-white shadow-2xl border-2 border-gray-200 hover:bg-accent hover:text-white hover:border-accent transition-all duration-300 z-30 group"
                onClick={prevSlide}
                aria-label="Précédent"
              >
                <ChevronLeft className="h-6 w-6 md:h-7 md:w-7 lg:h-8 lg:w-8 group-hover:scale-110 transition-transform" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="pointer-events-auto absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 md:translate-x-16 lg:translate-x-20 xl:translate-x-24 w-12 h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 rounded-full bg-white shadow-2xl border-2 border-gray-200 hover:bg-accent hover:text-white hover:border-accent transition-all duration-300 z-30 group"
                onClick={nextSlide}
                aria-label="Suivant"
              >
                <ChevronRight className="h-6 w-6 md:h-7 md:w-7 lg:h-8 lg:w-8 group-hover:scale-110 transition-transform" />
              </Button>
            </div>

            {/* Navigation mobile/tablette/1024 : visible en dessous de xl */}
            <div className="flex xl:hidden justify-center gap-4 mt-12 mb-4">
              <Button
                variant="ghost"
                size="icon"
                className="w-10 h-10 rounded-full bg-white shadow-xl border border-gray-200 hover:bg-accent hover:text-white hover:border-accent transition-all duration-300"
                onClick={prevSlide}
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="w-10 h-10 rounded-full bg-white shadow-xl border border-gray-200 hover:bg-accent hover:text-white hover:border-accent transition-all duration-300"
                onClick={nextSlide}
              >
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
