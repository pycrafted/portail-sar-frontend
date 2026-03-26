"use client"

import { motion } from "framer-motion"
import { useTranslations, useLocale } from 'next-intl'
import Link from "next/link"
import SectionLabel from "@/components/section-label"

export default function KeyFiguresSection() {
  const t = useTranslations('keyFigures')
  const locale = useLocale()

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
    { key: "production" },
    { key: "revenue" },
    { key: "employment" },
    { key: "taxContribution" },
    { key: "certifications" },
  ]

  return (
    <section className="pt-8 sm:pt-12 md:pt-16 pb-6 sm:pb-8 bg-white overflow-hidden relative">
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
          <SectionLabel title={t('title')} size="small" variant="overline" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 sm:mt-12 md:mt-16 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-8">
          {figures.map((figure, index) => {
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                {figure.key === "certifications" ? (
                  <Link href={`/${locale}/entreprise#certifications`}>
                    <div className="bg-white border border-neutral-200 border-l-4 border-l-primary p-6 sm:p-8 transition-shadow duration-300 hover:shadow-md cursor-pointer h-full">
                      <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">{t(`${figure.key}.title`)}</p>
                      <div className="h-0.5 w-10 bg-primary/70 rounded-full mt-1 mb-3" aria-hidden />
                      <div className="space-y-2">
                        <div className="font-semibold text-gray-900 text-sm">ISO 9001</div>
                        <div className="font-semibold text-gray-900 text-sm">ISO 14001</div>
                        <div className="font-semibold text-gray-900 text-sm">ISO 45001</div>
                        <div className="font-semibold text-gray-900 text-sm">ISO 17025</div>
                      </div>
                    </div>
                  </Link>
                ) : (
                  <div className="bg-white border border-neutral-200 border-l-4 border-l-primary p-6 sm:p-8 transition-shadow duration-300 hover:shadow-md h-full">
                    <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">{t(`${figure.key}.title`)}</p>
                    <div className="h-0.5 w-10 bg-primary/70 rounded-full mt-1 mb-3" aria-hidden />
                    <div className="text-base sm:text-lg font-bold text-gray-900 mb-2">
                      {t(`${figure.key}.value`)}
                    </div>
                    {hasTranslation(`${figure.key}.subValue`) && (
                      <div className="text-sm text-gray-700 mb-2">
                        {t(`${figure.key}.subValue`)}
                      </div>
                    )}
                    {hasTranslation(`${figure.key}.period`) && (
                      <div className="text-xs text-gray-500 mt-1">
                        {t(`${figure.key}.period`)}
                      </div>
                    )}
                  </div>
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
            className="bg-white border border-neutral-200 border-l-4 border-l-primary p-6 sm:p-8 overflow-hidden relative transition-shadow duration-300 hover:shadow-md"
          >
            <div className="mb-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">{t('charts.consumptionTitle')}</p>
              <div className="h-0.5 w-10 bg-primary/70 rounded-full mt-1 mb-3" aria-hidden />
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
                      {/* Barre */}
                      <motion.div
                        className="w-3/4 max-w-[120px] mx-auto flex flex-col items-center justify-end pb-3 relative overflow-hidden cursor-pointer"
                        style={{
                          background: `linear-gradient(to top, #1f2937, #374151)`,
                        }}
                        initial={{ height: 0 }}
                        whileInView={{ height: `${normalizedValue}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: index * 0.1 + 0.2, ease: "easeOut" }}
                      >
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
            <div className="mt-6 pt-4 border-t border-neutral-200">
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
            className="bg-white border border-neutral-200 border-l-4 border-l-primary p-6 sm:p-8 overflow-hidden relative transition-shadow duration-300 hover:shadow-md"
          >
            <div className="mb-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">{t('charts.marketShareTitle')}</p>
              <div className="h-0.5 w-10 bg-primary/70 rounded-full mt-1 mb-3" aria-hidden />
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
                              className="w-full flex items-center justify-center relative"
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
                            >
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
            <div className="mt-8 pt-6 border-t border-neutral-200">
              <div className="flex flex-wrap justify-center gap-6 sm:gap-8">
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 bg-gray-400"></div>
                  <span className="text-sm font-medium text-gray-900">{t('charts.otherImporters')}</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 bg-gray-800"></div>
                  <span className="text-sm font-medium text-gray-900">{t('charts.sarIndustrial')}</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 bg-primary"></div>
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
