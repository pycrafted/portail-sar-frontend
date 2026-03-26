"use client"

import {
  Users2,
  Award,
  Shield,
  Heart,
  Users,
  CheckCircle,
  TrendingUp,
  Calendar,
  Briefcase,
  Ship,
  FilePenLine as Pipeline,
  Anchor,
  Globe,
  MapPin,
  FileText,
  Gavel,
  Handshake,
  Leaf,
  FlaskConical,
} from "lucide-react"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { useTranslations } from 'next-intl'
import SectionLabel from "@/components/section-label"
import ValuesSection from "@/components/values-section"
import VisiteGuideeBlock from "@/components/visite-guidee-block"
import OrgChart from "@/components/org-chart"
import CeoMessageEntreprise from "@/components/ceo-message-entreprise"
import { useState } from "react"

export default function EntreprisePage() {
  const t = useTranslations('entreprise')
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [ref2, inView2] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [ref3, inView3] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [ref4, inView4] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [ref5] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [hoveredSegment, setHoveredSegment] = useState<{ name: string; percentage: number; color: string } | null>(null)
  // Données des actionnaires
  const shareholders = [
    { name: "Petrosen", percentage: 83.7, color: "#C0392B" },
    { name: "Sahara", percentage: 15.1, color: "#1A3A6B" },
    { name: "Locafrique", percentage: 0.9, color: "#D4922A" },
    { name: "Total", percentage: 0.2, color: "#7A8FA0" },
  ]

  // Historique complet
  const timeline = [
    {
      year: "1961",
      event: "Création de la SAR",
      description: "Fondation de la Société Africaine de Raffinage",
    },
    {
      year: "31/10/1963",
      event: "Démarrage des opérations",
      description: "Début effectif des activités de raffinage avec une capacité initiale de 600 000 tonnes/an",
    },
    {
      year: "27/01/1964",
      event: "Inauguration officielle",
      description: "Inauguration par le Président Léopold Sédar Senghor",
    },
    {
      year: "1975",
      event: "Première expansion",
      description: "Extension de la capacité à 750 000 tonnes/an",
    },
    {
      year: "1987",
      event: "Unité récupération butane",
      description: "Installation du système TDC 2000",
    },
    {
      year: "2004",
      event: "Certification ISO 9001",
      description: "Obtention de la certification qualité internationale",
    },
    {
      year: "2009",
      event: "Entrée dans SENSTOCK",
      description: "Participation à 20% dans SENSTOCK (167 000 m³)",
    },
    {
      year: "2022",
      event: "Expansion majeure",
      description: "Projet ACATBS - Augmentation de la capacité à 1,5 million de tonnes/an",
    },
    {
      year: "2025",
      event: "Brut Sangomar raffiné",
      description: "Premier traitement du pétrole brut local Sangomar avec succès",
    },
  ]

  // Valeurs d'entreprise
  const values = [
    {
      icon: Shield,
      title: "Sécurité",
      slogan: "Tolérance zéro",
      description: "Priorité absolue à tous les niveaux, visant à protéger les personnes et les biens. 3269 jours sans accident avec arrêt.",
      details: [
        "Protection des collaborateurs",
        "Conditionne la pérennité des opérations",
        "Vigilance de tous les instants",
        "Plan d'Opération Interne (POI)",
        "Exercices de simulation réguliers",
      ],
      color: "from-red-500 to-red-600",
    },
    {
      icon: Heart,
      title: "Intégrité & Éthique",
      slogan: "Agir avec droiture",
      description: "Bannit tout comportement frauduleux ou compromettant. Garantit la confiance des partenaires.",
      details: [
        "Code d'éthique strict",
        "Zéro corruption",
        "Zéro fraude",
        "Transparence totale",
        "Réputation irréprochable",
      ],
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: Users,
      title: "Esprit d'équipe",
      slogan: "Ensemble plus forts",
      description: "Collaboration de tous pour atteindre des objectifs collectifs dans un environnement à haut risque.",
      details: [
        "Collaboration multi-métiers",
        "Objectifs collectifs",
        "Cohésion interne",
        "Travail en synergie",
        "Culture de solidarité",
      ],
      color: "from-green-500 to-green-600",
    },
    {
      icon: CheckCircle,
      title: "Sens des responsabilités",
      slogan: "Garants de nos engagements",
      description: "Chaque collaborateur doit répondre de ses actes et de leurs impacts.",
      details: [
        "Accountability individuelle",
        "Conscience des conséquences",
        "Engagement personnel",
        "Fiabilité",
        "Responsabilité sociale",
      ],
      color: "from-purple-500 to-purple-600",
    },
    {
      icon: TrendingUp,
      title: "Performance",
      slogan: "L'excellence est notre standard",
      description: "Culture du résultat et démarche d'amélioration continue focalisée sur le résultat.",
      details: [
        "Amélioration continue",
        "Culture du résultat",
        "Exigence de progrès",
        "Compétitivité",
        "Excellence opérationnelle",
      ],
      color: "from-orange-500 to-orange-600",
    },
  ]

  // Certifications
  const certifications = [
    {
      name: "ISO 9001",
      description: "Management de la qualité",
      detail: "Démontre la capacité à fournir de manière constante des produits conformes aux exigences des clients et à la réglementation",
      icon: Award,
    },
    {
      name: "ISO 14001",
      description: "Management environnemental",
      detail: "Atteste de la maîtrise des impacts environnementaux et de l'engagement à améliorer la performance écologique",
      icon: Leaf,
    },
    {
      name: "ISO 45001",
      description: "Santé et sécurité au travail",
      detail: "Garantit la mise en place d'un management efficace pour la santé et la sécurité au travail",
      icon: Shield,
    },
    {
      name: "ISO 17025",
      description: "Compétence des laboratoires",
      detail: "Encadre la compétence technique et garantit la fiabilité des résultats d'analyses du laboratoire",
      icon: FlaskConical,
    },
  ]


  // Directions et services
  const directions = [
    {
      name: "Direction Générale",
      leader: "Mamadou Abib Diop",
      role: "Directeur Général",
      description: "Ingénieur en génie des procédés, nommé en mai 2024",
    },
    {
      name: "Direction Technique",
      description: "Maintenance des équipements et fiabilité des installations",
    },
    {
      name: "Direction Commerciale",
      description: "Achat du pétrole brut, commercialisation des produits finis et gestion du fret",
    },
    {
      name: "Direction Financière et Comptable",
      description: "Gestion des ressources financières, comptabilité et contrôle de gestion",
    },
    {
      name: "Direction de la Stratégie et du Développement",
      description: "Pilotage des projets de modernisation et développement",
    },
    {
      name: "Direction Sécurité et Contrôle",
      description: "Protection des personnes, intégrité des équipements, environnement et sûreté",
    },
    {
      name: "Direction de l'Audit et du Contrôle (DAC)",
      description: "Évaluation et amélioration de l'efficacité des processus de management",
    },
    {
      name: "Service Juridique",
      description: "Conformité légale, gestion des contrats et contentieux",
    },
  ]

  // Partenaires institutionnels
  const partners = [
    { name: "Ministère des Énergies, du Pétrole et des Mines", role: "Tutelle" },
    { name: "PETROSEN", role: "Société des pétroles du Sénégal" },
    { name: "COS-Petrogaz", role: "Comité d'Orientation Stratégique" },
    { name: "Marine nationale", role: "Tests de sûreté" },
    { name: "HAASMAR", role: "Coordination de la Sécurité maritime" },
    { name: "DEEC", role: "Direction de l'Environnement et des Établissements Classés" },
  ]

  return (
    <main className="pt-20 bg-white" style={{ backgroundColor: '#ffffff' }}>
      {/* Mot du Directeur général – contenu spécifique à la page Entreprise */}
      <CeoMessageEntreprise />
      {/* Mission & Vision */}
      <section className="pt-8 sm:pt-10 md:pt-12 pb-8 sm:pb-10 md:pb-12 bg-slate-50">
        <div className="max-w-[98%] mx-auto px-2 sm:px-4 lg:px-6">
          <div className="max-w-[98%] mx-auto">
            <SectionLabel title={t('missionVision.sectionTitle')} size="small" variant="overline" />
                </div>
              </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 sm:mt-12 md:mt-16">
                <div className="grid md:grid-cols-2 gap-6 sm:gap-8 md:gap-10 lg:gap-12">
                  {/* Mission */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0, ease: [0.25, 0.46, 0.45, 0.94] }}
                    viewport={{ once: true }}
                    className="bg-white p-6 md:p-8 border border-neutral-200 border-l-4 border-l-primary h-full flex flex-col transition-shadow duration-300 hover:shadow-md"
                  >
                    <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">{t('missionVision.mission.title')}</p>
                    <div className="h-0.5 w-10 bg-primary/70 rounded-full mb-4" aria-hidden />
                    <p className="text-sm text-neutral-600 leading-relaxed mb-5">
                      {t('missionVision.mission.description')}
                    </p>
                    <ul className="space-y-2 flex-1">
                      {[t('missionVision.mission.point1'), t('missionVision.mission.point2'), t('missionVision.mission.point3')].map((point, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-neutral-700 leading-relaxed">
                          <span className="flex-shrink-0 text-primary/50 mt-0.5">—</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>

                  {/* Vision */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
                    viewport={{ once: true }}
                    className="bg-white p-6 md:p-8 border border-neutral-200 border-l-4 border-l-primary h-full flex flex-col transition-shadow duration-300 hover:shadow-md"
                  >
                    <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">{t('missionVision.vision.title')}</p>
                    <div className="h-0.5 w-10 bg-primary/70 rounded-full mb-4" aria-hidden />
                    <p className="text-sm text-neutral-600 leading-relaxed mb-5">
                      {t('missionVision.vision.description')}
                    </p>
                    <div className="bg-primary/5 border-l-4 border-primary text-gray-900 p-4 sm:p-5 mb-5 self-start w-full max-w-xs">
                      <div className="text-2xl sm:text-3xl font-bold mb-1">
                        {t('missionVision.vision.sar20').split('SAR 2').map((part, index, array) =>
                          index === array.length - 1 ? part : (
                            <span key={index}>{part}<span className="text-primary">SAR 2</span></span>
                          )
                        )}
                      </div>
                      <div className="text-sm opacity-80">{t('missionVision.vision.sar20Subtitle')}</div>
                    </div>
                    <ul className="space-y-2 flex-1">
                      {[t('missionVision.vision.point1'), t('missionVision.vision.point2'), t('missionVision.vision.point3')].map((point, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-neutral-700 leading-relaxed">
                          <span className="flex-shrink-0 text-primary/50 mt-0.5">—</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </div>
              </div>
      </section>

      <ValuesSection />

      {/* Gouvernance */}
      <section className="pt-8 sm:pt-10 md:pt-12 pb-2 bg-slate-50" ref={ref2}>
        <div className="max-w-[98%] mx-auto px-2 sm:px-4 lg:px-6">
          <div className="max-w-[98%] mx-auto">
            <SectionLabel title={t('governance.sectionTitle')} size="small" variant="overline" />
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 sm:mt-12 md:mt-16">

          {/* Ligne 1 : Tutelle | Ministre */}
          <div className="grid md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 mb-6 sm:mb-8 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0, ease: [0.25, 0.46, 0.45, 0.94] }}
              viewport={{ once: true }}
              className="bg-white p-4 sm:p-5 md:p-6 border border-neutral-200 border-l-4 border-l-primary h-full flex flex-col transition-shadow duration-300 hover:shadow-md"
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">{t('governance.tutelle.label')}</p>
              <div className="h-0.5 w-10 bg-primary/70 rounded-full mb-3" aria-hidden />
              <h3 className="text-lg sm:text-xl font-bold mb-2 text-gray-900">{t('governance.tutelle.title')}</h3>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed flex-1">{t('governance.tutelle.description')}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
              viewport={{ once: true }}
              className="bg-white p-4 sm:p-5 md:p-6 border border-neutral-200 border-l-4 border-l-primary h-full flex flex-col transition-shadow duration-300 hover:shadow-md"
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">{t('governance.ministre.label')}</p>
              <div className="h-0.5 w-10 bg-primary/70 rounded-full mb-3" aria-hidden />
              <h3 className="text-lg sm:text-xl font-bold mb-2 text-gray-900">{t('governance.ministre.title')}</h3>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed flex-1">{t('governance.ministre.description')}</p>
            </motion.div>
          </div>

          {/* Ligne 2 : PCA + DG (gauche) | Actionnariat (droite) */}
          <div className="grid md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 mb-8 sm:mb-10 md:mb-12 items-stretch">
            {/* Colonne gauche : PCA au-dessus, DG en-dessous */}
            <div className="flex flex-col gap-4 sm:gap-6 md:gap-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0, ease: [0.25, 0.46, 0.45, 0.94] }}
                viewport={{ once: true }}
                className="bg-white p-4 sm:p-6 md:p-8 border border-neutral-200 border-l-4 border-l-primary transition-shadow duration-300 hover:shadow-md"
              >
                <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">
                  <span className="sm:hidden">PCA</span>
                  <span className="hidden sm:inline">{t('governance.president.role')}</span>
                </p>
                <div className="h-0.5 w-10 bg-primary/70 rounded-full mb-3" aria-hidden />
                <h3 className="text-lg sm:text-xl font-bold mb-2 text-gray-900">{t('governance.president.name')}</h3>
                <p className="text-xs sm:text-sm text-neutral-600">{t('governance.president.description')}</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
                viewport={{ once: true }}
                className="bg-white p-4 sm:p-6 md:p-8 border border-neutral-200 border-l-4 border-l-primary transition-shadow duration-300 hover:shadow-md"
              >
                <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">{t('governance.directorGeneral.role')}</p>
                <div className="h-0.5 w-10 bg-primary/70 rounded-full mb-3" aria-hidden />
                <h3 className="text-lg sm:text-xl font-bold mb-2 text-gray-900">{t('governance.directorGeneral.name')}</h3>
                <p className="text-xs sm:text-sm text-neutral-600 mb-2 sm:mb-3">{t('governance.directorGeneral.description')}</p>
                <p className="text-xs sm:text-sm italic text-gray-500">"{t('governance.directorGeneral.quote')}"</p>
              </motion.div>
            </div>

            {/* Colonne droite : Actionnariat */}
            <div className="h-full">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8, y: 50, rotateX: -15 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
                    transition={{ duration: 0.7, delay: 0.15, type: "spring", stiffness: 100 }}
                    viewport={{ once: true }}
                    className="h-full"
                  >
                    <div className="bg-white p-4 sm:p-6 md:p-8 border border-neutral-200 border-l-4 border-l-primary h-full transition-shadow duration-300 hover:shadow-md">
                        <div className="mb-4 sm:mb-6">
                          <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">
                            {t('governance.shareholding.label')}
                          </p>
                          <div className="h-0.5 w-10 bg-primary/70 rounded-full mb-3" aria-hidden />
                          <h3 className="text-lg sm:text-xl font-bold mb-1 text-gray-900">{t('governance.shareholding.title')}</h3>
                        </div>
                        <div className="grid md:grid-cols-2 gap-6 sm:gap-8 items-center">
                          {/* Donut chart animé */}
                          <div className="flex items-center justify-center">
                            <div className="relative w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64">
                              <svg
                                viewBox="0 0 200 200"
                                className="w-full h-full"
                                onMouseLeave={() => setHoveredSegment(null)}
                              >
                                {/* Anneau de fond */}
                                <circle cx="100" cy="100" r="70" fill="none" stroke="#f1f5f9" strokeWidth="26" />

                                {/* Segments animés */}
                                {(() => {
                                  const circumference = 2 * Math.PI * 70
                                  let cumulativeAngle = -90
                                  return shareholders.map((s, i) => {
                                    const segAngle = (s.percentage / 100) * 360
                                    const rotAngle = cumulativeAngle
                                    cumulativeAngle += segAngle
                                    const segLength = (s.percentage / 100) * circumference
                                    const isHovered = hoveredSegment?.name === s.name
                                    return (
                                      <g key={s.name} transform={`rotate(${rotAngle}, 100, 100)`}>
                                        <motion.circle
                                          cx="100" cy="100" r="70"
                                          fill="none"
                                          stroke={s.color}
                                          initial={{ strokeDasharray: `0 ${circumference}`, opacity: 0 }}
                                          animate={inView2
                                            ? { strokeDasharray: `${segLength} ${circumference}`, opacity: 1 }
                                            : { strokeDasharray: `0 ${circumference}`, opacity: 0 }
                                          }
                                          transition={{
                                            strokeDasharray: { duration: 1.6, delay: i * 0.35, ease: [0.25, 0.46, 0.45, 0.94] },
                                            opacity: { duration: 0.4, delay: i * 0.35 },
                                          }}
                                          style={{
                                            cursor: 'pointer',
                                            strokeWidth: isHovered ? 34 : 26,
                                            filter: isHovered ? `drop-shadow(0 0 10px ${s.color}BB)` : 'none',
                                            transition: 'stroke-width 0.25s ease, filter 0.25s ease',
                                          }}
                                          onMouseEnter={() => setHoveredSegment(s)}
                                        />
                                      </g>
                                    )
                                  })
                                })()}

                                {/* Cercle blanc central */}
                                <circle cx="100" cy="100" r="57" fill="white" />
                              </svg>

                              {/* Label central animé */}
                              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                <motion.div
                                  key={hoveredSegment?.name ?? 'default'}
                                  initial={{ opacity: 0, scale: 0.8 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  transition={{ duration: 0.22, ease: 'easeOut' }}
                                  className="text-center px-2"
                                >
                                  {hoveredSegment ? (
                                    <>
                                      <p className="text-[11px] font-semibold text-gray-500 leading-none mb-1 truncate max-w-[90px]">
                                        {hoveredSegment.name}
                                      </p>
                                      <p className="text-2xl sm:text-3xl font-bold leading-none tabular-nums" style={{ color: hoveredSegment.color }}>
                                        {hoveredSegment.percentage}%
                                      </p>
                                    </>
                                  ) : (
                                    <>
                                      <p className="text-[10px] font-semibold text-gray-400 leading-none mb-1 uppercase tracking-widest">
                                        Capital
                                      </p>
                                      <p className="text-xl font-bold text-gray-700 leading-none">100%</p>
                                    </>
                                  )}
                                </motion.div>
                              </div>
                            </div>
                          </div>

                          {/* Légende avec barres animées */}
                          <div className="space-y-4 sm:space-y-5">
                            {shareholders.map((s, i) => (
                              <motion.div
                                key={s.name}
                                initial={{ opacity: 0, x: 20 }}
                                animate={inView2 ? { opacity: 1, x: 0 } : {}}
                                transition={{ duration: 0.5, delay: 0.3 + i * 0.15 }}
                                className="cursor-pointer"
                                onMouseEnter={() => setHoveredSegment(s)}
                                onMouseLeave={() => setHoveredSegment(null)}
                              >
                                <div className="flex items-center justify-between mb-1.5">
                                  <div className="flex items-center gap-2">
                                    <motion.span
                                      className="inline-block w-3 h-3 rounded-full flex-shrink-0"
                                      style={{ backgroundColor: s.color }}
                                      animate={{ scale: hoveredSegment?.name === s.name ? 1.5 : 1 }}
                                      transition={{ duration: 0.2 }}
                                    />
                                    <span className="text-sm font-semibold text-gray-800">{s.name}</span>
                                  </div>
                                  <motion.span
                                    className="text-sm font-bold tabular-nums"
                                    style={{ color: s.color }}
                                    animate={{ scale: hoveredSegment?.name === s.name ? 1.15 : 1 }}
                                    transition={{ duration: 0.2 }}
                                  >
                                    {s.percentage}%
                                  </motion.span>
                                </div>
                                <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                                  <motion.div
                                    className="h-full rounded-full"
                                    style={{ backgroundColor: s.color }}
                                    initial={{ width: '0%' }}
                                    animate={inView2 ? { width: `${Math.max(s.percentage, 3)}%` } : { width: '0%' }}
                                    transition={{ duration: 1.5, delay: 0.5 + i * 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
                                  />
                                </div>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                    </div>
                  </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Organigramme */}
      <section className="pt-8 sm:pt-10 md:pt-12 pb-0 bg-white" id="organigramme">
        <div className="max-w-[98%] mx-auto px-2 sm:px-4 lg:px-6">
          <div className="max-w-[98%] mx-auto">
            <SectionLabel title={t('orgChart.sectionTitle')} size="small" variant="overline" />
          </div>
        </div>
        <div className="w-full mt-0">
          <OrgChart />
        </div>
      </section>

      {/* État des lieux — style aligné sur Composantes du projet */}
      <section id="etat-des-lieux" className="pt-8 sm:pt-10 md:pt-12 pb-8 sm:pb-10 md:pb-12 bg-slate-50 overflow-hidden" ref={ref5}>
        <div className="px-2 sm:px-4 lg:px-6">
          <div className="max-w-[98%] mx-auto">
            <SectionLabel title={t('stateOfPlay.sectionTitle')} size="small" variant="overline" />
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 sm:mt-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-stretch">
            {/* Colonne gauche : Raffinerie de Mbao */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="bg-white p-6 md:p-8 border border-neutral-200 border-l-4 border-l-primary h-full flex flex-col transition-shadow duration-300 hover:shadow-md"
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">{t('stateOfPlay.raffinerie.title')}</p>
              <div className="h-0.5 w-10 bg-primary/70 rounded-full mb-3" aria-hidden />
              <p className="text-sm text-neutral-600 leading-relaxed mb-5">
                {t('stateOfPlay.raffinerie.intro')}
              </p>
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">
                {t('stateOfPlay.equipements')}
              </p>
              <ul className="space-y-2 mb-5 flex-1">
                {t.raw('stateOfPlay.raffinerie.equipements')?.map((item: string, i: number) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-neutral-700 leading-relaxed">
                    <span className="flex-shrink-0 text-primary/50 mt-0.5">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-3 border-t border-gray-100">
                {t.raw('stateOfPlay.raffinerie.capacite')?.map((item: string, i: number) => (
                  <p key={i} className="text-xs font-semibold text-gray-700 leading-snug">{item}</p>
                ))}
              </div>
            </motion.div>

            {/* Colonne droite : Zone bruts + Zone finis */}
            <div className="flex flex-col gap-6 md:gap-8 h-full">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="bg-white p-6 md:p-8 border border-neutral-200 border-l-4 border-l-primary flex flex-col flex-1 transition-shadow duration-300 hover:shadow-md"
              >
                <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">{t('stateOfPlay.zoneBruts.title')}</p>
                <div className="h-0.5 w-10 bg-primary/70 rounded-full mb-3" aria-hidden />
                <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">
                  {t('stateOfPlay.equipements')}
                </p>
                <ul className="space-y-2 mb-5 flex-1">
                  {t.raw('stateOfPlay.zoneBruts.equipements')?.map((item: string, i: number) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-neutral-700 leading-relaxed">
                      <span className="flex-shrink-0 text-primary/50 mt-0.5">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-3 border-t border-gray-100">
                  {t.raw('stateOfPlay.zoneBruts.capacite')?.map((item: string, i: number) => (
                    <p key={i} className="text-xs font-semibold text-gray-700 leading-snug">{item}</p>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="bg-white p-6 md:p-8 border border-neutral-200 border-l-4 border-l-primary flex flex-col transition-shadow duration-300 hover:shadow-md"
              >
                <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">{t('stateOfPlay.zoneFinis.title')}</p>
                <div className="h-0.5 w-10 bg-primary/70 rounded-full mb-3" aria-hidden />
                <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">
                  {t('stateOfPlay.equipements')}
                </p>
                <ul className="space-y-2 mb-5 flex-1">
                  {t.raw('stateOfPlay.zoneFinis.equipements')?.map((item: string, i: number) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-neutral-700 leading-relaxed">
                      <span className="flex-shrink-0 text-primary/50 mt-0.5">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-3 border-t border-gray-100">
                  {t.raw('stateOfPlay.zoneFinis.capacite')?.map((item: string, i: number) => (
                    <p key={i} className="text-xs font-semibold text-gray-700 leading-snug">{item}</p>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <section className="pt-8 sm:pt-10 md:pt-12 pb-12 sm:pb-16 md:pb-20 bg-white overflow-hidden">
        <div className="max-w-[98%] mx-auto px-3 sm:px-4 lg:px-6">
          <SectionLabel title="Foire aux Questions" size="small" variant="overline" />
        </div>
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 mt-5 sm:mt-8 md:mt-10">
          <VisiteGuideeBlock />
        </div>
      </section>
    </main>
  )
}
