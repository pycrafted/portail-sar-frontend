"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { useTranslations, useLocale } from "next-intl"
import Image from "next/image"
import SectionLabel from "./section-label"
import Link from "next/link"

interface CeoMessageProps {
  /**
   * Variante d'affichage de l'étiquette :
   * - "home"      : style spécifique de la page d'accueil (pastille arrondie)
   * - "entreprise": même étiquette que les autres sections (SectionLabel)
   */
  variant?: "home" | "entreprise"
}

export default function CeoMessage({}: CeoMessageProps) {
  const t = useTranslations("ceoMessage")
  const locale = useLocale()
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 })

  // Construire le message complet à partir des paragraphes traduits
  const fullMessage = `${t('greeting')}

${t('paragraph1')}

${t('paragraph2')}

${t('paragraph3')}

${t('paragraph4')}

${t('paragraph5')}`

  return (
    <section ref={ref} className="pt-6 sm:pt-8 md:pt-12 pb-8 sm:pb-12 bg-white overflow-hidden">
      <div className="px-2 sm:px-4 lg:px-6">
        <div className="max-w-[98%] mx-auto">
          <div className="mb-4 sm:mb-6 md:mb-8">
            <SectionLabel title={t("title")} size="small" variant="overline" />
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          className="flex flex-col-reverse lg:flex-row lg:grid lg:grid-cols-[1.3fr_0.7fr] gap-6 sm:gap-8 lg:gap-12 items-stretch mt-4 sm:mt-6 md:mt-8"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Left side - Message summary */}
          <motion.div
            className="pt-0 flex flex-col"
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative flex-1 flex flex-col">
              <div className="pl-0 flex-1 flex flex-col p-4 sm:p-6 border border-neutral-200 border-l-4 border-l-primary bg-white transition-shadow duration-300 hover:shadow-md">
                <div className="space-y-3 sm:space-y-4">
                  {fullMessage.split("\n\n").map(
                    (paragraph, index) =>
                      paragraph.trim() && (
                        <p
                          key={index}
                          className={`text-sm sm:text-base text-gray-800 leading-relaxed pl-2 font-normal ${
                            index === 0 ? "font-semibold text-gray-900" : ""
                          } text-justify`}
                        >
                          {paragraph.trim()}
                        </p>
                      ),
                  )}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right side - photo + name plate */}
          <motion.div
            className="flex flex-col gap-4 mt-6 lg:mt-0 px-4 sm:px-0"
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="relative flex-1 overflow-hidden shadow-2xl border-4 border-primary">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent z-10" />
              <Image
                src="/4.png"
                alt="Société Africaine de Raffinage"
                fill
                className="object-cover"
              />
            </div>

            <motion.div
              className="shadow-md px-4 sm:px-6 py-3 sm:py-4 border border-neutral-200 text-center bg-white"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <Link href={`/${locale}/entreprise`} className="block">
                <p className="text-xs sm:text-sm text-muted-foreground">{t("cta")}</p>
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
