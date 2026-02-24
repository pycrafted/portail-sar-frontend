"use client"

import { useState, useRef, useLayoutEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown, ChevronUp, Users, User } from "lucide-react"
import Image from "next/image"
import { useInView } from "react-intersection-observer"
import { useTranslations } from "next-intl"

interface Director {
  name: string
  titleKey: string
  title?: string
  departmentKey: string
  department?: string
  email?: string
  phone?: string
  photo: string
  subordinates?: Director[]
}

// Fonction pour obtenir les données de l'organigramme traduites
const getOrgData = (tTitles: any, tDepartments: any): Director => ({
  name: "Mamadou Abib DIOP",
  titleKey: "directorGeneral",
  departmentKey: "generalManagement",
  email: "dg@sar.sn",
  photo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/newDG-vlKEea6Nf5phcXVU9TAzTT0Wv6g1pX.jpg",
  subordinates: [
    {
      name: "Daouda KEBE",
      titleKey: "executiveDirectorOperations",
      departmentKey: "operations",
      email: "d.kebe@sar.sn",
      photo: "/placeholder.svg",
      subordinates: [
        {
          name: "Ousmane SEMBENE",
          titleKey: "directorTechnical",
          departmentKey: "technical",
          email: "o.sembene@sar.sn",
          photo: "/placeholder.svg",
        },
        {
          name: "Cheikh Sidi Yahya LY",
          titleKey: "directorQHSE",
          departmentKey: "qhse",
          email: "c.ly@sar.sn",
          photo: "/placeholder.svg",
        },
        {
          name: "Maimouna DIOP DIAGNE",
          titleKey: "directorCommercialMarketing",
          departmentKey: "commercial",
          email: "m.diop@sar.sn",
          photo: "/placeholder.svg",
        },
      ],
    },
    {
      name: "Oumy Fall",
      titleKey: "directorStrategy",
      departmentKey: "strategy",
      photo: "/placeholder.svg",
    },
    {
      name: "Souleymane SECK",
      titleKey: "executiveDirectorSupport",
      departmentKey: "support",
      email: "s.seck@sar.sn",
      photo: "/souleymane-seck.jpg",
      subordinates: [
        {
          name: "Oumar DIOUF",
          titleKey: "directorHumanResources",
          departmentKey: "hr",
          email: "o.diouf@sar.sn",
          photo: "/placeholder.svg",
        },
        {
          name: "Oumar Yaya SOW",
          titleKey: "directorFinancialAccounting",
          departmentKey: "finance",
          email: "o.sow@sar.sn",
          photo: "/placeholder.svg",
        },
        {
          name: "Idrissa CISSE",
          titleKey: "directorInformationSystemsTNI",
          departmentKey: "it",
          email: "i.cisse@sar.sn",
          photo: "/idrissa-cisse.jpg",
        },
      ],
    },
  ],
})

function PersonCircle({ person, level = 0 }: { person: Director; level?: number }) {
  // Tailles des cercles (DG > N-1 > N-2)
  const size = level === 0 ? 160 : level === 1 ? 130 : 95
  const textSize = level === 0 ? "text-base" : level === 1 ? "text-sm" : "text-xs"
  const titleSize = level === 0 ? "text-sm" : "text-xs"
  const hasPhoto = person.photo && person.photo !== "/placeholder.svg"

  return (
    <motion.div
      className="flex flex-col items-center"
    >
      {/* Cercle avec photo ou icône */}
      <div className="relative mb-3">
        <motion.div
          className={`relative rounded-full overflow-hidden border-4 flex items-center justify-center ${
            level === 0
              ? "border-accent shadow-xl"
              : level === 1
              ? "border-accent/80 shadow-lg"
              : "border-accent/60 shadow-md"
          } ${
            !hasPhoto ? "bg-gradient-to-br from-gray-200 to-gray-300" : "bg-gray-100"
          }`}
          style={{ width: size, height: size }}
        >
          {hasPhoto ? (
            <Image
              src={person.photo}
              alt={person.name}
              fill
              className="object-cover"
              sizes={`${size}px`}
            />
          ) : (
            <User 
              size={level === 0 ? 80 : level === 1 ? 65 : 42} 
              className="text-gray-500"
            />
          )}
        </motion.div>
        {/* Badge pour les n-1 avec subordonnés */}
        {person.subordinates && person.subordinates.length > 0 && (
          <motion.div
            className="absolute -bottom-1 -right-1 w-9 h-9 bg-accent rounded-full flex items-center justify-center text-white shadow-lg border-2 border-white"
          >
            <Users size={16} />
          </motion.div>
        )}
      </div>

      {/* Nom */}
      <h3 className={`font-bold text-gray-900 text-center mb-1 ${textSize} line-clamp-2 max-w-[180px] sm:max-w-[200px] md:max-w-[220px]`}>
        {person.name}
      </h3>

      {/* Poste — pas de line-clamp pour afficher le titre en entier (ex. Directrice commerciale et marketing) */}
      {person.title && (
        <p className={`text-accent font-semibold text-center ${titleSize} max-w-[200px] sm:max-w-[220px] md:max-w-[240px]`}>
          {person.title}
        </p>
      )}

      {/* Département masqué partout pour éviter la répétition avec le titre (rouge) */}
    </motion.div>
  )
}

