"use client"

import React from "react"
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
  Users,
  Search,
  Eye,
  Lock,
  AlertTriangle,
  Heart,
  School,
  Home,
  Handshake,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { motion, useScroll, useTransform } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { useTranslations, useLocale } from 'next-intl'
import { useState, useRef, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import SectionLabel from "@/components/section-label"

interface SecurityService {
  id: number
  key: string
  icon: typeof Shield
  color: string
}

// Composant helper pour rendre les icônes de manière sécurisée (compatible prerender Next.js)
const SafeIcon = ({ Icon, className, ...props }: { Icon: React.ComponentType<any> | null | undefined, className?: string, [key: string]: any }) => {
  if (!Icon) return null
  // Fonction, ForwardRef (.default) ou export default
  const Component = typeof Icon === 'function' ? Icon : (Icon as { default?: React.ComponentType<any> }).default ?? Icon
  if (typeof Component !== 'function' && typeof Component !== 'object') return null
  try {
    return React.createElement(Component as React.ComponentType<any>, { className, ...props })
  } catch {
    return null
  }
}

function CircularServiceCard({
  service,
  index,
  t,
  daysWithoutAccident,
  inView,
  isExpanded,
  onMouseEnter,
  onMouseLeave,
}: {
  service: SecurityService
  index: number
  t: any
  daysWithoutAccident: number
  inView: boolean
  isExpanded: boolean
  onMouseEnter: () => void
  onMouseLeave: () => void
}) {
  const Icon = service.icon
  const description =
    service.key === 'service1'
      ? t(`security.services.${service.key}.description`, { count: daysWithoutAccident })
      : t(`security.services.${service.key}.description`)

  return (
    <motion.div
      className="group flex flex-col h-full rounded-xl border border-neutral-200 bg-white p-5 sm:p-6 shadow-sm hover:shadow-md hover:border-primary/30 transition-all duration-300 border-l-4 border-l-primary/50"
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {/* Icône avec touche de couleur */}
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary/15 transition-colors duration-300">
        <SafeIcon Icon={Icon} className="h-6 w-6" strokeWidth={1.75} />
      </div>

      {/* Titre */}
      <h3 className="text-base font-semibold text-neutral-900 tracking-tight mb-1 group-hover:text-primary transition-colors duration-300">
        {t(`security.services.${service.key}.title`)}
      </h3>
      <div className="h-0.5 w-10 bg-primary/70 rounded-full mb-3" aria-hidden />

      {/* Description au survol (déplié quand la carte ou son conjoint est survolé) */}
      <motion.div
        className="overflow-hidden"
        initial={false}
        animate={{
          opacity: isExpanded ? 1 : 0,
          height: isExpanded ? "auto" : 0,
        }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        <p className="text-sm text-neutral-600 leading-relaxed">
          {description}
        </p>
      </motion.div>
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
  const [selectedStep, setSelectedStep] = useState<number | null>(null)
  const [hoveredSecurityPair, setHoveredSecurityPair] = useState<number | null>(null)
  const securityPairLeaveRef = useRef<ReturnType<typeof setTimeout> | null>(null)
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
    <main className="pt-20">
      {/* Produits Finis – 8 produits de la SAR */}
      <section id="products" className="pt-10 sm:pt-12 pb-24 bg-white relative overflow-hidden scroll-mt-24" ref={ref2}>
        <div className="max-w-[98%] mx-auto px-2 sm:px-4 lg:px-6">
          <div className="max-w-[98%] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: -30 }}
              animate={inView2 ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
            >
              <SectionLabel title={t('finalProducts.sectionTitle')} />
            </motion.div>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 sm:mt-12">
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
            {finalProducts.map((product, index) => {
              const Icon = product.icon
              return (
                <motion.div
                  key={product.key}
                  initial={{ opacity: 0, y: 40, scale: 0.85 }}
                  animate={
                    inView2
                      ? {
                          opacity: 1,
                          y: [0, -6, 0],
                          scale: 1,
                        }
                      : {}
                  }
                  transition={{
                    opacity: { duration: 0.5, delay: index * 0.08 },
                    y: {
                      duration: 2.5 + index * 0.3,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "easeInOut",
                      delay: index * 0.15,
                    },
                    scale: { type: "spring", stiffness: 260, damping: 20, delay: index * 0.08 },
                  }}
                  whileHover={{
                    y: -10,
                    scale: 1.04,
                    transition: { type: "spring", stiffness: 400, damping: 18 },
                  }}
                  whileTap={{ scale: 0.98 }}
                  className="group"
                >
                  <motion.div
                    className="relative flex items-start gap-4 sm:gap-5 p-5 sm:p-6 md:p-7 rounded-xl border-2 border-gray-200 bg-white shadow-md h-full min-h-[5.5rem] sm:min-h-[7rem] overflow-hidden cursor-pointer"
                    animate={
                      inView2
                        ? {
                            boxShadow: [
                              "0 1px 3px 0 rgb(0 0 0 / 0.05)",
                              "0 10px 25px -5px rgb(0 0 0 / 0.08)",
                              "0 1px 3px 0 rgb(0 0 0 / 0.05)",
                            ],
                          }
                        : {}
                    }
                    transition={{
                      boxShadow: {
                        duration: 3,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "easeInOut",
                        delay: index * 0.25,
                      },
                    }}
                    whileHover={{
                      borderColor: "var(--primary)",
                      boxShadow: "0 20px 40px -12px rgba(229, 38, 33, 0.25)",
                    }}
                    style={{ transition: "border-color 0.35s, background-color 0.35s" }}
                  >
                    {/* Lueur au survol */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 pointer-events-none"
                      whileHover={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                      aria-hidden
                    />
                    <motion.div
                      className={`flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-gradient-to-br ${product.color} flex items-center justify-center shadow-md relative z-10`}
                      animate={
                        inView2
                          ? {
                              rotate: [0, 6, -6, 0],
                              y: [0, -5, 0],
                              scale: [1, 1.08, 1],
                            }
                          : {}
                      }
                      transition={{
                        duration: 3.5 + index * 0.2,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "easeInOut",
                        delay: index * 0.2,
                      }}
                      whileHover={{
                        scale: 1.2,
                        rotate: 12,
                        transition: { type: "spring", stiffness: 400, damping: 15 },
                      }}
                      aria-hidden
                    >
                      <motion.div
                        animate={inView2 ? { scale: [1, 1.05, 1] } : {}}
                        transition={{
                          duration: 2,
                          repeat: Number.POSITIVE_INFINITY,
                          ease: "easeInOut",
                          delay: index * 0.15,
                        }}
                        whileHover={{ scale: 1.1 }}
                      >
                        <SafeIcon Icon={Icon} className="text-white w-4 h-4 sm:w-5 sm:h-5" strokeWidth={2} />
                      </motion.div>
                    </motion.div>
                    <motion.span
                      className="relative z-10 flex-1 min-w-0 text-base sm:text-lg md:text-xl font-bold text-gray-900 break-words leading-tight"
                    >
                      {t(`finalProducts.products.${product.key}.name`)}
                    </motion.span>
                  </motion.div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Processus de Raffinage - Schéma Interactif */}
      <section id="refining" className="py-24 bg-white relative overflow-hidden" ref={ref}>

        {/* Titre avec animation d'entrée marquée */}
        <div className="max-w-[98%] mx-auto px-2 sm:px-4 lg:px-6">
          <div className="max-w-[98%] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: -30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
            >
              <SectionLabel title={t('refiningProcess.sectionTitle')} />
            </motion.div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
          {/* Schéma visuel du processus */}
          <div className="relative">
            {/* Ligne de processus horizontale */}
            {selectedStep === null && (
              <motion.div 
                className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-accent via-accent/80 to-accent/60 transform -translate-y-1/2 z-0"
                initial={{ scaleX: 0 }}
                animate={inView ? { scaleX: 1 } : {}}
                transition={{ duration: 1, delay: 0.5 }}
              />
            )}

            {/* Étapes du processus */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
              {refiningSteps.map((step, index) => {
                const Icon = step.icon
                return (
                  <motion.div
                    key={step.id}
                    initial={{ opacity: 0, scale: 0.8, y: 50, rotateX: -15 }}
                    animate={inView ? { 
                      opacity: 1, 
                      scale: 1, 
                      y: 0,
                      rotateX: 0
                    } : {}}
                    transition={{ 
                      duration: 0.7, 
                      delay: index * 0.15,
                      type: "spring",
                      stiffness: 100
                    }}
                    whileHover={{ 
                      y: -12,
                      scale: 1.03,
                      transition: { duration: 0.3 }
                    }}
                    className="relative"
                  >
                    {/* Effet de lueur au survol */}
                    <motion.div
                      className="absolute inset-0 rounded-lg bg-gradient-to-br from-accent/20 to-primary/20 opacity-0 group-hover:opacity-100 blur-xl -z-10"
                      initial={false}
                      whileHover={{ opacity: 0.5 }}
                      transition={{ duration: 0.3 }}
                    />

                    {/* Ligne de connexion (mobile) */}
                    {index < refiningSteps.length - 1 && (
                      <div className="lg:hidden absolute top-0 left-1/2 w-0.5 h-8 bg-gradient-to-b from-accent to-transparent transform -translate-x-1/2 -translate-y-full" />
                    )}

                    {/* Carte d'étape */}
                    <Card
                      className={`cursor-pointer transition-all duration-300 hover:shadow-2xl h-full flex flex-col group relative overflow-hidden ${
                        selectedStep === step.id ? "ring-4 ring-accent scale-105" : ""
                      }`}
                      onClick={() => setSelectedStep(selectedStep === step.id ? null : step.id)}
                    >
                      {/* Barre animée en haut de la carte */}
                      <motion.div
                        className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${step.color} opacity-0 group-hover:opacity-100`}
                        initial={{ scaleX: 0 }}
                        whileHover={{ scaleX: 1 }}
                        transition={{ duration: 0.4 }}
                      />

                      {/* Effet de brillance qui traverse la carte */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full"
                        transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, repeatDelay: 3 }}
                      />

                      <CardHeader className="flex-shrink-0 relative z-10">
                        <div className="flex items-center gap-4 mb-4">
                          <motion.div
                            className={`w-16 h-16 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg flex-shrink-0 relative`}
                            whileHover={{ 
                              scale: 1.2, 
                              rotate: 360,
                              boxShadow: "0 10px 30px rgba(0,0,0,0.3)"
                            }}
                            animate={inView ? {
                              y: [0, -8, 0],
                            } : {}}
                            transition={{ 
                              y: {
                                duration: 2 + index * 0.2,
                                repeat: Number.POSITIVE_INFINITY,
                                ease: "easeInOut",
                                delay: index * 0.2
                              },
                              scale: { duration: 0.6 },
                              rotate: { duration: 0.6 }
                            }}
                          >
                            <SafeIcon Icon={Icon} className="text-white" size={32} />
                            {/* Particules autour de l'icône */}
                            <motion.div
                              className="absolute inset-0 rounded-full"
                              animate={inView ? {
                                boxShadow: [
                                  "0 0 0 0 rgba(0,0,0,0)",
                                  "0 0 20px 10px rgba(255,255,255,0.3)",
                                  "0 0 0 0 rgba(0,0,0,0)"
                                ]
                              } : {}}
                              transition={{
                                duration: 2,
                                repeat: Number.POSITIVE_INFINITY,
                                delay: index * 0.3
                              }}
                            />
                          </motion.div>
                          <div className="flex-1 min-w-0">
                            <motion.div 
                              className="flex items-center gap-2 mb-2"
                              initial={{ opacity: 0, x: -20 }}
                              animate={inView ? { opacity: 1, x: 0 } : {}}
                              transition={{ delay: index * 0.15 + 0.3 }}
                            >
                              <Badge variant="outline" className="bg-accent/10 text-accent border-accent">
                                {t('refiningProcess.step')} {step.id}
                              </Badge>
                            </motion.div>
                            <motion.div
                              initial={{ opacity: 0 }}
                              animate={inView ? { opacity: 1 } : {}}
                              transition={{ delay: index * 0.15 + 0.4 }}
                              whileHover={{ scale: 1.05 }}
                            >
                              <CardTitle className="text-xl">{t(`refiningProcess.steps.step${step.id}.title`)}</CardTitle>
                            </motion.div>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="flex-1 flex flex-col relative z-10">
                        <motion.p 
                          className={`text-muted-foreground mb-4 ${selectedStep === null ? "line-clamp-3" : ""}`}
                          initial={{ opacity: 0, x: -20 }}
                          animate={inView ? { opacity: 1, x: 0 } : {}}
                          transition={{ delay: index * 0.15 + 0.5 }}
                        >
                          {t(`refiningProcess.steps.step${step.id}.description`)}
                        </motion.p>

                        {/* Détails expandables */}
                        {selectedStep !== null && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mt-4 pt-4 border-t"
                          >
                            <motion.p 
                              className="text-sm text-muted-foreground mb-3"
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.2 }}
                            >
                              {t(`refiningProcess.steps.step${step.id}.details`)}
                            </motion.p>
                            {t.raw(`refiningProcess.steps.step${step.id}.products`) && (
                              <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.3 }}
                              >
                                <p className="text-sm font-semibold mb-2">{t('refiningProcess.productsObtained')}</p>
                                <div className="flex flex-wrap gap-2">
                                  {t.raw(`refiningProcess.steps.step${step.id}.products`)?.map((product: string, idx: number) => (
                                    <motion.div
                                      key={idx}
                                      initial={{ opacity: 0, scale: 0.8 }}
                                      animate={{ opacity: 1, scale: 1 }}
                                      transition={{ delay: 0.4 + idx * 0.05 }}
                                    >
                                      <Badge variant="secondary" className="text-xs hover:scale-110 transition-transform">
                                        {product}
                                      </Badge>
                                    </motion.div>
                                  ))}
                                </div>
                              </motion.div>
                            )}
                          </motion.div>
                        )}

                        {/* Flèche de connexion (desktop) */}
                        {index < refiningSteps.length - 1 && (
                          <motion.div 
                            className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-accent z-20"
                            initial={{ opacity: 0, scaleX: 0 }}
                            animate={inView ? { opacity: 1, scaleX: 1 } : {}}
                            transition={{ delay: index * 0.15 + 0.6 }}
                          >
                            <motion.div
                              animate={inView ? {
                                x: [0, 5, 0]
                              } : {}}
                              transition={{
                                duration: 1.5,
                                repeat: Number.POSITIVE_INFINITY,
                                ease: "easeInOut",
                                delay: index * 0.1
                              }}
                            >
                              <SafeIcon Icon={ArrowRight} className="absolute -right-2 -top-2.5 text-accent" size={20} />
                            </motion.div>
                          </motion.div>
                        )}
                      </CardContent>
                    </Card>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Sécurité */}
      <section id="safety" className="pt-0 pb-24 bg-white relative overflow-hidden" ref={ref3}>
        {/* Titre avec animation d'entrée marquée */}
        <div className="max-w-[98%] mx-auto px-2 sm:px-4 lg:px-6">
          <div className="max-w-[98%] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: -30 }}
              animate={inView3 ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
            >
              <SectionLabel title={t('security.sectionTitle')} />
            </motion.div>
          </div>
        </div>

        {/* Image à gauche avec carte jours sans accident + Services à droite */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Image à gauche avec carte intégrée */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={inView3 ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="relative h-[500px] sm:h-[600px] rounded-xl overflow-hidden shadow-2xl">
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
                    <Card className="border-2 border-white/30 bg-white/10 backdrop-blur-md overflow-hidden relative group hover:shadow-2xl transition-all duration-300">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-4 mb-4">
                          <motion.div
                            className="w-16 h-16 rounded-2xl bg-blue-600 flex items-center justify-center flex-shrink-0 shadow-lg"
                            animate={inView3 ? { 
                              scale: [1, 1.1, 1],
                              rotate: [0, 5, -5, 0]
                            } : {}}
                            transition={{ 
                              duration: 2,
                              repeat: Number.POSITIVE_INFINITY,
                              repeatDelay: 3
                            }}
                          >
                            <SafeIcon Icon={Shield} className="text-white" size={32} strokeWidth={2} />
                          </motion.div>
                          <div>
                            <h3 className="text-lg font-semibold text-white mb-1 drop-shadow-lg">
                              {t('security.accidentFreeDays.label')}
                            </h3>
                            <p className="text-sm text-white/90 drop-shadow-md">
                              {t('security.accidentFreeDays.subtitle')}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-baseline gap-2 mb-3">
                          <motion.span
                            className="text-5xl font-bold text-white drop-shadow-2xl"
                            animate={inView3 ? {
                              scale: [1, 1.05, 1],
                            } : {}}
                            transition={{ 
                              duration: 2,
                              repeat: Number.POSITIVE_INFINITY,
                              repeatDelay: 2
                            }}
                          >
                            {daysWithoutAccident}
                          </motion.span>
                          <span className="text-2xl font-bold text-white drop-shadow-lg">
                            {t('security.accidentFreeDays.days')}
                          </span>
                        </div>
                        
                        <Badge className="bg-white/20 text-white border-white/40 px-3 py-1 text-sm font-semibold backdrop-blur-sm">
                          <SafeIcon Icon={Shield} className="w-3 h-3 mr-1.5 text-primary" />
                          {t('security.accidentFreeDays.certified')}
                        </Badge>
                      </CardContent>
                    </Card>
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
                {securityServices.map((service, index) => {
                  const pairIndex = Math.floor(index / 2)
                  return (
                    <CircularServiceCard
                      key={service.id}
                      service={service}
                      index={index}
                      t={t}
                      daysWithoutAccident={daysWithoutAccident}
                      inView={inView3}
                      isExpanded={hoveredSecurityPair === pairIndex}
                      onMouseEnter={() => {
                        if (securityPairLeaveRef.current) {
                          clearTimeout(securityPairLeaveRef.current)
                          securityPairLeaveRef.current = null
                        }
                        setHoveredSecurityPair(pairIndex)
                      }}
                      onMouseLeave={() => {
                        securityPairLeaveRef.current = setTimeout(() => setHoveredSecurityPair(null), 120)
                      }}
                    />
                  )
                })}
              </div>
            </motion.div>
          </div>
        </div>

      </section>

      {/* Laboratoire */}
      <section id="laboratory" className="pt-0 pb-24 bg-white relative overflow-hidden" ref={ref5}>
        {/* Titre avec animation d'entrée marquée */}
        <div className="max-w-[98%] mx-auto px-2 sm:px-4 lg:px-6">
          <div className="max-w-[98%] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: -30 }}
              animate={inView5 ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
            >
              <SectionLabel title={t('laboratory.sectionTitle')} />
            </motion.div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
          {/* Card principale - Présentation (design aligné sur les cards Sécurité) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView5 ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <motion.div
              className="flex flex-col h-full rounded-xl border border-neutral-200 bg-white p-5 sm:p-6 shadow-sm border-l-4 border-l-red-600"
              initial={false}
            >
              {/* Icône laboratoire */}
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <SafeIcon Icon={FlaskConical} className="h-6 w-6" strokeWidth={1.75} />
              </div>

              {/* Titre + accroche */}
              <h3 className="text-base sm:text-lg font-semibold text-neutral-900 tracking-tight mb-1">
                {t('laboratory.title')}
              </h3>
              <p className="text-sm text-primary/80 mb-2">
                {t('laboratory.accreditation')}
              </p>
              <div className="h-0.5 w-10 bg-primary/70 rounded-full mb-3" aria-hidden />

              {/* Texte descriptif */}
              <div className="space-y-3">
                <p className="text-sm text-neutral-600 leading-relaxed">
                  {t('laboratory.description1')}
                </p>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  {t('laboratory.description2')}
                </p>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  {t('laboratory.description3')}
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Section Services Externes */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView5 ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6 }}
            className="mt-12 mb-8"
          >
            <div className="bg-gradient-to-r from-accent/5 to-accent/10 border-l-4 border-red-600 p-6 rounded-lg">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <SafeIcon Icon={Handshake} className="text-accent" size={24} />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-2 text-gray-900">
                    {t('laboratory.externalServices.title')}
                  </h3>
                  <p className="text-sm font-semibold text-accent mb-2">
                    {t('laboratory.externalServices.subtitle')}
                  </p>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {t('laboratory.externalServices.description')}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {[
                      "butane",
                      "essenceLeger",
                      "essenceOrdinaire",
                      "nafta",
                      "jetFuel",
                      "oil",
                    ].map((key) => (
                      <Badge
                        key={key}
                        className="bg-red-600 text-white border-red-600 text-xs px-3 py-1 rounded-full shadow-sm"
                      >
                        {t(`laboratory.${key}.title`)}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* RSE */}
      <section className="pt-0 pb-24 bg-white relative overflow-hidden">
        {/* Titre avec animation d'entrée marquée */}
        <div className="max-w-[98%] mx-auto px-2 sm:px-4 lg:px-6">
          <div className="max-w-[98%] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: -30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
            >
              <SectionLabel title={t('rse.sectionTitle')} />
            </motion.div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Logos des structures sociales à gauche */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
              className="space-y-12"
            >
              {/* Logo AFSAR */}
              <motion.div
                className="flex flex-col items-center"
                initial={{ opacity: 0, scale: 0.5, y: 50, rotateY: -15 }}
                whileInView={{ opacity: 1, scale: 1, y: 0, rotateY: 0 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 0.8, 
                  delay: 0.15, 
                  type: "spring", 
                  bounce: 0.5 
                }}
                whileHover={{ y: -8 }}
              >
                {/* Carte circulaire */}
                <motion.div
                  className="relative w-40 h-40 sm:w-44 sm:h-44 md:w-48 md:h-48 mb-3 sm:mb-4 group"
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <div className="absolute inset-0 rounded-full bg-white border-2 border-primary shadow-xl group-hover:border-accent transition-all duration-300" />
                  
                  <div className="absolute inset-2 rounded-full bg-white overflow-hidden shadow-2xl group-hover:shadow-[0_0_30px_rgba(229,38,33,0.3)] transition-all duration-500">
                    <motion.div 
                      className="relative z-10 w-full h-full"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.6 }}
                    >
                      <Image
                        src="/afi.jpg"
                        alt="Logo AFSAR"
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 160px, (max-width: 768px) 176px, 192px"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement
                          target.style.display = 'none'
                          const parent = target.parentElement
                          if (parent) {
                            parent.innerHTML = `
                              <div class="w-full h-full flex items-center justify-center">
                                <svg class="text-primary w-24 h-24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                                </svg>
                              </div>
                            `
                          }
                        }}
                      />
                    </motion.div>
                  </div>
                </motion.div>

                {/* Nom */}
                <motion.div
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.35 }}
                >
                  <motion.h3 
                    className="text-base sm:text-lg md:text-xl font-bold mb-2 relative inline-block group-hover:text-primary transition-colors duration-300"
                    whileHover={{ scale: 1.05 }}
                  >
                    AFSAR
                    <motion.div
                      className="absolute -bottom-1 left-0 right-0 h-1 bg-gradient-to-r from-pink-500 to-rose-600 rounded-full"
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.55, duration: 0.6 }}
                      whileHover={{ scaleX: 1.2, height: "4px" }}
                    />
                  </motion.h3>
                </motion.div>
              </motion.div>

              {/* Logo Fondation SAR */}
              <motion.div
                className="flex flex-col items-center"
                initial={{ opacity: 0, scale: 0.5, y: 50, rotateY: -15 }}
                whileInView={{ opacity: 1, scale: 1, y: 0, rotateY: 0 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 0.8, 
                  delay: 0.3, 
                  type: "spring", 
                  bounce: 0.5 
                }}
                whileHover={{ y: -8 }}
              >
                {/* Carte circulaire */}
                <motion.div
                  className="relative w-40 h-40 sm:w-44 sm:h-44 md:w-48 md:h-48 mb-3 sm:mb-4 group"
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <div className="absolute inset-0 rounded-full bg-white border-2 border-primary shadow-xl group-hover:border-accent transition-all duration-300" />
                  
                  <div className="absolute inset-2 rounded-full bg-white overflow-hidden shadow-2xl group-hover:shadow-[0_0_30px_rgba(229,38,33,0.3)] transition-all duration-500">
                    <motion.div 
                      className="relative z-10 w-full h-full"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.6 }}
                    >
                      <Image
                        src="/fondation_sar.png"
                        alt="Logo Fondation SAR"
                        fill
                        className="object-cover scale-[1.9]"
                        sizes="(max-width: 640px) 160px, (max-width: 768px) 176px, 192px"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement
                          target.style.display = 'none'
                          const parent = target.parentElement
                          if (parent) {
                            parent.innerHTML = `
                              <div class="w-full h-full flex items-center justify-center">
                                <Users class="text-primary w-24 h-24" stroke-width="1.5" />
                              </div>
                            `
                          }
                        }}
                      />
                    </motion.div>
                  </div>
                </motion.div>

                {/* Nom */}
                <motion.div
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                >
                  <motion.h3 
                    className="text-base sm:text-lg md:text-xl font-bold mb-2 relative inline-block group-hover:text-primary transition-colors duration-300"
                    whileHover={{ scale: 1.05 }}
                  >
                    Fondation SAR
                    <motion.div
                      className="absolute -bottom-1 left-0 right-0 h-1 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full"
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.7, duration: 0.6 }}
                      whileHover={{ scaleX: 1.2, height: "4px" }}
                    />
                  </motion.h3>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Cards RSE à droite — ce que fait la SAR, sans entrer dans les détails */}
            <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
              {[
                { icon: Users, key: "skills" },
                { icon: Shield, key: "health" },
                { icon: Leaf, key: "environment" },
                { icon: Heart, key: "social" }
              ].map((item, index) => {
                const Icon = item.icon
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.96, y: 24 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="block h-full rounded-2xl bg-white border border-gray-200/80 p-6 sm:p-7 text-left group shadow-md hover:shadow-xl hover:border-primary/40 hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="mb-4 inline-flex p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                      <SafeIcon Icon={Icon} className="w-6 h-6 sm:w-7 sm:h-7" />
                    </div>
                    <h3 className="text-base sm:text-lg font-bold mb-3 text-gray-900 group-hover:text-primary transition-colors duration-300">
                      {t(`rse.${item.key}.title`)}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {t(`rse.${item.key}.description`)}
                    </p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
