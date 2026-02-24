"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"

interface SectionLabelProps {
  title: string
  subtitle?: string
  size?: "default" | "small"
}

export default function SectionLabel({ title, subtitle, size = "default" }: SectionLabelProps) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  
  // Fonction pour mettre la première lettre en majuscule
  const capitalizeFirstLetter = (text: string) => {
    if (!text) return text
    return text.charAt(0).toUpperCase() + text.slice(1)
  }
  
  const capitalizedTitle = capitalizeFirstLetter(title)

  const wrapperMarginClass =
    size === "small" ? "mb-6 sm:mb-8" : "mb-10 sm:mb-12"

  const labelPaddingAndTextClass =
    size === "small"
      ? "px-4 sm:px-5 py-2 text-base sm:text-lg"
      : "px-5 sm:px-6 py-2.5 sm:py-3 text-xl sm:text-2xl"

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: -30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
      className={wrapperMarginClass}
    >
      <motion.div
        animate={inView ? {
          scale: [1, 1.02, 1],
        } : {}}
        transition={{
          duration: 3,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      >
        <div className="flex items-start gap-4 sm:gap-6">
          <div
            className={`relative bg-primary ${labelPaddingAndTextClass} text-white font-bold shadow-lg`}
            style={{
              clipPath: "polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))",
            }}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              {capitalizedTitle}
            </motion.div>

            {/* Decorative accent line */}
            <motion.div
              className="absolute bottom-0 left-0 h-0.5 bg-white/30"
              initial={{ width: 0 }}
              animate={inView ? { width: "100%" } : {}}
              transition={{ delay: 0.5, duration: 0.8 }}
            />
          </div>

          {subtitle && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-base sm:text-lg text-muted-foreground max-w-2xl self-center"
            >
              {subtitle}
            </motion.p>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}
