"use client"

import { motion } from "framer-motion"
import { ReactNode } from "react"

interface EnjeuxCardProps {
  icon: ReactNode
  title: string
  description: string
  index?: number
}

export default function EnjeuxCard({ icon, title, description, index = 0 }: EnjeuxCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ scale: 1.02, boxShadow: "0 10px 25px rgba(0,0,0,0.15)" }}
      className="bg-white p-4 sm:p-6 md:p-8 rounded-lg sm:rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border-2 border-accent h-full flex flex-col min-w-0"
    >
      <div className="text-3xl sm:text-4xl mb-3 sm:mb-4 text-primary flex-shrink-0" aria-hidden>
        {icon}
      </div>
      <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3 text-gray-900">{title}</h3>
      <p className="text-muted-foreground text-sm sm:text-base leading-relaxed flex-1">{description}</p>
    </motion.div>
  )
}
