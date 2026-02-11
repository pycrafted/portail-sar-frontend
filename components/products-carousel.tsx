"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, Droplet, Flame, Zap, Wind } from "lucide-react"

const products = [
  {
    name: "Essence Super",
    icon: Flame,
    description: "Carburant haute performance pour véhicules légers",
    specs: ["Indice d'octane 91+", "Faible teneur en soufre", "Additifs détergents"],
    color: "from-orange-500 to-red-500",
  },
  {
    name: "Gasoil",
    icon: Droplet,
    description: "Diesel de qualité supérieure pour moteurs robustes",
    specs: ["Cétane élevé", "Filtration avancée", "Performance optimale"],
    color: "from-blue-500 to-cyan-500",
  },
  {
    name: "Kérosène",
    icon: Zap,
    description: "Combustible aviation et usage domestique",
    specs: ["Pureté maximale", "Combustion propre", "Normes internationales"],
    color: "from-purple-500 to-pink-500",
  },
  {
    name: "Fuel Oil",
    icon: Wind,
    description: "Combustible industriel haute efficacité",
    specs: ["Viscosité contrôlée", "Pouvoir calorifique élevé", "Usage industriel"],
    color: "from-gray-600 to-gray-800",
  },
]

export default function ProductsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1)
      setCurrentIndex((prev) => (prev + 1) % products.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.8,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.8,
    }),
  }

  const paginate = (newDirection: number) => {
    setDirection(newDirection)
    setCurrentIndex((prev) => (prev + newDirection + products.length) % products.length)
  }

  const currentProduct = products[currentIndex]
  const Icon = currentProduct.icon

  return (
    <div className="relative h-[500px] flex items-center justify-center overflow-hidden bg-gradient-to-br from-background to-muted rounded-2xl">
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={currentIndex}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.2 },
            scale: { duration: 0.4 },
          }}
          className="absolute w-full max-w-2xl px-8"
        >
          <div className={`bg-gradient-to-br ${currentProduct.color} p-12 rounded-3xl shadow-2xl text-white`}>
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mb-6 backdrop-blur-sm"
            >
              <Icon size={40} />
            </motion.div>

            <motion.h3
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-4xl font-bold mb-4"
            >
              {currentProduct.name}
            </motion.h3>

            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-xl mb-6 opacity-90"
            >
              {currentProduct.description}
            </motion.p>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="space-y-2"
            >
              {currentProduct.specs.map((spec, index) => (
                <motion.div
                  key={index}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  className="flex items-center gap-2"
                >
                  <div className="w-2 h-2 bg-white rounded-full" />
                  <span className="text-white/90">{spec}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      <button
        onClick={() => paginate(-1)}
        className="absolute left-4 z-10 p-3 bg-white/10 backdrop-blur-md rounded-full hover:bg-white/20 transition-all hover:scale-110"
      >
        <ChevronLeft size={24} className="text-white" />
      </button>

      <button
        onClick={() => paginate(1)}
        className="absolute right-4 z-10 p-3 bg-white/10 backdrop-blur-md rounded-full hover:bg-white/20 transition-all hover:scale-110"
      >
        <ChevronRight size={24} className="text-white" />
      </button>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {products.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setDirection(index > currentIndex ? 1 : -1)
              setCurrentIndex(index)
            }}
            className={`w-2 h-2 rounded-full transition-all ${
              index === currentIndex ? "bg-white w-8" : "bg-white/50 hover:bg-white/75"
            }`}
          />
        ))}
      </div>
    </div>
  )
}
