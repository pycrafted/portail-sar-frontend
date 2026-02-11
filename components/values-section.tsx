"use client"

import { motion } from "framer-motion"
import { Shield, Users, Target, Award, Heart } from "lucide-react"
import { useTranslations } from 'next-intl'

export default function ValuesSection() {
  const t = useTranslations('valuesSection')

  const values = [
    {
      icon: Shield,
      key: "safety",
    },
    {
      icon: Heart,
      key: "integrity",
    },
    {
      icon: Users,
      key: "teamwork",
    },
    {
      icon: Target,
      key: "responsibility",
    },
    {
      icon: Award,
      key: "performance",
    },
  ]

  return (
    <section className="py-12 sm:py-16 md:py-24 bg-white relative overflow-hidden">
      <div className="px-2 sm:px-4 lg:px-6 relative z-10">
        <div className="max-w-[98%] mx-auto">
          <div className="mb-10 sm:mb-12">
            <div className="flex items-start gap-4 sm:gap-6">
              <div
                className="relative bg-primary px-5 sm:px-6 py-2.5 sm:py-3 text-white font-bold text-xl sm:text-2xl shadow-lg"
                style={{
                  clipPath: "polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))",
                }}
              >
                <div>
                  {t('titlePart1')} {t('titlePart2')}
                </div>

                {/* Decorative accent line */}
                <div className="absolute bottom-0 left-0 h-0.5 bg-white/30 w-full" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-8">
          {values.map((value, index) => {
            const Icon = value.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 28, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 1,
                  delay: index * 0.18,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
                className="bg-white border-2 border-primary rounded-xl p-6 sm:p-8 text-center group shadow-lg hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2 hover:scale-105 transition-all duration-300 cursor-pointer"
                style={{ backgroundColor: '#ffffff' }}
              >
                <motion.div
                  className="mb-4 sm:mb-5 inline-flex p-3 sm:p-4 bg-primary rounded-full group-hover:bg-primary/90 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 relative"
                  initial={{ opacity: 0, scale: 0.6 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.7,
                    delay: index * 0.18 + 0.25,
                    ease: [0.34, 1.56, 0.64, 1],
                  }}
                >
                  <Icon className="text-white relative z-10 w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 group-hover:scale-110 transition-transform duration-300" />
                </motion.div>

                <h3 className="text-base sm:text-lg font-bold mb-2 text-gray-900 group-hover:text-primary transition-colors duration-300">{t(`${value.key}.title`)}</h3>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed group-hover:text-gray-900 transition-colors duration-300">{t(`${value.key}.description`)}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
