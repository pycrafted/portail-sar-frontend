"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { MessageCircle, X } from "lucide-react"
import Image from "next/image"

const welcomeMessages = [
  "Bonjour ! 👋",
  "Comment allez-vous ?",
  "Bienvenue sur le site de la SAR",
  "Je suis là pour vous accompagner dans votre découverte de notre entreprise.",
  "N'hésitez pas à explorer nos activités et nos projets !",
]

// Images du carrousel en arrière-plan
const carouselImages = [
  "/bateau.jpg",
  "/agent.jpg",
  "/labo.jpg",
  "/sapeur.png",
]

export default function WelcomeAvatar() {
  const [isVisible, setIsVisible] = useState(true)
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0)
  const [showChat, setShowChat] = useState(true)
  const [hasWelcomed, setHasWelcomed] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  useEffect(() => {
    // Démarrer la séquence de messages après un court délai
    const timer = setTimeout(() => {
      setHasWelcomed(true)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!hasWelcomed || !showChat) return

    // Changer de message toutes les 3 secondes
    const interval = setInterval(() => {
      setCurrentMessageIndex((prev) => {
        if (prev < welcomeMessages.length - 1) {
          return prev + 1
        }
        return prev // Garder le dernier message
      })
    }, 3000)

    return () => clearInterval(interval)
  }, [hasWelcomed, showChat])

  // Carrousel d'images en arrière-plan
  useEffect(() => {
    const carouselInterval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % carouselImages.length)
    }, 4000) // Changer d'image toutes les 4 secondes

    return () => clearInterval(carouselInterval)
  }, [])

  const handleClose = () => {
    setShowChat(false)
    setTimeout(() => setIsVisible(false), 500)
  }

  if (!isVisible) return null

  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end gap-4">
      <AnimatePresence>
        {showChat && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="relative"
          >
            {/* Bulle de dialogue */}
            <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-sm border-2 border-primary/20 relative">
              {/* Bouton fermer */}
              <button
                onClick={handleClose}
                className="absolute top-2 right-2 w-6 h-6 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                aria-label="Fermer"
              >
                <X size={14} className="text-gray-600" />
              </button>

              {/* Contenu du message */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentMessageIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="pr-6"
                >
                  <p className="text-gray-800 text-base leading-relaxed">
                    {welcomeMessages[currentMessageIndex]}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Indicateur de frappe */}
              {currentMessageIndex < welcomeMessages.length - 1 && (
                <motion.div
                  className="flex gap-1 mt-3"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      className="w-2 h-2 bg-primary rounded-full"
                      animate={{
                        y: [0, -8, 0],
                        opacity: [0.5, 1, 0.5],
                      }}
                      transition={{
                        duration: 0.6,
                        repeat: Number.POSITIVE_INFINITY,
                        delay: i * 0.2,
                      }}
                    />
                  ))}
                </motion.div>
              )}

              {/* Pointe de la bulle */}
              <div className="absolute -bottom-3 right-8 w-6 h-6 bg-white border-r-2 border-b-2 border-primary/20 transform rotate-45" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Avatar avec carrousel en arrière-plan */}
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.5 }}
        className="relative"
      >
        {/* Carrousel d'images en arrière-plan avec effet de tranches */}
        <div className="absolute inset-0 -z-10 w-20 h-20 rounded-full overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentImageIndex}
              initial={{ opacity: 0, scale: 1.2, rotate: -10 }}
              animate={{ opacity: 0.7, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.8, rotate: 10 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <Image
                src={carouselImages[currentImageIndex]}
                alt={`Image ${currentImageIndex + 1}`}
                fill
                className="object-cover rounded-full"
                unoptimized
              />
              {/* Overlay pour améliorer la visibilité */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-transparent to-transparent rounded-full" />
            </motion.div>
          </AnimatePresence>
          
          {/* Effet de tranches dynamique - masque circulaire avec tranches */}
          <div className="absolute inset-0 rounded-full overflow-hidden">
            {Array.from({ length: 8 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute inset-0"
                style={{
                  clipPath: `polygon(50% 50%, ${50 + 50 * Math.cos((i * Math.PI * 2) / 8 - Math.PI / 2)}% ${50 + 50 * Math.sin((i * Math.PI * 2) / 8 - Math.PI / 2)}%, ${50 + 50 * Math.cos(((i + 1) * Math.PI * 2) / 8 - Math.PI / 2)}% ${50 + 50 * Math.sin(((i + 1) * Math.PI * 2) / 8 - Math.PI / 2)}%)`,
                }}
                animate={{
                  opacity: [0.3, 0.8, 0.3],
                }}
                transition={{
                  duration: 2,
                  repeat: Number.POSITIVE_INFINITY,
                  delay: i * 0.2,
                  ease: "easeInOut",
                }}
              >
                <div className="absolute inset-0 bg-white/20" />
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          className="relative w-20 h-20 rounded-full bg-white shadow-xl border-4 border-primary overflow-hidden cursor-pointer z-10"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowChat(!showChat)}
        >
          {/* Image de l'avatar - vous pouvez remplacer par une vraie image */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-primary/20 flex items-center justify-center">
            {/* Avatar stylisé - remplacez par une vraie image si disponible */}
            <div className="w-full h-full flex items-center justify-center">
              <div className="w-12 h-12 rounded-full bg-white/80 flex items-center justify-center">
                <span className="text-2xl">👤</span>
              </div>
            </div>
          </div>
          
          {/* Badge de notification */}
          {!showChat && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-1 -right-1 w-6 h-6 bg-accent rounded-full flex items-center justify-center border-2 border-white"
            >
              <span className="text-white text-xs font-bold">!</span>
            </motion.div>
          )}

          {/* Animation de pulsation */}
          <motion.div
            className="absolute inset-0 rounded-full border-4 border-primary/30"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.5, 0, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          />
        </motion.div>
      </motion.div>
    </div>
  )
}

