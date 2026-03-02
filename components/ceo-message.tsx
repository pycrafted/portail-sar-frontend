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

export default function CeoMessage({ variant = "home" }: CeoMessageProps) {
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
          {variant === "home" ? (
            /* Étiquette spécifique de la page d'accueil (pastille) */
            <div className="mb-8 sm:mb-10">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center rounded-full bg-primary/10 text-primary text-sm sm:text-base font-semibold px-3 py-1 tracking-wide">
                    {t("title")}
                  </span>
                </div>
                <div className="hidden sm:block flex-1 h-px bg-gradient-to-r from-primary/70 via-primary/20 to-transparent" />
              </div>
            </div>
          ) : (
            /* Sur la page Entreprise : utiliser la même étiquette que les autres sections */
            <div className="mb-4 sm:mb-6 md:mb-8">
              <SectionLabel title={t("title")} size="small" />
            </div>
          )}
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
              <div className="pl-0 flex-1 flex flex-col rounded-xl sm:rounded-2xl p-4 sm:p-6 border-l-4 border-accent bg-white shadow-[0_10px_30px_rgba(15,23,42,0.12)]">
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

          {/* Right side - CEO photo */}
          <motion.div
            className="relative h-full pb-12 sm:pb-16 lg:pb-20 mt-6 lg:mt-0 px-4 sm:px-0"
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="relative aspect-[3/4] rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl h-full max-h-full mx-auto max-w-sm lg:max-w-none w-full">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent z-10" />
              <Image
                src="/4.png"
                alt="Société Africaine de Raffinage"
                fill
                className="object-cover"
              />
              {/* Decorative corner accent */}
              <div className="absolute top-0 right-0 w-16 h-16 sm:w-24 sm:h-24 lg:w-32 lg:h-32 bg-accent/30 clip-corner" />
              <div className="absolute bottom-0 left-0 w-16 h-16 sm:w-24 sm:h-24 lg:w-32 lg:h-32 bg-accent/30 clip-corner-bottom" />
            </div>

            {/* Name plate : toute la card agit comme bouton vers la page Entreprise */}
            <motion.div
              className="absolute bottom-0 left-1/2 -translate-x-1/2 shadow-xl rounded-lg px-4 sm:px-6 lg:px-8 py-3 sm:py-4 border-t-4 border-accent z-20 w-[95%] sm:w-[85%] md:w-[75%] lg:w-[70%] text-center"
              style={{ backgroundColor: '#f7f8f9' }}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <Link
                href={`/${locale}/entreprise#mot-du-directeur`}
                className="block"
              >
                <p className="text-xs sm:text-sm text-muted-foreground">
                  {t("cta")}
                </p>
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
