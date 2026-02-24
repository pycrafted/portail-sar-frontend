"use client"

import { MapPin, Navigation2, ExternalLink } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import SectionLabel from "@/components/section-label"
import { useTranslations, useLocale } from "next-intl"

export default function LocationsSection() {
  const t = useTranslations('contact')
  const locale = useLocale()
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const usineCoords = { lat: 14.742100, lng: -17.347433 }
  const siegeCoords = { lat: 14.665754, lng: -17.435310 }
  const mapLang = locale === 'en' ? 'en' : 'fr'

  return (
    <section className="pt-0 pb-24 bg-white relative overflow-hidden" ref={ref}>
      <div className="max-w-[98%] mx-auto px-2 sm:px-4 lg:px-6">
        <div className="max-w-[98%] mx-auto">
          <SectionLabel title={t('locations')} size="small" />
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Siège Social */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="border-2 border-gray-200 hover:border-accent transition-all duration-300 shadow-lg hover:shadow-xl overflow-hidden group">
              <CardContent className="p-0">
                <div className="relative">
                  <div className="aspect-video relative overflow-hidden bg-gray-100">
                    <iframe
                      src={`https://www.google.com/maps?q=${siegeCoords.lat},${siegeCoords.lng}&hl=${mapLang}&z=15&output=embed`}
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="absolute inset-0"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <div className="absolute top-4 right-4">
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${siegeCoords.lat},${siegeCoords.lng}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white/90 hover:bg-white backdrop-blur-sm px-3 py-2 rounded-lg shadow-md flex items-center gap-2 text-sm font-semibold text-gray-700 hover:text-accent transition-all duration-300 group/link"
                    >
                      <ExternalLink size={16} className="group-hover/link:rotate-45 transition-transform" />
                      {t('openInMaps')}
                    </a>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-start gap-3 mb-4">
                    <div className="flex-shrink-0 p-2 bg-accent/10 rounded-lg group-hover:bg-accent/20 transition-colors">
                      <MapPin className="text-accent" size={24} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2 group-hover:text-accent transition-colors">{t('headquarters')}</h3>
                      <p className="text-sm text-muted-foreground mb-1 flex items-center gap-2">
                        <Navigation2 size={14} />
                        {t('headquartersAddress')}
                      </p>
                      <p className="text-sm text-muted-foreground">{t('dakarSenegal')}</p>
                      <p className="text-xs text-muted-foreground mt-2 font-mono">
                        {siegeCoords.lat}, {siegeCoords.lng}
                      </p>
                    </div>
                  </div>
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${siegeCoords.lat},${siegeCoords.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent/80 transition-colors"
                  >
                    <Navigation2 size={16} />
                    {t('getDirections')}
                  </a>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Usine de Raffinage */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Card className="border-2 border-gray-200 hover:border-accent transition-all duration-300 shadow-lg hover:shadow-xl overflow-hidden group">
              <CardContent className="p-0">
                <div className="relative">
                  <div className="aspect-video relative overflow-hidden bg-gray-100">
                    <iframe
                      src={`https://www.google.com/maps?q=${usineCoords.lat},${usineCoords.lng}&hl=${mapLang}&z=15&output=embed`}
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="absolute inset-0"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <div className="absolute top-4 right-4">
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${usineCoords.lat},${usineCoords.lng}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white/90 hover:bg-white backdrop-blur-sm px-3 py-2 rounded-lg shadow-md flex items-center gap-2 text-sm font-semibold text-gray-700 hover:text-accent transition-all duration-300 group/link"
                    >
                      <ExternalLink size={16} className="group-hover/link:rotate-45 transition-transform" />
                      {t('openInMaps')}
                    </a>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-start gap-3 mb-4">
                    <div className="flex-shrink-0 p-2 bg-accent/10 rounded-lg group-hover:bg-accent/20 transition-colors">
                      <MapPin className="text-accent" size={24} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2 group-hover:text-accent transition-colors">{t('refinery')}</h3>
                      <p className="text-sm text-muted-foreground mb-1 flex items-center gap-2">
                        <Navigation2 size={14} />
                        {t('factoryAddress')}
                      </p>
                      <p className="text-sm text-muted-foreground">{t('dakarSenegal')}</p>
                      <p className="text-xs text-muted-foreground mt-2 font-mono">
                        {usineCoords.lat}, {usineCoords.lng}
                      </p>
                    </div>
                  </div>
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${usineCoords.lat},${usineCoords.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent/80 transition-colors"
                  >
                    <Navigation2 size={16} />
                    {t('getDirections')}
                  </a>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
