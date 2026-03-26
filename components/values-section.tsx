"use client"

import { motion } from "framer-motion"
import { useTranslations } from 'next-intl'
import SectionLabel from "@/components/section-label"

export default function ValuesSection() {
  const t = useTranslations('valuesSection')

  const values = ["safety", "integrity", "teamwork", "responsibility", "performance"]

  return (
    <section className="pt-8 sm:pt-10 md:pt-12 pb-8 sm:pb-10 md:pb-12 bg-white relative overflow-hidden">
      <div className="px-2 sm:px-4 lg:px-6 relative z-10">
        <div className="max-w-[98%] mx-auto">
          <SectionLabel title={`${t('titlePart1')} ${t('titlePart2')}`} size="small" variant="overline" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-8">
          {values.map((key, index) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 28, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 1,
                delay: index * 0.18,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              className="bg-white border border-neutral-200 border-l-4 border-l-primary p-6 sm:p-8 flex flex-col transition-shadow duration-300 hover:shadow-md"
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">{t(`${key}.title`)}</p>
              <div className="h-0.5 w-10 bg-primary/70 rounded-full mb-3" aria-hidden />
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed flex-1">{t(`${key}.description`)}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
