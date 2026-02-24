"use client"

import { Factory, TrendingUp, Users, HandHeart, Award } from "lucide-react"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { useTranslations, useLocale } from 'next-intl'
import Link from "next/link"
import SectionLabel from "@/components/section-label"

export default function KeyFiguresSection() {
  const t = useTranslations('keyFigures')
  const locale = useLocale()
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  // Helper function to check if translation exists
  // List of valid translation keys based on fr.json
  const validKeys = new Set([
    'production.source',
    'revenue.subValue',
    'taxContribution.period',
  ])
  
  const hasTranslation = (key: string): boolean => {
    return validKeys.has(key)
  }

  const figures = [
    {
      icon: Factory,
      key: "production",
    },
    {
      icon: TrendingUp,
      key: "revenue",
    },
    {
      icon: Users,
      key: "employment",
    },
    {
      icon: HandHeart,
      key: "taxContribution",
    },
    {
      icon: Award,
      key: "certifications",
    },
  ]

  return (
    <section className="pt-8 sm:pt-12 md:pt-16 pb-6 sm:pb-8 bg-white overflow-hidden relative" ref={ref}>
      {/* Image de fond */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/2.jpeg')",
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-8">
          {figures.map((figure, index) => {
            const Icon = figure.icon
            return (
              <motion.div
                key={index}
                className="relative"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                {/* Cercle avec icône au-dessus de la carte */}
                <motion.div
                  className="absolute -top-8 left-1/2 -translate-x-1/2 z-20"
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.2, type: "spring", stiffness: 200 }}
                >
                  <div className="w-16 h-16 sm:w-18 sm:h-18 md:w-20 md:h-20 rounded-full bg-primary flex items-center justify-center shadow-xl border-4 border-gray-50">
                    <Icon className="text-white w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10" />
                  </div>
                </motion.div>

                {/* Carte blanche */}
                {figure.key === "certifications" ? (
                  <Link href={`/${locale}/entreprise#certifications`}>
                    <motion.div
                      className="bg-white rounded-xl p-6 sm:p-8 pt-12 sm:pt-14 md:pt-16 text-center shadow-xl hover:shadow-2xl transition-all duration-300 border-2 border-gray-200 hover:border-primary cursor-pointer"
                      whileHover={{ y: -5, scale: 1.02 }}
                    >
                      <h3 className="text-base sm:text-lg font-bold mb-3 text-gray-900">
                        {t(`${figure.key}.title`)}
                      </h3>
                      
                      {/* Trait séparateur */}
                      <div className="h-px bg-gradient-to-r from-transparent via-primary to-transparent mb-4" />

                      <div className="text-sm sm:text-base leading-relaxed">
                        <div className="space-y-2">
                          <div className="font-semibold text-gray-900">ISO 9001</div>
                          <div className="font-semibold text-gray-900">ISO 14001</div>
                          <div className="font-semibold text-gray-900">ISO 45001</div>
                          <div className="font-semibold text-gray-900">ISO 17025</div>
                        </div>
                      </div>
                    </motion.div>
                  </Link>
                ) : (
                  <motion.div
                    className="bg-white rounded-xl p-6 sm:p-8 pt-12 sm:pt-14 md:pt-16 text-center shadow-xl hover:shadow-2xl transition-all duration-300 border-2 border-gray-200 hover:border-primary"
                    whileHover={{ y: -5, scale: 1.02 }}
                  >
                    <h3 className="text-base sm:text-lg font-bold mb-3 text-gray-900">
                      {t(`${figure.key}.title`)}
                    </h3>
                    
                    {/* Trait séparateur */}
                    <div className="h-px bg-gradient-to-r from-transparent via-primary to-transparent mb-4" />

                    <div className="text-sm sm:text-base leading-relaxed">
                      <>
                        <div className="text-base sm:text-lg font-bold text-gray-900 mb-2">
                          {t(`${figure.key}.value`)}
                        </div>
                        {hasTranslation(`${figure.key}.subValue`) && (
                          <div className="text-sm text-gray-700 mb-2">
                            {t(`${figure.key}.subValue`)}
                          </div>
                        )}
                        {hasTranslation(`${figure.key}.source`) && (
                          <div className="text-xs text-gray-500 mt-2 italic">
                            {t(`${figure.key}.source`)}
                          </div>
                        )}
                        {hasTranslation(`${figure.key}.period`) && (
                          <div className="text-xs text-gray-500 mt-1">
                            {t(`${figure.key}.period`)}
                          </div>
                        )}
                      </>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            )
          })}
        </div>

        {/* Conteneur pour les deux diagrammes côte à côte */}
        <div className="mt-12 sm:mt-16 md:mt-20 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {/* Diagramme en barres - Consommation intérieure d'hydrocarbures */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl p-6 sm:p-8 shadow-2xl border-2 border-gray-200 hover:border-primary overflow-hidden relative"
          >
            {/* Header avec gradient subtil */}
            <div className="mb-6 pb-4 border-b border-gray-300">
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-2 text-gray-900">
                {t('charts.consumptionTitle')}
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-primary"></span>
                {t('charts.sourceLabel')}
              </p>
            </div>

            {/* Graphique avec axes */}
            <div className="relative" style={{ height: '240px' }}>
              {/* Grille de fond */}
              <div className="absolute inset-0 flex flex-col justify-between pb-8">
                {[0, 25, 50, 75, 100].map((line) => (
                  <div key={line} className="border-t border-gray-200"></div>
                ))}
              </div>

              {/* Barres */}
              <div className="grid grid-cols-4 gap-4 sm:gap-6 md:gap-8 items-end h-full relative z-10">
                {[
                  { year: "2021", value: 2871936, label: "2 871 936" },
                  { year: "2022", value: 2985350, label: "2 985 350" },
                  { year: "2023", value: 2784955, label: "2 784 955" },
                  { year: "2024", value: 2993812, label: "2 993 812" },
                ].map((item, index) => {
                  const minValue = 2784955
                  const maxValue = 2993812
                  const range = maxValue - minValue
                  const normalizedValue = ((item.value - minValue) / range) * 70 + 30

                  return (
                    <motion.div
                      key={item.year}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="flex flex-col items-center h-full justify-end group"
                    >
                      {/* Barre avec effet hover */}
                      <motion.div
                        className="rounded-t-lg w-3/4 max-w-[120px] mx-auto flex flex-col items-center justify-end pb-3 shadow-lg relative overflow-hidden cursor-pointer"
                        style={{
                          background: `linear-gradient(to top, #1f2937, #374151)`,
                        }}
                        initial={{ height: 0 }}
                        whileInView={{ height: `${normalizedValue}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: index * 0.1 + 0.2, ease: "easeOut" }}
                        whileHover={{ scale: 1.05, y: -5 }}
                      >
                        {/* Effet de brillance */}
                        <div className="absolute inset-0 bg-gradient-to-t from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        
                        {/* Valeur */}
                        <span className="text-white text-xs sm:text-sm font-bold relative z-10 drop-shadow-lg">
                          {item.label}
                        </span>
                      </motion.div>
                      
                      {/* Année */}
                      <div className="mt-3 text-sm font-semibold text-gray-900">
                        {item.year}
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </div>

            {/* Footer */}
            <div className="mt-6 pt-4 border-t border-gray-300">
              <p className="text-xs text-gray-600 text-center">
                {t('charts.volumePerYear')}
              </p>
            </div>
          </motion.div>

          {/* Diagramme en barres empilées - Parts de marché */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl p-6 sm:p-8 shadow-2xl border-2 border-gray-200 hover:border-primary overflow-hidden relative"
          >
            {/* Header avec gradient subtil */}
            <div className="mb-6 pb-4 border-b border-gray-300">
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-2 text-gray-900">
                {t('charts.marketShareTitle')}
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-primary"></span>
                {t('charts.sourceLabel')}
              </p>
            </div>

            {/* Graphique */}
            <div className="relative" style={{ height: '240px' }}>
              {/* Grille de fond */}
              <div className="absolute inset-0 flex flex-col justify-between pb-8">
                {[0, 25, 50, 75, 100].map((line) => (
                  <div key={line} className="border-t border-gray-200"></div>
                ))}
              </div>

              {/* Barres empilées */}
              <div className="grid grid-cols-4 gap-4 sm:gap-6 md:gap-8 items-end h-full relative z-10">
                {[
                  { 
                    year: "2021", 
                    segments: [
                      { labelKey: "otherImporters", percentage: 32, color: "#9ca3af" },
                      { labelKey: "sarIndustrial", percentage: 33, color: "#1f2937" },
                      { labelKey: "sarCommercial", percentage: 35, color: "#E52621" },
                    ]
                  },
                  { 
                    year: "2022", 
                    segments: [
                      { labelKey: "otherImporters", percentage: 12, color: "#9ca3af" },
                      { labelKey: "sarIndustrial", percentage: 22, color: "#1f2937" },
                      { labelKey: "sarCommercial", percentage: 66, color: "#E52621" },
                    ]
                  },
                  { 
                    year: "2023", 
                    segments: [
                      { labelKey: "otherImporters", percentage: 17, color: "#9ca3af" },
                      { labelKey: "sarIndustrial", percentage: 47, color: "#1f2937" },
                      { labelKey: "sarCommercial", percentage: 36, color: "#E52621" },
                    ]
                  },
                  { 
                    year: "2024", 
                    segments: [
                      { labelKey: "otherImporters", percentage: 16, color: "#9ca3af" },
                      { labelKey: "sarIndustrial", percentage: 48, color: "#1f2937" },
                      { labelKey: "sarCommercial", percentage: 36, color: "#E52621" },
                    ]
                  },
                ].map((item, index) => {
                  return (
                    <motion.div
                      key={item.year}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="flex flex-col items-center h-full justify-end w-full group"
                    >
                      <div className="w-full h-full flex flex-col justify-end relative overflow-hidden">
                        {item.segments.map((segment, segIndex) => {
                          return (
                            <motion.div
                              key={segIndex}
                              className={`w-full flex items-center justify-center relative group/segment ${segIndex === 0 ? 'rounded-t-lg' : ''}`}
                              style={{ 
                                backgroundColor: segment.color,
                                minHeight: segment.percentage > 5 ? '24px' : '12px',
                              }}
                              initial={{ height: 0 }}
                              whileInView={{ height: `${segment.percentage}%` }}
                              viewport={{ once: true }}
                              transition={{ 
                                duration: 0.8, 
                                delay: index * 0.1 + segIndex * 0.05 + 0.2, 
                                ease: "easeOut" 
                              }}
                              whileHover={{ scale: 1.02, zIndex: 10 }}
                            >
                              {/* Effet de brillance au survol */}
                              <div className="absolute inset-0 bg-gradient-to-t from-transparent via-white/15 to-transparent opacity-0 group-hover/segment:opacity-100 transition-opacity duration-300"></div>
                              
                              {/* Pourcentage */}
                              {segment.percentage > 8 && (
                                <span className="text-white text-xs font-bold relative z-10 drop-shadow-lg">
                                  {segment.percentage}%
                                </span>
                              )}
                            </motion.div>
                          )
                        })}
                      </div>
                      
                      {/* Année */}
                      <div className="mt-3 text-sm font-semibold text-gray-900">
                        {item.year}
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </div>

            {/* Légende */}
            <div className="mt-8 pt-6 border-t border-gray-300">
              <div className="flex flex-wrap justify-center gap-6 sm:gap-8">
                <div className="flex items-center gap-3 group cursor-pointer">
                  <div className="w-5 h-5 rounded-md bg-gray-400 shadow-sm group-hover:scale-110 transition-transform"></div>
                  <span className="text-sm font-medium text-gray-900">{t('charts.otherImporters')}</span>
                </div>
                <div className="flex items-center gap-3 group cursor-pointer">
                  <div className="w-5 h-5 rounded-md bg-gray-800 shadow-sm group-hover:scale-110 transition-transform"></div>
                  <span className="text-sm font-medium text-gray-900">{t('charts.sarIndustrial')}</span>
                </div>
                <div className="flex items-center gap-3 group cursor-pointer">
                  <div className="w-5 h-5 rounded-md bg-primary shadow-sm group-hover:scale-110 transition-transform"></div>
                  <span className="text-sm font-medium text-gray-900">{t('charts.sarCommercial')}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