function DirectorCard({ director, level = 0 }: { director: Director; level?: number }) {
  const t = useTranslations('organigram')
  const [isExpanded, setIsExpanded] = useState(level < 2)
  const hasSubordinates = director.subordinates && director.subordinates.length > 0
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const containerRef = useRef<HTMLDivElement>(null)
  const firstElementRef = useRef<HTMLDivElement>(null)
  const lastElementRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const [lineStyle, setLineStyle] = useState<{ left: string; width: string } | null>(null)
  const [verticalLineHeight, setVerticalLineHeight] = useState<number>(0)
  const [verticalLinesHeight, setVerticalLinesHeight] = useState<number>(0)

  // Calculer la position de la ligne horizontale et la hauteur de la ligne verticale
  useLayoutEffect(() => {
    if (!hasSubordinates || !isExpanded) {
      return
    }

    const calculateLinePosition = () => {
      if (!containerRef.current || !buttonRef.current) {
        return
      }

      // Calculer la ligne horizontale : du centre de l'élément le plus à gauche au centre de l'élément le plus à droite
      if (director.subordinates!.length >= 2 && gridRef.current && gridRef.current.children.length >= 2) {
        const containerRect = containerRef.current.getBoundingClientRect()
        const children = Array.from(gridRef.current.children) as HTMLElement[]
        let leftmostCenter = Infinity
        let rightmostCenter = -Infinity
        for (const child of children) {
          const rect = child.getBoundingClientRect()
          const centerX = rect.left - containerRect.left + rect.width / 2
          if (centerX < leftmostCenter) leftmostCenter = centerX
          if (centerX > rightmostCenter) rightmostCenter = centerX
        }
        const width = rightmostCenter - leftmostCenter
        if (width > 0 && Number.isFinite(leftmostCenter) && Number.isFinite(rightmostCenter)) {
          setLineStyle({
            left: `${leftmostCenter}px`,
            width: `${width}px`
          })
        } else {
          setLineStyle(null)
        }
      } else {
        setLineStyle(null)
      }

      // Calculer la hauteur de la ligne verticale depuis le bouton jusqu'à la ligne horizontale
      const buttonRect = buttonRef.current.getBoundingClientRect()
      const containerRect = containerRef.current.getBoundingClientRect()
      
      // La ligne horizontale est en top-0 du conteneur (4px d'épaisseur), donc la distance est la différence entre le bas du bouton et le centre de la ligne horizontale
      const distance = containerRect.top - buttonRect.bottom + 2 // +2 pour arriver au centre de la ligne (4px d'épaisseur, centre = 2px)
      setVerticalLineHeight(Math.max(0, distance))

      // Calculer la hauteur des lignes verticales depuis la ligne horizontale jusqu'aux éléments
      if (gridRef.current && gridRef.current.children.length > 0) {
        const firstChild = gridRef.current.children[0] as HTMLElement
        if (firstChild) {
          const firstChildRect = firstChild.getBoundingClientRect()
          // La distance entre top-0 (ligne horizontale) et le haut du premier élément
          const verticalDistance = firstChildRect.top - containerRect.top
          // S'assurer que la hauteur est au moins égale au padding-top de la grille (réduit)
          const minHeight = 8 // pt-2 = 0.5rem = 8px (réduit pour rapprocher les cercles)
          setVerticalLinesHeight(Math.max(minHeight, verticalDistance))
        } else {
          // Si pas d'éléments encore, utiliser une hauteur par défaut
          setVerticalLinesHeight(8)
        }
      } else {
        // Valeur par défaut si la grille n'est pas encore rendue
        setVerticalLinesHeight(8)
      }
    }

    // Attendre que les éléments soient rendus (plusieurs délais pour grille 2 ou 3 colonnes)
    const timeoutId = setTimeout(calculateLinePosition, 200)
    const timeoutId2 = setTimeout(calculateLinePosition, 400)
    const timeoutId3 = setTimeout(calculateLinePosition, 600)
    const timeoutId4 = setTimeout(calculateLinePosition, 900)

    window.addEventListener('resize', calculateLinePosition)
    const resizeObserver = new ResizeObserver(calculateLinePosition)
    if (containerRef.current) {
      resizeObserver.observe(containerRef.current)
    }
    if (buttonRef.current) {
      resizeObserver.observe(buttonRef.current)
    }
    if (gridRef.current) {
      resizeObserver.observe(gridRef.current)
    }

    return () => {
      clearTimeout(timeoutId)
      clearTimeout(timeoutId2)
      clearTimeout(timeoutId3)
      clearTimeout(timeoutId4)
      window.removeEventListener('resize', calculateLinePosition)
      resizeObserver.disconnect()
    }
  }, [level, hasSubordinates, isExpanded, director.subordinates])

  return (
    <>
      <div className="flex flex-col items-center w-full overflow-hidden" style={{ paddingBottom: '1.5rem' }}>
        <motion.div
          ref={ref}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.5, delay: level * 0.05 }}
          className="relative"
        >
          <PersonCircle person={director} level={level} />

          {/* Bouton expand/collapse */}
          {hasSubordinates && (
            <motion.button
              ref={buttonRef}
              onClick={(e) => {
                e.stopPropagation()
                setIsExpanded(!isExpanded)
              }}
              className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-8 h-8 bg-accent rounded-full flex items-center justify-center text-white hover:bg-accent/80 transition-all shadow-lg border-2 border-white z-10"
              aria-label={isExpanded ? t('collapse') : t('expand')}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                animate={{ rotate: isExpanded ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </motion.div>
            </motion.button>
          )}
        </motion.div>

        {/* Ligne verticale depuis le bouton jusqu'aux subordonnés */}
        {hasSubordinates && isExpanded && verticalLineHeight > 0 && (
          <motion.div
            initial={{ scaleY: 0, opacity: 0 }}
            animate={{ scaleY: 1, opacity: 1 }}
            exit={{ scaleY: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute left-1/2 -translate-x-1/2 bg-accent rounded-full hidden sm:block z-0"
            style={{
              top: 'calc(100% + 3rem)', // Après le PersonCircle + espace du bouton (-bottom-12 = 3rem)
              height: `${Math.min(verticalLineHeight, 1000)}px`, // Limiter la hauteur maximale
              width: '4px',
              transformOrigin: 'top',
              // S'assurer que la ligne ne dépasse pas en bas
              maxHeight: `${Math.min(verticalLineHeight, 1000)}px`,
              // S'assurer que la ligne est contenue
              willChange: 'transform'
            }}
          />
        )}

        {/* Subordonnés */}
        <AnimatePresence>
          {hasSubordinates && isExpanded && (
            <motion.div
              ref={containerRef}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="relative w-full mt-10 sm:mt-14 md:mt-16 overflow-hidden"
            >
              {/* Ligne horizontale de connexion */}
              {lineStyle ? (
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                  className="absolute top-0 bg-accent hidden sm:block z-10"
                  style={{
                    left: lineStyle.left,
                    width: lineStyle.width,
                    height: '4px',
                    top: '0px', // Position exacte au top-0 du conteneur
                    // La ligne doit s'arrêter exactement au centre, sans dépasser
                    transform: 'translateX(0)' // Pas de translation pour un positionnement exact
                  }}
                />
              ) : null}

              {/* Grille responsive pour tous les niveaux - adaptée au nombre d'éléments */}
              {(() => {
                const numSubordinates = director.subordinates!.length
                // Calculer le nombre de colonnes optimal selon le niveau et le nombre d'éléments
                // Responsive : 1 colonne sur mobile très petit, 2 sur mobile, puis selon le niveau
                let gridCols = ""
                if (level === 0) {
                  // Pour le DG : 3 colonnes (Daouda, Souleymane, Oumy Fall) - 1 sur mobile très petit
                  gridCols = "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                } else if (level === 1) {
                  // Pour les N-1 : 3 colonnes (3 subordonnés chacun) - 1 sur mobile, 2 sur tablette, 3 sur desktop
                  gridCols = "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                } else {
                  // Pour les autres niveaux : adaptatif selon le nombre
                  if (numSubordinates <= 2) {
                    gridCols = "grid-cols-1 sm:grid-cols-2"
                  } else if (numSubordinates <= 3) {
                    gridCols = "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                  } else {
                    gridCols = "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
                  }
                }
                
                return (
                  <div ref={gridRef} className={`grid ${gridCols} gap-4 sm:gap-6 md:gap-8 lg:gap-10 pt-6 sm:pt-8 md:pt-10 lg:pt-12 relative w-full`}>
                    {director.subordinates!.map((sub, index) => {
                      const isFirst = index === 0
                      const isLast = index === director.subordinates!.length - 1
                      const ref = (isFirst ? firstElementRef : isLast ? lastElementRef : null)
                      return (
                        <motion.div
                          key={index}
                          ref={ref}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.4, delay: 0.1 * index }}
                          className="relative flex flex-col items-center"
                        >
                          {/* Ligne verticale depuis la ligne horizontale jusqu'à chaque subordonné */}
                          {verticalLinesHeight > 0 && (
                            <motion.div
                              initial={{ scaleY: 0 }}
                              animate={{ scaleY: 1 }}
                              transition={{ duration: 0.3, delay: 0.2 + index * 0.05 }}
                              className="absolute left-1/2 -translate-x-1/2 bg-accent hidden sm:block rounded-full z-0"
                              style={{
                                top: `-${verticalLinesHeight}px`, // Remonter jusqu'à la ligne horizontale (top-0 du conteneur)
                                height: `${verticalLinesHeight}px`, // Hauteur jusqu'à l'élément
                                width: '4px',
                                transformOrigin: 'bottom'
                              }}
                            />
                          )}
                          <DirectorCard director={sub} level={level + 1} />
                        </motion.div>
                      )
                    })}
                  </div>
                )
              })()}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  )
}

export default function OrgChart() {
  const t = useTranslations('organigram')
  const tTitles = useTranslations('organigram.titles')
  const tDepartments = useTranslations('organigram.departments')
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  // Obtenir les données traduites et mapper les clés aux traductions
  const orgData = getOrgData(tTitles, tDepartments)
  
  // Fonction récursive pour mapper les traductions
  const mapTranslations = (director: Director): Director => ({
    ...director,
    title: tTitles(director.titleKey),
    department: tDepartments(director.departmentKey),
    subordinates: director.subordinates?.map(mapTranslations)
  })
  
  const translatedOrgData = mapTranslations(orgData)

  return (
    <section className="py-10 sm:py-14 md:py-20 pb-8 bg-white relative overflow-hidden w-full flex justify-center min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex justify-center">
        <div className="overflow-hidden w-full flex justify-center" style={{ paddingBottom: '1.5rem' }}>
          <motion.div
            ref={ref}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="flex justify-center items-center w-full"
          >
            <DirectorCard director={translatedOrgData} />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
