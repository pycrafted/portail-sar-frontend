"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { useTranslations } from "next-intl"
import { Play } from "lucide-react"
import SectionLabel from "./section-label"

const videos = [
  { videoKey: "video1", duration: "8:45",  videoId: "QOTPxn9Wg-A" },
  { videoKey: "video2", duration: "5:32",  videoId: "KXhNSOKrjiE" },
  { videoKey: "video4", duration: "6:45",  videoId: "IqWLkMQxZiI" },
  { videoKey: "video5", duration: "5:20",  videoId: "5fyKXeZmoUk" },
  { videoKey: "video6", duration: "4:50",  videoId: "fxeaFBfZGHw" },
]

export default function InstitutionalVideo() {
  const t = useTranslations("institutionalVideo")
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 })
  const [activeIndex, setActiveIndex] = useState(0)

  const active = videos[activeIndex]

  return (
    <section ref={ref} className="pt-8 sm:pt-10 md:pt-12 pb-14 sm:pb-16 md:pb-20 bg-white overflow-hidden">
      {/* Label */}
      <div className="px-3 sm:px-4 lg:px-6">
        <div className="max-w-[98%] mx-auto">
          <SectionLabel title={t("sectionTitle")} size="small" variant="overline" />
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="flex flex-col lg:flex-row gap-5 items-center"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* ── Colonne player ──────────────────────────────────────────── */}
          <div className="flex-1 min-w-0 flex flex-col">
            {/* Titre + durée AU-DESSUS du player */}
            <div className="mb-3 flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-primary mb-1">
                  En lecture
                </p>
                <h3 className="text-base sm:text-lg font-bold text-gray-900 leading-snug line-clamp-2">
                  {t(`videos.${active.videoKey}.title`)}
                </h3>
              </div>
            </div>

            {/* Player */}
            <div className="overflow-hidden shadow-[0_8px_40px_rgba(15,23,42,0.12)] border border-gray-100 flex-1">
              <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                <iframe
                  key={active.videoId}
                  src={`https://www.youtube.com/embed/${active.videoId}?autoplay=1&mute=1&loop=1&playlist=${active.videoId}&rel=0&modestbranding=1`}
                  className="absolute inset-0 w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  style={{ border: "none" }}
                  title={t(`videos.${active.videoKey}.title`)}
                />
              </div>
            </div>
          </div>

          {/* ── Colonne liens ────────────────────────────────────────────── */}
          <div className="lg:w-60 xl:w-64 flex-shrink-0 flex flex-col">
            {/* En-tête de la liste */}
            <div className="mb-3">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-gray-400">
                Playlist
              </p>
            </div>

            <div className="flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-visible flex-1">
              {videos.map((video, index) => {
                const isActive = index === activeIndex
                return (
                  <motion.button
                    key={video.videoId}
                    onClick={() => setActiveIndex(index)}
                    initial={{ opacity: 0, x: 12 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.15 + index * 0.07 }}
                    className={`group relative flex items-start gap-3 px-3 py-3 text-left transition-all duration-200 flex-shrink-0 lg:flex-shrink w-56 lg:w-auto ${
                      isActive ? "bg-gray-100" : "bg-gray-100"
                    }`}
                  >
                    {/* Accent barre gauche */}
                    <div className={`absolute left-0 top-3 bottom-3 w-[3px] rounded-full transition-all duration-200 ${
                      isActive ? "bg-primary" : "bg-gray-200"
                    }`} />

                    {/* Icône play */}
                    <div className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center mt-0.5 transition-all duration-200 ${
                      isActive ? "bg-primary" : "bg-gray-200"
                    }`}>
                      <Play className={`w-3 h-3 ml-0.5 ${isActive ? "text-white" : "text-gray-500"}`} fill="currentColor" />
                    </div>

                    {/* Texte */}
                    <div className="min-w-0 flex-1">
                      <p className={`text-xs font-semibold leading-snug line-clamp-2 transition-colors ${
                        isActive ? "text-gray-900" : "text-gray-600"
                      }`}>
                        {t(`videos.${video.videoKey}.title`)}
                      </p>
                      <div className="flex items-center gap-1 mt-1">
                        <span className="text-[10px] text-gray-400 font-mono">{video.duration}</span>
                      </div>
                    </div>
                  </motion.button>
                )
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
