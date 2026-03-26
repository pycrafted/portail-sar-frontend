"use client"

import {
  Factory,
  Shield,
  FlaskConical,
  Droplet,
  Flame,
  Fuel,
  Plane,
  Truck,
  Building2,
  Ship,
  Anchor,
  FilePenLine as Pipeline,
  Warehouse,
  ArrowRight,
  Beaker,
  Zap,
  Thermometer,
  Gauge,
  Award,
  Leaf,
  Search,
  Eye,
  Lock,
  AlertTriangle,
  School,
  Home,
  Handshake,
} from "lucide-react"
import { motion, useScroll, useTransform } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { useTranslations, useLocale } from 'next-intl'
import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import SectionLabel from "@/components/section-label"

interface SecurityService {
  id: number
  key: string
  icon: typeof Shield
  color: string
}


function CircularServiceCard({
  service,
  index,
  t,
  daysWithoutAccident,
  inView,
}: {
  service: SecurityService
  index: number
  t: any
  daysWithoutAccident: number
  inView: boolean
}) {
  const description =
    service.key === 'service1'
      ? t(`security.services.${service.key}.description`, { count: daysWithoutAccident })
      : t(`security.services.${service.key}.description`)

  return (
    <motion.div
      className="bg-white border border-neutral-200 border-l-4 border-l-primary p-4 sm:p-5 transition-shadow duration-300 hover:shadow-md flex flex-col"
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
    >
      <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">
        {t(`security.services.${service.key}.title`)}
      </p>
      <div className="h-0.5 w-10 bg-primary/70 rounded-full mt-1 mb-3" aria-hidden />
      <p className="text-sm text-gray-600 leading-relaxed flex-1">
        {description}
      </p>
    </motion.div>
  )
}

