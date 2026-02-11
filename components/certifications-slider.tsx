"use client"

import { motion } from "framer-motion"
import { Award, Shield, CheckCircle, Star } from "lucide-react"

const certifications = [
  { name: "ISO 9001", description: "Management de la qualité", icon: Award, color: "from-blue-500 to-blue-600" },
  { name: "ISO 14001", description: "Management environnemental", icon: Shield, color: "from-green-500 to-green-600" },
  {
    name: "ISO 45001",
    description: "Santé et sécurité au travail",
    icon: CheckCircle,
    color: "from-orange-500 to-orange-600",
  },
  { name: "ISO 17025", description: "Compétence des laboratoires", icon: Star, color: "from-purple-500 to-purple-600" },
]

export default function CertificationsSlider() {
  return (
    <div className="py-12 overflow-hidden">
      <motion.div
        className="flex gap-6"
        animate={{
          x: [0, -1200],
        }}
        transition={{
          duration: 20,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
      >
        {[...certifications, ...certifications, ...certifications].map((cert, index) => {
          const Icon = cert.icon
          return (
            <motion.div
              key={index}
              className={`flex-shrink-0 w-72 bg-gradient-to-br ${cert.color} p-6 rounded-2xl text-white shadow-lg`}
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="flex items-center gap-4 mb-3">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                  <Icon size={24} />
                </div>
                <h3 className="text-2xl font-bold">{cert.name}</h3>
              </div>
              <p className="text-white/90">{cert.description}</p>
            </motion.div>
          )
        })}
      </motion.div>
    </div>
  )
}
