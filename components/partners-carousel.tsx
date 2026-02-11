"use client"

import { motion } from "framer-motion"
import Image from "next/image"

const partners = [
  { name: "TotalEnergies", logo: "/total-energies-logo.png" },
  { name: "PUMA", logo: "/puma-logo.jpg" },
  { name: "Senelec", logo: "/senelec.png" },
  { name: "Elton", logo: "/elton.jpg" },
  { name: "Vivo Energy", logo: "/vivo-energy.png" },
  { name: "Ola Energy", logo: "/ola-energy.png" },
  { name: "LOCAFRIQUE", logo: "/locafrique.png" },
  { name: "ITOC-SA", logo: "/logo-itoc.png" },
  { name: "Petrosen", logo: "/petrosen-logo.jpg" },
  { name: "Sahara Group", logo: "/sahara-group-logo.jpg" },
  { name: "ESP", logo: "/esp.png" },
  { name: "BP", logo: "/generic-flower-logo.png" },
  { name: "Woodside Energy", logo: "/woodside-energy-logo.jpg" },
  { name: "UAM", logo: "/UAM.png" },
]

export default function PartnersCarousel() {
  return (
    <div className="py-6 sm:py-8 md:py-12 overflow-hidden">
      <motion.div
        className="flex gap-6 sm:gap-8 md:gap-12 items-center"
        animate={{
          x: [0, -1600],
        }}
        transition={{
          duration: 30,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
      >
        {[...partners, ...partners, ...partners].map((partner, index) => (
          <motion.div
            key={index}
            className="flex-shrink-0 flex flex-col items-center gap-2 sm:gap-3 md:gap-4 group cursor-pointer"
            whileHover={{ scale: 1.1, y: -10 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <div className="relative w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 rounded-full bg-white shadow-xl overflow-hidden border-2 sm:border-3 md:border-4 border-primary group-hover:border-primary/80 transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-br from-white to-gray-50 transition-all duration-300" />
              <div className="relative w-full h-full flex items-center justify-center p-2 sm:p-3 md:p-4">
                <Image
                  src={partner.logo || "/placeholder.svg"}
                  alt={partner.name}
                  width={80}
                  height={80}
                  className="object-contain transition-all duration-300 w-full h-full"
                />
              </div>
            </div>
            <p className="text-xs sm:text-sm font-semibold text-center text-white group-hover:text-white/90 transition-colors duration-300 px-2">
              {partner.name}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
