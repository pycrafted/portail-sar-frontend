"use client"

import type React from "react"

import { Factory, Shield, FlaskConical, Droplet } from "lucide-react"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { useTranslations, useLocale } from 'next-intl'
import SectionLabel from "@/components/section-label"
import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"

interface Activity {
  icon: typeof Factory
  titleKey: string
  descriptionKey: string
  statsKey: string
  color: string
  bgColor: string
  image: string
  sectionId: string
}

function CircularActivityCard({ activity, index, t, locale, daysWithoutAccident }: { activity: Activity; index: number; t: any; locale: string; daysWithoutAccident?: number }) {
  const [isHovered, setIsHovered] = useState(false)
  const Icon = activity.icon

  return (
    <Link 
      href={`/${locale}/activites#${activity.sectionId}`}
      className="flex flex-col items-center"
    >
      <motion.div
        className="flex flex-col items-center w-full cursor-pointer"
        initial={{ opacity: 0, scale: 0.5, y: 50, rotateY: -15 }}
        whileInView={{ opacity: 1, scale: 1, y: 0, rotateY: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 2, delay: index * 0.3, type: "spring", bounce: 0.08 }}
        whileHover={{ y: -8 }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
      <motion.div
        className="relative w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 mb-4 sm:mb-6 group"
        whileHover={{ scale: 1.1, rotate: 5 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        <div className="absolute inset-0 rounded-full bg-white border-2 sm:border-3 md:border-4 border-primary shadow-xl group-hover:border-accent transition-all duration-300" />

        <div className={`absolute inset-4 rounded-full ${activity.bgColor} overflow-hidden shadow-2xl group-hover:shadow-[0_0_30px_rgba(229,38,33,0.5)] transition-all duration-500`}>
          {activity.image ? (
            <>
              <div className="absolute inset-0 opacity-20 z-0"
                style={{
                  background: `radial-gradient(circle at center, transparent 0%, rgba(255,255,255,0.3) 100%)`,
                }}
              />
              <motion.div 
                className="absolute inset-0 rounded-full overflow-hidden z-10"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.3 }}
              >
                <Image
                  src={activity.image}
                  alt={t(activity.titleKey)}
                  fill
                  className="object-cover rounded-full group-hover:brightness-110 transition-all duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </motion.div>
            </>
          ) : (
            <>
              <motion.div
                className="absolute inset-0 opacity-30"
                style={{
                  background: `radial-gradient(circle at center, transparent 0%, rgba(255,255,255,0.3) 100%)`,
                }}
                animate={{
                  scale: isHovered ? [1, 1.2, 1] : 1,
                }}
                transition={{
                  duration: 2,
                  repeat: Number.POSITIVE_INFINITY,
                }}
              />
              <motion.div 
                className="relative z-10 flex items-center justify-center w-full h-full"
                whileHover={{ rotate: 360, scale: 1.2 }}
                transition={{ duration: 0.6 }}
              >
                <Icon className="text-white w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 drop-shadow-lg" strokeWidth={1.5} />
              </motion.div>
            </>
          )}

        </div>
      </motion.div>

      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.15 + 0.2 }}
      >
        <motion.h3 
          className="text-lg sm:text-xl md:text-2xl font-bold mb-2 relative inline-block group-hover:text-primary transition-colors duration-300"
          whileHover={{ scale: 1.05 }}
        >
          {t(activity.titleKey)}
          <motion.div
            className={`absolute -bottom-1 left-0 right-0 h-0.5 sm:h-1 bg-gradient-to-r ${activity.color} rounded-full`}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15 + 0.4, duration: 0.6 }}
            whileHover={{ scaleX: 1.2, height: "4px" }}
          />
        </motion.h3>
      </motion.div>

      <motion.div
        className="text-center max-w-xs mt-3 sm:mt-4"
        initial={{ opacity: 0, height: 0, y: -10 }}
        animate={{
          opacity: isHovered ? 1 : 0,
          height: isHovered ? "auto" : 0,
          y: isHovered ? 0 : -10,
        }}
        transition={{ duration: 1.4, ease: "easeOut" }}
      >
        <motion.p 
          className="text-muted-foreground text-xs sm:text-sm leading-relaxed px-2"
          whileHover={{ color: "var(--primary)" }}
        >
          {activity.descriptionKey === "safety.description" && daysWithoutAccident != null
            ? t(activity.descriptionKey, { count: daysWithoutAccident })
            : t(activity.descriptionKey)}
        </motion.p>
      </motion.div>
      </motion.div>
    </Link>
  )
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

export default function ActivitiesGrid() {
  const t = useTranslations('activities')
  const locale = useLocale()
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [daysWithoutAccident, setDaysWithoutAccident] = useState<number>(3269)

  useEffect(() => {
    fetch(`${API_URL}/api/safety/days-without-accident`)
      .then((res) => res.ok ? res.json() : Promise.reject())
      .then((data: { days_without_accident: number }) => setDaysWithoutAccident(data.days_without_accident))
      .catch(() => { /* garde 3269 par défaut */ })
  }, [])

  const activities: Activity[] = [
    {
      icon: Factory,
      titleKey: "refining.title",
      descriptionKey: "refining.description",
      statsKey: "refining.stats",
      color: "from-[#E52621] to-[#ff4d47]",
      bgColor: "bg-[#E52621]",
      image: "/rafinage.jpeg",
      sectionId: "refining",
    },
    {
      icon: Shield,
      titleKey: "safety.title",
      descriptionKey: "safety.description",
      statsKey: "safety.stats",
      color: "from-[#1D1D1B] to-[#4a4a48]",
      bgColor: "bg-[#1D1D1B]",
      image: "/secu.png",
      sectionId: "safety",
    },
    {
      icon: FlaskConical,
      titleKey: "laboratory.title",
      descriptionKey: "laboratory.description",
      statsKey: "laboratory.stats",
      color: "from-[#E52621] to-[#c41e1a]",
      bgColor: "bg-[#E52621]",
      image: "/labo.jpg",
      sectionId: "laboratory",
    },
    {
      icon: Droplet,
      titleKey: "products.title",
      descriptionKey: "products.description",
      statsKey: "products.stats",
      color: "from-[#ff4d47] to-[#E52621]",
      bgColor: "bg-[#ff4d47]",
      image: "/produit-illustration.jpeg",
      sectionId: "products",
    },
  ]

  return (
    <section className="pt-12 pb-12 bg-white overflow-hidden relative">
      <motion.div
        className="absolute top-0 left-0 w-72 h-72 bg-accent/5 rounded-full blur-3xl"
        animate={{
          x: [0, 100, 0],
          y: [0, 50, 0],
        }}
        transition={{
          duration: 20,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 bg-primary/5 rounded-full blur-3xl"
        animate={{
          x: [0, -100, 0],
          y: [0, -50, 0],
        }}
        transition={{
          duration: 15,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
      />

      <div className="px-2 sm:px-4 lg:px-6">
        <div className="max-w-[98%] mx-auto relative z-10">
          <SectionLabel title={t('title')} size="small" />
        </div>
      </div>
      <div className="w-full px-2 sm:px-4 lg:px-6 relative z-10">
        <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 md:gap-12 mt-8 sm:mt-12 md:mt-16">
          {activities.map((activity, index) => (
            <CircularActivityCard key={index} activity={activity} index={index} t={t} locale={locale} daysWithoutAccident={daysWithoutAccident} />
          ))}
        </div>
      </div>
    </section>
  )
}