export default function ActivitesPage() {
  const t = useTranslations('activites')
  const locale = useLocale()
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [ref2, inView2] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [ref3, inView3] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [ref4, inView4] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [ref5, inView5] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [hoveredRsePair, setHoveredRsePair] = useState<number | null>(null)
  const [daysWithoutAccident, setDaysWithoutAccident] = useState<number>(3269)

  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'
  useEffect(() => {
    fetch(`${API_URL}/api/safety/days-without-accident`)
      .then((res) => res.ok ? res.json() : Promise.reject())
      .then((data: { days_without_accident: number }) => setDaysWithoutAccident(data.days_without_accident))
      .catch(() => { /* garde 3269 par défaut */ })
  }, [])

  // Processus de raffinage - Étapes principales
  const refiningSteps = [
    {
      id: 1,
      icon: Ship,
      color: "from-blue-600 to-blue-800",
    },
    {
      id: 2,
      icon: Thermometer,
      color: "from-orange-500 to-red-600",
    },
    {
      id: 3,
      icon: Gauge,
      color: "from-purple-500 to-purple-700",
    },
    {
      id: 4,
      icon: Zap,
      color: "from-yellow-500 to-orange-500",
    },
    {
      id: 5,
      icon: Plane,
      color: "from-sky-500 to-blue-600",
    },
    {
      id: 6,
      icon: FlaskConical,
      color: "from-green-500 to-emerald-600",
    },
  ]

  // Produits finis
  const finalProducts = [
    {
      key: "butane",
      icon: Flame,
      color: "from-orange-500 to-red-500",
    },
    {
      key: "essenceSuper",
      icon: Fuel,
      color: "from-blue-500 to-cyan-500",
    },
    {
      key: "essencePirogue",
      icon: Ship,
      color: "from-cyan-500 to-blue-500",
    },
    {
      key: "kerosene",
      icon: Beaker,
      color: "from-purple-500 to-pink-500",
    },
    {
      key: "lampant",
      icon: Plane,
      color: "from-sky-500 to-blue-500",
    },
    {
      key: "gasoil",
      icon: Truck,
      color: "from-green-500 to-emerald-500",
    },
    {
      key: "diesel",
      icon: Gauge,
      color: "from-yellow-500 to-orange-500",
    },
    {
      key: "fuelOil",
      icon: Building2,
      color: "from-gray-600 to-gray-800",
    },
  ]

  // Services de Sécurité
  const securityServices = [
    {
      id: 1,
      key: "service1",
      icon: Shield,
      color: "from-red-500 to-red-700",
    },
    {
      id: 2,
      key: "service2",
      icon: Search,
      color: "from-orange-500 to-orange-700",
    },
    {
      id: 3,
      key: "service3",
      icon: Leaf,
      color: "from-green-500 to-emerald-600",
    },
    {
      id: 4,
      key: "service4",
      icon: Lock,
      color: "from-blue-500 to-blue-700",
    },
  ]

  return (
    <main className="pt-16 sm:pt-20 bg-white overflow-x-hidden">
      {/* Produits Finis – 8 produits de la SAR */}
      <section
        id="products"
        className="pt-4 sm:pt-6 md:pt-8 pb-4 sm:pb-6 md:pb-8 bg-white relative overflow-hidden scroll-mt-20 sm:scroll-mt-24"
        ref={ref2}
      >
        <div className="max-w-[98%] mx-auto px-3 sm:px-4 md:px-6 lg:px-6">
          <div className="max-w-[98%] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: -30 }}
              animate={inView2 ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
            >
              <SectionLabel title={t('finalProducts.sectionTitle')} size="small" variant="overline" />
            </motion.div>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 mt-6 sm:mt-8 md:mt-10">
          {/* Grille responsive : 1 colonne mobile, 2 en tablette, 4 en desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
            {finalProducts.map((product, index) => {
              return (
                <motion.div
                  key={product.key}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView2 ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="bg-white border border-neutral-200 border-l-4 border-l-primary p-4 sm:p-5 md:p-6 transition-shadow duration-300 hover:shadow-md"
                >
                  <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 leading-tight">
                    {t(`finalProducts.products.${product.key}.name`)}
                  </p>
                  <div className="h-0.5 w-10 bg-primary/70 rounded-full mt-2" aria-hidden />
                </motion.div>
              )
            })}
          </div>

        </div>
      </section>

      {/* Processus de Raffinage - Schéma Interactif */}
      <section
        id="refining"
        className="pt-4 sm:pt-6 md:pt-8 pb-4 sm:pb-6 md:pb-8 bg-slate-50 relative overflow-hidden scroll-mt-20 sm:scroll-mt-24"
        ref={ref}
      >

        {/* Titre avec animation d'entrée marquée */}
        <div className="max-w-[98%] mx-auto px-2 sm:px-4 lg:px-6">
          <div className="max-w-[98%] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: -30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
            >
              <SectionLabel title={t('refiningProcess.sectionTitle')} size="small" variant="overline" />
            </motion.div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 mt-8 sm:mt-10 md:mt-12 lg:mt-16">
          {/* Schéma visuel du processus */}
          <div className="relative">
            {/* Étapes du processus */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10 relative z-10">
              {refiningSteps.map((step, index) => {
                return (
                  <motion.div
                    key={step.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="bg-white border border-neutral-200 border-l-4 border-l-primary p-4 sm:p-6 transition-shadow duration-300 hover:shadow-md flex flex-col"
                  >
                    <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">
                      {t('refiningProcess.step')} {step.id}
                    </p>
                    <div className="h-0.5 w-10 bg-primary/70 rounded-full mt-1 mb-3" aria-hidden />
                    <p className="font-bold text-gray-900 mb-3">
                      {t(`refiningProcess.steps.step${step.id}.title`)}
                    </p>
                    <p className="text-sm text-gray-600 leading-relaxed flex-1">
                      {t(`refiningProcess.steps.step${step.id}.description`)}
                    </p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Sécurité */}
      <section
        id="safety"
        className="pt-4 sm:pt-6 md:pt-8 pb-4 sm:pb-6 md:pb-8 bg-white relative overflow-hidden scroll-mt-20 sm:scroll-mt-24"
        ref={ref3}
      >
        {/* Titre avec animation d'entrée marquée */}
        <div className="max-w-[98%] mx-auto px-2 sm:px-4 lg:px-6">
          <div className="max-w-[98%] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: -30 }}
              animate={inView3 ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
            >
              <SectionLabel title={t('security.sectionTitle')} size="small" variant="overline" />
            </motion.div>
          </div>
        </div>

        {/* Image à gauche avec carte jours sans accident + Services à droite */}
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 mt-8 sm:mt-10 md:mt-12">
          <div className="grid md:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center">
            {/* Image à gauche avec carte intégrée */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={inView3 ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="relative h-[300px] sm:h-[360px] md:h-[420px] lg:h-[480px] overflow-hidden shadow-2xl border-4 border-primary">
                <Image
                  src="/secu.png"
                  alt="Sécurité SAR"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                
                {/* Carte jours sans accident intégrée dans l'image */}
                <div className="absolute bottom-6 left-6 right-6">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView3 ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.3 }}
                  >
                    <div className="bg-white/10 backdrop-blur-md border border-white/20 px-5 py-4 inline-flex flex-col gap-1">
                      <span className="text-4xl font-bold text-white drop-shadow-lg leading-none">{daysWithoutAccident}</span>
                      <span className="text-xs font-semibold uppercase tracking-widest text-white/80">{t('security.accidentFreeDays.label')}</span>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>

            {/* Services à droite */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={inView3 ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col justify-center"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {securityServices.map((service, index) => (
                  <CircularServiceCard
                    key={service.id}
                    service={service}
                    index={index}
                    t={t}
                    daysWithoutAccident={daysWithoutAccident}
                    inView={inView3}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </div>

      </section>

      {/* Laboratoire */}
      <section
        id="laboratory"
        className="pt-4 sm:pt-6 md:pt-8 pb-4 sm:pb-6 md:pb-8 bg-slate-50 relative overflow-hidden"
        ref={ref5}
      >
        {/* Titre avec animation d'entrée marquée */}
        <div className="max-w-[98%] mx-auto px-3 sm:px-4 md:px-6 lg:px-6">
          <div className="max-w-[98%] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: -30 }}
              animate={inView5 ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
            >
              <SectionLabel title={t('laboratory.sectionTitle')} size="small" variant="overline" />
            </motion.div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 mt-8 sm:mt-10 md:mt-12 lg:mt-16">
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {/* Card principale - Présentation */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView5 ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="flex flex-col"
            >
              <div className="bg-white border border-neutral-200 border-l-4 border-l-primary p-5 sm:p-6 transition-shadow duration-300 hover:shadow-md flex-1">
                <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">
                  {t('laboratory.title')}
                </p>
                <div className="h-0.5 w-10 bg-primary/70 rounded-full mt-1 mb-3" aria-hidden />
                <p className="text-sm font-semibold text-gray-800 mb-3">
                  {t('laboratory.accreditation')}
                </p>
                <div className="space-y-3">
                  <p className="text-sm text-neutral-600 leading-relaxed">{t('laboratory.description1')}</p>
                  <p className="text-sm text-neutral-600 leading-relaxed">{t('laboratory.description2')}</p>
                  <p className="text-sm text-neutral-600 leading-relaxed">{t('laboratory.description3')}</p>
                </div>
              </div>
            </motion.div>

            {/* Section Services Externes */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView5 ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="flex flex-col"
            >
              <div className="bg-white border border-neutral-200 border-l-4 border-l-primary p-5 sm:p-6 transition-shadow duration-300 hover:shadow-md flex-1">
                <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">
                  {t('laboratory.externalServices.subtitle')}
                </p>
                <div className="h-0.5 w-10 bg-primary/70 rounded-full mt-1 mb-3" aria-hidden />
                <p className="font-bold text-gray-900 mb-3">
                  {t('laboratory.externalServices.title')}
                </p>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  {t('laboratory.externalServices.description')}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* RSE */}
      <section className="pt-4 sm:pt-6 md:pt-8 pb-4 sm:pb-6 md:pb-8 bg-white relative overflow-hidden">
        {/* Titre avec animation d'entrée marquée */}
        <div className="max-w-[98%] mx-auto px-3 sm:px-4 md:px-6 lg:px-6">
          <div className="max-w-[98%] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: -30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
            >
              <SectionLabel title={t('rse.sectionTitle')} size="small" variant="overline" />
            </motion.div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 mt-8 sm:mt-10 md:mt-12 lg:mt-16">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { key: "skills" },
              { key: "health" },
              { key: "environment" },
              { key: "social" }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
                className="bg-white border border-neutral-200 border-l-4 border-l-primary p-5 sm:p-6 transition-shadow duration-300 hover:shadow-md flex flex-col"
              >
                <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">
                  {t(`rse.${item.key}.title`)}
                </p>
                <div className="h-0.5 w-10 bg-primary/70 rounded-full mt-1 mb-3" aria-hidden />
                <p className="text-sm text-neutral-600 leading-relaxed flex-1">
                  {t(`rse.${item.key}.description`)}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
