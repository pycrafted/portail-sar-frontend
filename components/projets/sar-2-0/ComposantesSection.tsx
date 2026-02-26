"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { useTranslations } from "next-intl"
import SectionLabel from "@/components/section-label"
import { Factory, FlaskConical, MapPin, Cpu, CheckCircle } from "lucide-react"

export default function ComposantesSection() {
  const t = useTranslations("sar20")
  const sectionRef = useRef<HTMLElement>(null)
  const inView = useInView(sectionRef, { once: true, amount: 0.1 })
  const productsRaffinage = (t.raw("products.raffinage") as string[]) ?? []
  const productsPetrochimie = (t.raw("products.petrochimie") as string[]) ?? []

  const cardBaseClass =
    "bg-white p-4 sm:p-6 md:p-8 rounded-lg sm:rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border-2 border-accent h-full flex flex-col min-h-0 overflow-hidden"

  return (
    <section
      ref={sectionRef}
      className="pt-6 sm:pt-10 md:pt-14 lg:pt-16 pb-10 sm:pb-16 md:pb-20 lg:pb-24 bg-white overflow-hidden"
    >
      <div className="px-3 sm:px-4 md:px-6">
        <div className="max-w-full sm:max-w-[98%] mx-auto">
          <SectionLabel title={t("composantesTitle")} size="small" />
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 mt-5 sm:mt-8 md:mt-10 lg:mt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 items-stretch">
          {/* Colonne gauche : Raffinage uniquement (même hauteur que la colonne droite) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0, ease: [0.25, 0.46, 0.45, 0.94] }}
            whileHover={{ scale: 1.02, boxShadow: "0 10px 25px rgba(0,0,0,0.15)" }}
            className={`${cardBaseClass} h-full`}
          >
            <div className="text-3xl sm:text-4xl mb-3 sm:mb-4 flex-shrink-0 text-primary" aria-hidden>
              <Factory className="w-8 h-8 sm:w-10 sm:h-10" />
            </div>
            <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3 text-gray-900">
              {t("raffinage.title")}
            </h3>
            <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2 sm:mb-3">
              {t("raffinage.processTitle")}
            </p>
            <ul className="space-y-3 sm:space-y-4 mb-3 sm:mb-4 flex-1 min-h-0 overflow-y-auto pr-1">
              {[1, 2, 3].map((i, ii) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -8 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.3, delay: 0.2 + ii * 0.04 }}
                  className="flex items-start gap-2 sm:gap-2.5 text-muted-foreground text-xs sm:text-sm leading-relaxed"
                >
                  <CheckCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0 mt-0.5 text-primary" />
                  <span>{t(`raffinage.process${i}`)}</span>
                </motion.li>
              ))}
            </ul>
            <div className="pt-2 sm:pt-3 border-t border-gray-200 flex-shrink-0">
              <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-1">
                {t("raffinage.products")}
              </p>
              <ul className="space-y-1.5 sm:space-y-2">
                {productsRaffinage.map((p, i) => (
                  <li key={i} className="text-xs sm:text-sm text-gray-800 leading-snug">
                    • {p}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Colonne droite : Pétrochimie + Territorialisation (hauteur = colonne gauche) */}
          <div className="flex flex-col gap-4 sm:gap-5 md:gap-6 h-full">
            {/* Pétrochimie */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
              whileHover={{ scale: 1.02, boxShadow: "0 10px 25px rgba(0,0,0,0.15)" }}
              className={`${cardBaseClass} flex-1 min-h-0`}
            >
              <div className="text-3xl sm:text-4xl mb-3 sm:mb-4 flex-shrink-0 text-primary" aria-hidden>
                <FlaskConical className="w-8 h-8 sm:w-10 sm:h-10" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3 text-gray-900">
                {t("petrochimie.title")}
              </h3>
              <p className="text-muted-foreground text-xs sm:text-base leading-relaxed mb-3 flex-1 min-h-0">
                {t("petrochimie.text")}
              </p>
              <div className="pt-2 sm:pt-3 flex-shrink-0">
                <ul className="space-y-1.5 sm:space-y-2">
                  {productsPetrochimie.map((p, i) => (
                    <li key={i} className="text-xs sm:text-sm text-gray-800 leading-snug">
                      • {p}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Territorialisation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
              whileHover={{ scale: 1.02, boxShadow: "0 10px 25px rgba(0,0,0,0.15)" }}
              className={`${cardBaseClass} flex-1 min-h-0`}
            >
              <div className="text-3xl sm:text-4xl mb-3 sm:mb-4 flex-shrink-0 text-primary" aria-hidden>
                <MapPin className="w-8 h-8 sm:w-10 sm:h-10" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3 text-gray-900">
                {t("territorialisation.title")}
              </h3>
              <div className="space-y-2 sm:space-y-3 flex-1 min-h-0 overflow-y-auto pr-1 text-muted-foreground text-xs sm:text-base leading-relaxed">
                <p>{t("territorialisation.text1")}</p>
                <p>{t("territorialisation.text2")}</p>
              </div>
            </motion.div>
          </div>

          {/* Technologie : pleine largeur en bas */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
            whileHover={{ scale: 1.02, boxShadow: "0 10px 25px rgba(0,0,0,0.15)" }}
            className={`${cardBaseClass} md:col-span-2 mt-0 sm:mt-1 md:mt-2`}
          >
            <div className="text-3xl sm:text-4xl mb-3 sm:mb-4 flex-shrink-0 text-primary" aria-hidden>
              <Cpu className="w-8 h-8 sm:w-10 sm:h-10" />
            </div>
            <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3 text-gray-900">
              {t("technologieTitle")}
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 md:gap-6 text-muted-foreground text-xs sm:text-sm leading-relaxed">
              {[1, 2, 3].map((i, ii) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -8 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.3, delay: 0.2 + ii * 0.05 }}
                  className="flex items-start gap-2 sm:gap-2.5"
                >
                  <CheckCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0 mt-0.5 text-primary" />
                  <span>{t(`technologie.${i}`)}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
