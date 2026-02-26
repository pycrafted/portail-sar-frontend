"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import SectionLabel from "@/components/section-label"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { useTranslations } from 'next-intl'
import Image from "next/image"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

interface Certification {
  logo: string
  titleKey: string
  subtitleKey: string
  descriptionKey: string
  pdf: string
}

export default function CertificationsSection() {
  const t = useTranslations('certifications')
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [selectedPdf, setSelectedPdf] = useState<string | null>(null)

  const certifications: Certification[] = [
    {
      logo: "/9001.png",
      titleKey: "iso9001.title",
      subtitleKey: "iso9001.subtitle",
      descriptionKey: "iso9001.description",
      pdf: "ISO-9001-C630407-0-fr-FR-20230727-20230802030053.pdf",
    },
    {
      logo: "/14001.png",
      titleKey: "iso14001.title",
      subtitleKey: "iso14001.subtitle",
      descriptionKey: "iso14001.description",
      pdf: "ISO-14001-C630405-0-fr-FR-20230802-20230802025608.pdf",
    },
    {
      logo: "/45001.png",
      titleKey: "iso45001.title",
      subtitleKey: "iso45001.subtitle",
      descriptionKey: "iso45001.description",
      pdf: "ISO-45001-C630406-0-fr-FR-20230802-20230802025835.pdf",
    },
    {
      logo: "/17025.png",
      titleKey: "iso17025.title",
      subtitleKey: "iso17025.subtitle",
      descriptionKey: "iso17025.description",
      pdf: "DIPLOME-DACCREDITATION-ISO-17025-LABO-JUIL-25.pdf",
    },
  ]

  return (
    <section id="certifications" ref={ref} className="pt-0 pb-24 bg-white">
      <div className="px-2 sm:px-4 lg:px-6">
        <div className="max-w-[98%] mx-auto">
          <SectionLabel title={t('title')} size="small" />
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {certifications.map((cert, index) => {
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card
                  className="border-2 hover:border-accent transition-all duration-300 hover:shadow-xl hover:shadow-accent/20 hover:-translate-y-1 hover:scale-[1.02] h-full cursor-pointer group"
                  style={{ backgroundColor: '#f5f5f5' }}
                  onClick={() => setSelectedPdf(cert.pdf)}
                >
                  <CardContent className="p-6 text-center relative">
                    <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center">
                        <svg className="w-3 h-3 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
                        </svg>
                      </div>
                    </div>
                    <div className="inline-flex items-center justify-center mb-4">
                      <div className="rounded-full border-4 border-gray-300 group-hover:border-accent/30 transition-colors duration-300 p-4">
                        <Image
                          src={cert.logo}
                          alt={t(cert.titleKey)}
                          width={120}
                          height={120}
                          className="object-contain"
                        />
                      </div>
                    </div>
                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-1 text-gray-900 group-hover:text-accent transition-colors duration-300">{t(cert.titleKey)}</h3>
                    <p className="text-xs sm:text-sm text-accent font-semibold mb-3">{t(cert.subtitleKey)}</p>
                    <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">{t(cert.descriptionKey)}</p>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>

      <Dialog open={selectedPdf !== null} onOpenChange={(open) => !open && setSelectedPdf(null)}>
        <DialogContent 
          className="!max-w-[95vw] sm:!max-w-[95vw] w-full !h-[95vh] p-0 bg-transparent border-0 shadow-none"
          overlayClassName="bg-black/80"
          closeButtonClassName="text-white hover:text-white [&_svg]:text-white"
        >
          <DialogHeader className="px-6 pt-6 pb-2 bg-transparent">
            <DialogTitle className="bg-transparent text-white">
              {selectedPdf ? t(certifications.find((c) => c.pdf === selectedPdf)?.titleKey || 'title') : t('title')}
            </DialogTitle>
          </DialogHeader>
          <div className="flex-1 px-6 pb-6 bg-transparent">
            {selectedPdf && (
              <iframe
                src={`/${selectedPdf}`}
                className="w-full h-[calc(95vh-100px)] border-0 rounded-lg"
                title="Certification PDF"
              />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </section>
  )
}

