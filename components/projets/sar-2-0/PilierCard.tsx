"use client"

import { motion } from "framer-motion"
import { ReactNode } from "react"
import { Badge } from "@/components/ui/badge"

interface PilierCardProps {
  title: string
  headerColor: string
  icon: ReactNode
  children: React.ReactNode
  products?: string[]
  productsLabel?: string
  index?: number
}

export default function PilierCard({
  title,
  headerColor,
  icon,
  children,
  products = [],
  productsLabel = "Produits",
  index = 0,
}: PilierCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      whileHover={{ scale: 1.02, boxShadow: "0 10px 25px rgba(0,0,0,0.12)" }}
      className="bg-white rounded-xl shadow-md hover:shadow-xl overflow-hidden border border-gray-100 flex flex-col h-full"
    >
      <div
        className="p-6 text-white flex items-center gap-4"
        style={{ backgroundColor: headerColor }}
      >
        <div className="flex-shrink-0 w-14 h-14 flex items-center justify-center rounded-lg bg-white/20" aria-hidden>
          {icon}
        </div>
        <h3 className="text-xl font-bold">{title}</h3>
      </div>
      <div className="p-6 md:p-8 flex-1 flex flex-col">
        <div className="text-gray-600 leading-relaxed space-y-3 flex-1">{children}</div>
        {products.length > 0 && (
          <div className="mt-6 pt-6 border-t border-gray-100">
            <p className="text-sm font-semibold text-gray-700 mb-3">{productsLabel}</p>
            <div className="flex flex-wrap gap-2">
              {products.map((product) => (
                <Badge
                  key={product}
                  variant="secondary"
                  className="text-xs font-medium"
                  style={{ backgroundColor: `${headerColor}15`, color: headerColor, borderColor: `${headerColor}40` }}
                >
                  {product}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  )
}
