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
      className="bg-white p-6 md:p-8 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border-2 border-accent h-full flex flex-col"
    >
      <div className="text-4xl mb-4 text-primary flex-shrink-0" aria-hidden>
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-3 text-gray-900">{title}</h3>
      <p className="text-muted-foreground leading-relaxed flex-1">{description}</p>
    </motion.div>
  )
}
