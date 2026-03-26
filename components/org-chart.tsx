"use client"

import { useState, useRef, useLayoutEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronUp, User } from "lucide-react"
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

const getOrgData = (_tTitles: any, _tDepartments: any): Director => ({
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
          name: "Maimouna DIOP DIAGNE",
          titleKey: "directorCommercialMarketing",
          departmentKey: "commercial",
          email: "m.diop@sar.sn",
          photo: "/placeholder.svg",
        },
        {
          name: "Cheikh Sidi Yahya LY",
          titleKey: "directorQHSE",
          departmentKey: "qhse",
          email: "c.ly@sar.sn",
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
          photo: "/oumar yaya sow.jpg",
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

// ── Carte personne (style État des lieux) ────────────────────────────────────
function PersonCard({ person, level = 0 }: { person: Director; level?: number }) {
  const hasPhoto = person.photo && person.photo !== "/placeholder.svg"

  const cardWidth =
    level === 0 ? "w-48 sm:w-52 md:w-56"
    : level === 1 ? "w-36 sm:w-40 md:w-44"
    : "w-32 sm:w-36"

  const nameSize =
    level === 0 ? "text-sm font-bold"
    : level === 1 ? "text-xs font-bold"
    : "text-xs font-semibold"

  return (
    <motion.div className={`flex flex-col ${cardWidth}`}>
      {/* Photo */}
      <div className={`border-4 border-primary bg-gray-100 overflow-hidden w-full ${
        level === 0 ? "aspect-[3/3.2]" : "aspect-square"
      }`}>
        {hasPhoto ? (
          <Image
            src={person.photo}
            alt={person.name}
            width={224}
            height={224}
            className="w-full h-full object-cover object-top"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-50">
            <User
              className={`text-gray-300 ${
                level === 0 ? "w-16 h-16" : level === 1 ? "w-12 h-12" : "w-9 h-9"
              }`}
            />
          </div>
        )}
      </div>

      {/* Infos */}
      <div className="border border-t-0 border-neutral-200 bg-white px-3 py-2.5">
        {person.title && (
          <>
            <p className="text-[9px] font-semibold uppercase tracking-widest text-gray-400 leading-tight">
              {person.title}
            </p>
            <div className="h-0.5 w-6 bg-primary/70 mt-0.5 mb-1.5" aria-hidden />
          </>
        )}
        <p className={`text-gray-900 leading-snug ${nameSize}`}>{person.name}</p>
      </div>
    </motion.div>
  )
}

// ── DirectorCard (arbre hiérarchique) ────────────────────────────────────────
function DirectorCard({ director, level = 0 }: { director: Director; level?: number }) {
  const t = useTranslations('organigram')
  const [isExpanded] = useState(true)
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

  useLayoutEffect(() => {
    if (!hasSubordinates || !isExpanded) return

    const calculateLinePosition = () => {
      if (!containerRef.current || !buttonRef.current) return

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
          setLineStyle({ left: `${leftmostCenter}px`, width: `${width}px` })
        } else {
          setLineStyle(null)
        }
      } else {
        setLineStyle(null)
      }

      const buttonRect = buttonRef.current.getBoundingClientRect()
      const containerRect = containerRef.current.getBoundingClientRect()
      const distance = containerRect.top - buttonRect.bottom + 2
      setVerticalLineHeight(Math.max(0, distance))

      if (gridRef.current && gridRef.current.children.length > 0) {
        const firstChild = gridRef.current.children[0] as HTMLElement
        if (firstChild) {
          const firstChildRect = firstChild.getBoundingClientRect()
          const verticalDistance = firstChildRect.top - containerRect.top
          setVerticalLinesHeight(Math.max(8, verticalDistance))
        } else {
          setVerticalLinesHeight(8)
        }
      } else {
        setVerticalLinesHeight(8)
      }
    }

    const t1 = setTimeout(calculateLinePosition, 200)
    const t2 = setTimeout(calculateLinePosition, 400)
    const t3 = setTimeout(calculateLinePosition, 600)
    const t4 = setTimeout(calculateLinePosition, 900)

    window.addEventListener('resize', calculateLinePosition)
    const resizeObserver = new ResizeObserver(calculateLinePosition)
    if (containerRef.current) resizeObserver.observe(containerRef.current)
    if (buttonRef.current) resizeObserver.observe(buttonRef.current)
    if (gridRef.current) resizeObserver.observe(gridRef.current)

    return () => {
      clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4)
      window.removeEventListener('resize', calculateLinePosition)
      resizeObserver.disconnect()
    }
  }, [level, hasSubordinates, isExpanded, director.subordinates])

  return (
    <>
      <div className="relative flex flex-col items-center w-full overflow-visible" style={{ paddingBottom: '1.5rem' }}>
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: level * 0.05 }}
          className="relative"
        >
          <PersonCard person={director} level={level} />

          {/* Bouton expand — carré */}
          {hasSubordinates && (
            <motion.button
              ref={buttonRef}
              disabled
              className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-8 h-8 bg-accent flex items-center justify-center text-white shadow-md border-2 border-white z-10 cursor-default"
              aria-label={t('expand')}
            >
              <ChevronUp size={16} />
            </motion.button>
          )}
        </motion.div>

        {/* Ligne verticale depuis le bouton */}
        {hasSubordinates && isExpanded && verticalLineHeight > 0 && (
          <motion.div
            initial={{ scaleY: 0, opacity: 0 }}
            animate={{ scaleY: 1, opacity: 1 }}
            exit={{ scaleY: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute left-1/2 -translate-x-1/2 bg-primary hidden sm:block z-0"
            style={{
              top: 'calc(100% + 3rem)',
              height: `${Math.min(verticalLineHeight, 1000)}px`,
              width: '3px',
              transformOrigin: 'top',
              maxHeight: `${Math.min(verticalLineHeight, 1000)}px`,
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
              className="relative w-full mt-10 sm:mt-14 md:mt-16 overflow-visible"
            >
              {/* Ligne horizontale */}
              {lineStyle && (
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                  className="absolute top-0 bg-primary hidden sm:block z-10"
                  style={{
                    left: lineStyle.left,
                    width: lineStyle.width,
                    height: '3px',
                    top: '0px',
                    transform: 'translateX(0)',
                  }}
                />
              )}

              {/* Grille subordonnés */}
              {(() => {
                // niveau ≥ 1 : flex-row pour éviter que la grille CSS réduise les cartes
                const useFlexRow = level >= 1
                let gridCols = ""
                if (level === 0) {
                  gridCols = "grid-cols-1 sm:grid-cols-2 md:grid-cols-3"
                }
                return (
                  <div
                    ref={gridRef}
                    className={`${
                      useFlexRow
                        ? "flex flex-row flex-nowrap justify-center"
                        : `grid ${gridCols}`
                    } ${level === 0 ? "gap-10 sm:gap-14 md:gap-16 lg:gap-20" : "gap-6 sm:gap-8"} pt-6 sm:pt-8 md:pt-10 lg:pt-12 relative`}
                  >
                    {director.subordinates!.map((sub, index) => {
                      const isFirst = index === 0
                      const isLast = index === director.subordinates!.length - 1
                      const itemRef = isFirst ? firstElementRef : isLast ? lastElementRef : null
                      return (
                        <motion.div
                          key={index}
                          ref={itemRef}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.4, delay: 0.1 * index }}
                          className={`relative flex flex-col items-center ${useFlexRow ? "flex-shrink-0" : ""}`}
                        >
                          {/* Ligne verticale descente */}
                          {verticalLinesHeight > 0 && (
                            <motion.div
                              initial={{ scaleY: 0 }}
                              animate={{ scaleY: 1 }}
                              transition={{ duration: 0.3, delay: 0.2 + index * 0.05 }}
                              className="absolute left-1/2 -translate-x-1/2 bg-primary hidden sm:block z-0"
                              style={{
                                top: `-${verticalLinesHeight}px`,
                                height: `${verticalLinesHeight}px`,
                                width: '3px',
                                transformOrigin: 'bottom',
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

// ── Export principal ─────────────────────────────────────────────────────────
export default function OrgChart() {
  const tTitles = useTranslations('organigram.titles')
  const tDepartments = useTranslations('organigram.departments')
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const orgData = getOrgData(tTitles, tDepartments)

  const mapTranslations = (director: Director): Director => ({
    ...director,
    title: tTitles(director.titleKey),
    department: tDepartments(director.departmentKey),
    subordinates: director.subordinates?.map(mapTranslations),
  })

  const translatedOrgData = mapTranslations(orgData)

  const flattenDirectors = (director: Director): Director[] => [
    director,
    ...(director.subordinates?.flatMap(flattenDirectors) ?? []),
  ]

  const flatDirectors = flattenDirectors(translatedOrgData)

  return (
    <section ref={ref} className="pt-10 sm:pt-14 md:pt-20 pb-0 bg-white relative overflow-hidden w-full flex justify-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">

        {/* Vue mobile : grille de cards */}
        <div className="block sm:hidden">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-2 gap-4 justify-items-center"
          >
            {flatDirectors.map((director, index) => (
              <motion.div
                key={`${director.name}-${index}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.04 }}
              >
                <PersonCard person={director} level={1} />
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Vue tablette / desktop : arbre complet */}
        <div className="hidden sm:flex overflow-visible w-full justify-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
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
