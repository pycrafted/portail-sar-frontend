"use client"

import {
  Target,
  Users2,
  Award,
  Shield,
  Heart,
  Users,
  CheckCircle,
  TrendingUp,
  Calendar,
  Building2,
  User,
  Briefcase,
  Factory,
  Ship,
  Warehouse,
  FilePenLine as Pipeline,
  Anchor,
  Globe,
  Zap,
  BarChart3,
  MapPin,
  FileText,
  Gavel,
  Handshake,
  Leaf,
  FlaskConical,
  Package,
  Gauge,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { useTranslations } from 'next-intl'
import SectionLabel from "@/components/section-label"
import ValuesSection from "@/components/values-section"
import CertificationsSection from "@/components/certifications-section"
import OrgChart from "@/components/org-chart"
import CeoMessageEntreprise from "@/components/ceo-message-entreprise"
import { useState } from "react"

export default function EntreprisePage() {
  const t = useTranslations('entreprise')
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [ref2, inView2] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [ref3, inView3] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [ref4, inView4] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [ref5, inView5] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [hoveredSegment, setHoveredSegment] = useState<{ name: string; percentage: number; color: string } | null>(null)
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 })

  // Données des actionnaires
  const shareholders = [
    { name: "Petrosen", percentage: 83.7, color: "#e52621" },
    { name: "Sahara", percentage: 15.1, color: "#f97316" },
    { name: "Locafrique", percentage: 0.9, color: "#3b82f6" },
    { name: "Total", percentage: 0.2, color: "#10b981" },
  ]

  // Fonction pour créer un path de secteur circulaire
  const createPieSlice = (startAngle: number, endAngle: number, radius: number) => {
    const start = {
      x: 100 + radius * Math.cos((startAngle * Math.PI) / 180),
      y: 100 + radius * Math.sin((startAngle * Math.PI) / 180),
    }
    const end = {
      x: 100 + radius * Math.cos((endAngle * Math.PI) / 180),
      y: 100 + radius * Math.sin((endAngle * Math.PI) / 180),
    }
    const largeArcFlag = endAngle - startAngle > 180 ? 1 : 0
    
    return `M 100 100 L ${start.x} ${start.y} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${end.x} ${end.y} Z`
  }

  const handleMouseMove = (e: React.MouseEvent<SVGPathElement>, segment: typeof shareholders[0]) => {
    const container = e.currentTarget.closest('.relative')
    if (!container) return
    
    const containerRect = container.getBoundingClientRect()
    const x = e.clientX - containerRect.left
    const y = e.clientY - containerRect.top
    
    setTooltipPosition({ x, y })
    setHoveredSegment(segment)
  }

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
      <section className="pt-8 sm:pt-10 md:pt-12 pb-8 sm:pb-10 md:pb-12 bg-white">
        <div className="max-w-[98%] mx-auto px-2 sm:px-4 lg:px-6">
          <div className="max-w-[98%] mx-auto">
            <SectionLabel title={t('missionVision.sectionTitle')} size="small" />
                </div>
              </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 sm:mt-12 md:mt-16">
                <div className="grid md:grid-cols-2 gap-6 sm:gap-8 md:gap-10 lg:gap-12">
                  {/* Mission */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8, y: 50, rotateX: -15 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
                    transition={{ duration: 0.7, delay: 0, type: "spring", stiffness: 100 }}
                    viewport={{ once: true }}
                  >
              <Card className="border-2 border-accent h-full" style={{ backgroundColor: '#ffffff' }}>
                <CardHeader>
                  <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                    <Target className="text-accent" size={24} />
                    <CardTitle className="text-xl sm:text-2xl md:text-3xl text-gray-900">{t('missionVision.mission.title')}</CardTitle>
                        </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed mb-4 sm:mb-6">
                    {t('missionVision.mission.description')}
                  </p>
                  <div className="space-y-2 sm:space-y-3">
                    <div className="flex items-start gap-2 sm:gap-3">
                      <CheckCircle className="text-accent mt-1 flex-shrink-0" size={18} />
                      <span className="text-sm sm:text-base text-gray-700">{t('missionVision.mission.point1')}</span>
                    </div>
                    <div className="flex items-start gap-2 sm:gap-3">
                      <CheckCircle className="text-accent mt-1 flex-shrink-0" size={18} />
                      <span className="text-sm sm:text-base text-gray-700">{t('missionVision.mission.point2')}</span>
                          </div>
                    <div className="flex items-start gap-2 sm:gap-3">
                      <CheckCircle className="text-accent mt-1 flex-shrink-0" size={18} />
                      <span className="text-sm sm:text-base text-gray-700">{t('missionVision.mission.point3')}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>

                  {/* Vision */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8, y: 50, rotateX: -15 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
                    transition={{ duration: 0.7, delay: 0.15, type: "spring", stiffness: 100 }}
                    viewport={{ once: true }}
                  >
              <Card className="border-2 border-accent h-full" style={{ backgroundColor: '#ffffff' }}>
                <CardHeader>
                  <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                    <TrendingUp className="text-accent" size={24} />
                    <CardTitle className="text-xl sm:text-2xl md:text-3xl text-gray-900">{t('missionVision.vision.title')}</CardTitle>
                        </div>
                </CardHeader>
                <CardContent>
                        <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed mb-4 sm:mb-6">
                    {t('missionVision.vision.description')}
                        </p>
                  <div className="bg-gradient-to-br from-accent to-accent/80 text-white p-4 sm:p-5 md:p-6 rounded-lg mb-4 sm:mb-6">
                          <div className="text-2xl sm:text-3xl md:text-4xl font-bold mb-1 sm:mb-2">
                            {t('missionVision.vision.sar20').split('SAR 2').map((part, index, array) => 
                              index === array.length - 1 ? part : (
                                <span key={index}>
                                  {part}
                                  <span className="text-white">SAR 2</span>
                                </span>
                              )
                            )}
                          </div>
                    <div className="text-sm sm:text-base md:text-lg opacity-90">{t('missionVision.vision.sar20Subtitle')}</div>
                  </div>
                  <div className="space-y-2 sm:space-y-3">
                    <div className="flex items-start gap-2 sm:gap-3">
                      <Zap className="text-accent mt-1 flex-shrink-0" size={18} />
                      <span className="text-sm sm:text-base text-gray-700">{t('missionVision.vision.point1')}</span>
                    </div>
                    <div className="flex items-start gap-2 sm:gap-3">
                      <Zap className="text-accent mt-1 flex-shrink-0" size={18} />
                      <span className="text-sm sm:text-base text-gray-700">{t('missionVision.vision.point2')}</span>
                    </div>
                    <div className="flex items-start gap-2 sm:gap-3">
                      <Zap className="text-accent mt-1 flex-shrink-0" size={18} />
                      <span className="text-sm sm:text-base text-gray-700">{t('missionVision.vision.point3')}</span>
                    </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </div>
              </div>
      </section>

      <ValuesSection />

      {/* Gouvernance */}
      <section className="pt-8 sm:pt-10 md:pt-12 pb-0 bg-white" ref={ref2} style={{ backgroundColor: '#ffffff' }}>
        <div className="max-w-[98%] mx-auto px-2 sm:px-4 lg:px-6">
          <div className="max-w-[98%] mx-auto">
            <SectionLabel title={t('governance.sectionTitle')} size="small" />
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 sm:mt-12 md:mt-16">
          {/* Direction Générale */}
                <div className="grid md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 mb-8 sm:mb-10 md:mb-12">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8, y: 50, rotateX: -15 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
                    transition={{ duration: 0.7, delay: 0, type: "spring", stiffness: 100 }}
                    viewport={{ once: true }}
                  >
              <Card className="border-2 border-accent h-full" style={{ backgroundColor: '#ffffff' }}>
                      <CardContent className="p-4 sm:p-6 md:p-8">
                        <div className="flex items-start gap-3 sm:gap-4 md:gap-6">
                          <div className="flex-shrink-0">
                      <div className="w-16 h-16 sm:w-18 sm:h-18 md:w-20 md:h-20 bg-gradient-to-br from-accent to-accent/80 rounded-full flex items-center justify-center">
                              <User size={28} className="text-white sm:w-8 sm:h-8 md:w-9 md:h-9" />
                            </div>
                          </div>
                          <div className="flex-1 min-w-0">
                      <Badge className="bg-accent/10 text-accent border-accent mb-2 sm:mb-3 text-xs sm:text-sm">
                        <span className="sm:hidden">PCA</span>
                        <span className="hidden sm:inline">{t('governance.president.role')}</span>
                      </Badge>
                      <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-1 text-gray-900">{t('governance.president.name')}</h3>
                      <p className="text-xs sm:text-sm text-gray-700 mb-3 sm:mb-4">
                        {t('governance.president.description')}
                      </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, scale: 0.8, y: 50, rotateX: -15 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
                    transition={{ duration: 0.7, delay: 0.15, type: "spring", stiffness: 100 }}
                    viewport={{ once: true }}
                  >
              <Card className="border-2 border-accent h-full" style={{ backgroundColor: '#ffffff' }}>
                      <CardContent className="p-4 sm:p-6 md:p-8">
                        <div className="flex items-start gap-3 sm:gap-4 md:gap-6">
                          <div className="flex-shrink-0">
                            <div className="w-16 h-16 sm:w-18 sm:h-18 md:w-20 md:h-20 bg-gradient-to-br from-accent to-accent/80 rounded-full flex items-center justify-center">
                              <User size={28} className="text-white sm:w-8 sm:h-8 md:w-9 md:h-9" />
                            </div>
                          </div>
                          <div className="flex-1 min-w-0">
                      <Badge className="bg-accent/10 text-accent border-accent mb-2 sm:mb-3 text-xs sm:text-sm">{t('governance.directorGeneral.role')}</Badge>
                            <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-1 text-gray-900">{t('governance.directorGeneral.name')}</h3>
                      <p className="text-xs sm:text-sm text-gray-700 mb-3 sm:mb-4">
                        {t('governance.directorGeneral.description')}
                      </p>
                      <p className="text-xs sm:text-sm italic text-gray-600">
                        "{t('governance.directorGeneral.quote')}"
                      </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </div>

          {/* Tutelle et Actionnariat */}
          <div className="grid md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 mb-8 sm:mb-10 md:mb-12 items-stretch">
                  {/* Colonne gauche : Tutelle et Nomination */}
                  <div className="flex flex-col gap-4 sm:gap-5 md:gap-6 h-full">
                    {/* Carte Ministre (en premier) */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8, y: 50, rotateX: -15 }}
                      whileInView={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
                      transition={{ duration: 0.7, delay: 0, type: "spring", stiffness: 100 }}
                      viewport={{ once: true }}
                      className="flex-1"
                    >
                      <Card className="border-2 border-accent h-full" style={{ backgroundColor: '#ffffff' }}>
                        <CardContent className="p-3 sm:p-4 md:p-5 h-full flex flex-col">
                          <div className="flex items-start gap-2 sm:gap-3 flex-1">
                            <div className="flex-shrink-0">
                              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-accent to-accent/80 rounded-full flex items-center justify-center">
                                <User size={20} className="text-white sm:w-5 sm:h-5" />
                              </div>
                            </div>
                            <div className="flex-1 min-w-0 flex flex-col">
                              <Badge className="bg-accent/10 text-accent border-accent mb-2 sm:mb-3 text-xs sm:text-sm">
                                {t('governance.ministre.label')}
                              </Badge>
                              <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-1 text-gray-900">{t('governance.ministre.title')}</h3>
                              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed flex-1">
                                {t('governance.ministre.description')}
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>

                    {/* Carte Tutelle (en second) */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8, y: 50, rotateX: -15 }}
                      whileInView={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
                      transition={{ duration: 0.7, delay: 0.15, type: "spring", stiffness: 100 }}
                      viewport={{ once: true }}
                      className="flex-1"
                    >
                      <Card className="border-2 border-accent h-full" style={{ backgroundColor: '#ffffff' }}>
                        <CardContent className="p-4 sm:p-5 md:p-6 h-full flex flex-col">
                          <div className="flex items-start gap-3 sm:gap-4 flex-1">
                            <div className="flex-shrink-0">
                              <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-accent to-accent/80 rounded-full flex items-center justify-center">
                                <Building2 size={24} className="text-white sm:w-6 sm:h-6" />
                              </div>
                            </div>
                            <div className="flex-1 min-w-0 flex flex-col">
                              <Badge className="bg-accent/10 text-accent border-accent mb-2 sm:mb-3 text-xs sm:text-sm">
                                {t('governance.tutelle.label')}
                              </Badge>
                              <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-2 text-gray-900">{t('governance.tutelle.title')}</h3>
                              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed flex-1">
                                {t('governance.tutelle.description')}
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </div>

                  <motion.div
                    initial={{ opacity: 0, scale: 0.8, y: 50, rotateX: -15 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
                    transition={{ duration: 0.7, delay: 0.15, type: "spring", stiffness: 100 }}
                    viewport={{ once: true }}
                    className="h-full"
                  >
                    <Card className="border-2 border-accent h-full" style={{ backgroundColor: '#ffffff' }}>
                      <CardContent className="p-4 sm:p-6 md:p-8">
                        <div className="flex items-start gap-3 sm:gap-4 md:gap-6 mb-4 sm:mb-6">
                          <div className="flex-shrink-0">
                            <div className="w-16 h-16 sm:w-18 sm:h-18 md:w-20 md:h-20 bg-gradient-to-br from-accent to-accent/80 rounded-full flex items-center justify-center">
                              <BarChart3 size={28} className="text-white sm:w-8 sm:h-8 md:w-9 md:h-9" />
                            </div>
                          </div>
                          <div className="flex-1 min-w-0">
                            <Badge className="bg-accent/10 text-accent border-accent mb-2 sm:mb-3 text-xs sm:text-sm">
                              {t('governance.shareholding.label')}
                            </Badge>
                            <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-1 text-gray-900">{t('governance.shareholding.title')}</h3>
                          </div>
                        </div>
                        <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
                          {/* Graphique circulaire */}
                          <div className="flex items-center justify-center">
                            <div className="relative w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64">
                              <svg 
                                viewBox="0 0 200 200" 
                                className="w-full h-full"
                                onMouseLeave={() => setHoveredSegment(null)}
                              >
                                {(() => {
                                  let currentAngle = -90 // Commence en haut (-90 degrés)
                                  const radius = 90 // Rayon du cercle plein
                                  
                                  return shareholders.map((shareholder, index) => {
                                    const angle = (shareholder.percentage / 100) * 360
                                    const startAngle = currentAngle
                                    const endAngle = currentAngle + angle
                                    const midAngle = (startAngle + endAngle) / 2
                                    currentAngle = endAngle
                                    
                                    // Calculer la position du texte au milieu du secteur
                                    const textRadius = radius * 0.6 // Positionner le texte à 60% du rayon
                                    const textX = 100 + textRadius * Math.cos((midAngle * Math.PI) / 180)
                                    const textY = 100 + textRadius * Math.sin((midAngle * Math.PI) / 180)
                                    
                                    // Afficher le pourcentage seulement pour Petrosen et Sahara
                                    const showPercentage = shareholder.name === "Petrosen" || shareholder.name === "Sahara"
                                    
                                    return (
                                      <g key={index}>
                                        <path
                                          d={createPieSlice(startAngle, endAngle, radius)}
                                          fill={shareholder.color}
                                          className={`transition-all duration-300 cursor-pointer ${
                                            hoveredSegment?.name === shareholder.name 
                                              ? 'opacity-100 scale-105' 
                                              : 'opacity-90 hover:opacity-100'
                                          }`}
                                          style={{
                                            transformOrigin: '100px 100px',
                                            filter: hoveredSegment?.name === shareholder.name 
                                              ? 'brightness(1.1) drop-shadow(0 4px 8px rgba(0,0,0,0.3))' 
                                              : 'none',
                                          }}
                                          onMouseEnter={(e) => handleMouseMove(e, shareholder)}
                                          onMouseMove={(e) => handleMouseMove(e, shareholder)}
                                        />
                                        {/* Texte du pourcentage pour Petrosen et Sahara */}
                                        {showPercentage && (
                                          <text
                                            x={textX}
                                            y={textY}
                                            textAnchor="middle"
                                            dominantBaseline="middle"
                                            className="fill-white font-bold pointer-events-none"
                                            style={{
                                              fontSize: '14px',
                                              fontWeight: 'bold',
                                              textShadow: '0 1px 3px rgba(0,0,0,0.7)',
                                            }}
                                          >
                                            {shareholder.percentage}%
                                          </text>
                                        )}
                                      </g>
                                    )
                                  })
                                })()}
                              </svg>
                              {/* Tooltip */}
                              {hoveredSegment && (
                                <div
                                  className="absolute z-50 bg-gray-900 text-white px-3 py-2 rounded-lg shadow-xl text-sm pointer-events-none whitespace-nowrap"
                                  style={{
                                    left: `${tooltipPosition.x}px`,
                                    top: `${tooltipPosition.y}px`,
                                    transform: 'translate(-50%, -100%) translateY(-10px)',
                                  }}
                                >
                                  <div className="font-bold">{hoveredSegment.name}</div>
                                  <div className="text-xs opacity-90">{hoveredSegment.percentage}%</div>
                                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
                                </div>
                              )}
                            </div>
                          </div>
                          
                          {/* Légende */}
                          <div className="space-y-2 sm:space-y-3">
                            <div className="flex items-center gap-2 sm:gap-3">
                              <div className="w-4 h-4 rounded-full bg-primary flex-shrink-0"></div>
                              <div className="flex-1">
                                <div className="flex justify-between items-center">
                                  <span className="text-sm sm:text-base font-semibold text-gray-900">Petrosen</span>
                                  <span className="text-sm sm:text-base font-bold text-gray-900">83,7%</span>
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 sm:gap-3">
                              <div className="w-4 h-4 rounded-full bg-[#f97316] flex-shrink-0"></div>
                              <div className="flex-1">
                                <div className="flex justify-between items-center">
                                  <span className="text-sm sm:text-base font-semibold text-gray-900">Sahara</span>
                                  <span className="text-sm sm:text-base font-bold text-gray-900">15,1%</span>
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 sm:gap-3">
                              <div className="w-4 h-4 rounded-full bg-[#3b82f6] flex-shrink-0"></div>
                              <div className="flex-1">
                                <div className="flex justify-between items-center">
                                  <span className="text-sm sm:text-base font-semibold text-gray-900">Locafrique</span>
                                  <span className="text-sm sm:text-base font-bold text-gray-900">0,9%</span>
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 sm:gap-3">
                              <div className="w-4 h-4 rounded-full bg-[#10b981] flex-shrink-0"></div>
                              <div className="flex-1">
                                <div className="flex justify-between items-center">
                                  <span className="text-sm sm:text-base font-semibold text-gray-900">Total</span>
                                  <span className="text-sm sm:text-base font-bold text-gray-900">0,2%</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </div>
        </div>
      </section>

      {/* Organigramme */}
      <section className="pt-0 pb-0 bg-white" id="organigramme">
        <div className="max-w-[98%] mx-auto px-2 sm:px-4 lg:px-6">
          <div className="max-w-[98%] mx-auto">
            <SectionLabel title={t('orgChart.sectionTitle')} size="small" />
          </div>
        </div>
        <div className="w-full mt-4 sm:mt-6">
          <OrgChart />
        </div>
      </section>

      {/* État des lieux — style aligné sur Composantes du projet */}
      <section id="etat-des-lieux" className="pt-0 pb-8 sm:pb-10 md:pb-12 bg-white overflow-hidden" ref={ref5}>
        <div className="px-2 sm:px-4 lg:px-6">
          <div className="max-w-[98%] mx-auto">
            <SectionLabel title={t('stateOfPlay.sectionTitle')} size="small" />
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
              whileHover={{ scale: 1.02, boxShadow: "0 10px 25px rgba(0,0,0,0.15)" }}
              className="bg-white p-6 md:p-8 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border-2 border-accent h-full flex flex-col min-h-0 overflow-hidden"
            >
              <div className="text-4xl mb-4 flex-shrink-0 text-primary" aria-hidden>
                <Factory className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">
                {t('stateOfPlay.raffinerie.title')}
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                {t('stateOfPlay.raffinerie.intro')}
              </p>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                {t('stateOfPlay.equipements')}
              </p>
              <ul className="space-y-4 mb-4 flex-1 min-h-0 overflow-y-auto pr-1">
                {t.raw('stateOfPlay.raffinerie.equipements')?.map((item: string, i: number) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -8 }}
                    animate={inView5 ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.3, delay: 0.2 + i * 0.04 }}
                    className="flex items-start gap-2.5 text-muted-foreground text-sm leading-relaxed"
                  >
                    <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
              <div className="pt-3 border-t border-gray-200 flex-shrink-0">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-1 flex items-center gap-1">
                  <Gauge className="w-3 h-3" />
                  {t('stateOfPlay.capacite')}
                </p>
                <ul className="space-y-2">
                  {t.raw('stateOfPlay.raffinerie.capacite')?.map((item: string, i: number) => (
                    <li key={i} className="text-sm text-gray-800 leading-snug">{item}</li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Colonne droite : Zone bruts + Zone finis */}
            <div className="flex flex-col gap-6 md:gap-8 h-full">
              {/* Zone de stockage de produits bruts */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                whileHover={{ scale: 1.02, boxShadow: "0 10px 25px rgba(0,0,0,0.15)" }}
                className="bg-white p-6 md:p-8 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border-2 border-accent flex-1 min-h-0 overflow-hidden flex flex-col"
              >
                <div className="text-4xl mb-4 flex-shrink-0 text-primary" aria-hidden>
                  <Warehouse className="w-10 h-10" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">
                  {t('stateOfPlay.zoneBruts.title')}
                </h3>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                  {t('stateOfPlay.equipements')}
                </p>
                <ul className="space-y-4 mb-4 flex-1 min-h-0 overflow-y-auto pr-1">
                  {t.raw('stateOfPlay.zoneBruts.equipements')?.map((item: string, i: number) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -8 }}
                      animate={inView5 ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.3, delay: 0.1 + i * 0.05 }}
                      className="flex items-start gap-2.5 text-muted-foreground text-sm leading-relaxed"
                    >
                      <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </ul>
                <div className="pt-3 border-t border-gray-200 flex-shrink-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-1 flex items-center gap-1.5">
                    <Gauge className="w-3 h-3" />
                    {t('stateOfPlay.capacite')}
                  </p>
                  <ul className="space-y-2">
                    {t.raw('stateOfPlay.zoneBruts.capacite')?.map((item: string, i: number) => (
                      <li key={i} className="text-sm text-gray-800 leading-snug">{item}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>

              {/* Zone de stockage de produits fini */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
                whileHover={{ scale: 1.02, boxShadow: "0 10px 25px rgba(0,0,0,0.15)" }}
                className="bg-white p-6 md:p-8 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border-2 border-accent flex-1 min-h-0 overflow-hidden flex flex-col"
              >
                <div className="text-4xl mb-4 flex-shrink-0 text-primary" aria-hidden>
                  <Package className="w-10 h-10" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">
                  {t('stateOfPlay.zoneFinis.title')}
                </h3>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                  {t('stateOfPlay.equipements')}
                </p>
                <ul className="space-y-4 mb-4 flex-1 min-h-0 overflow-y-auto pr-1">
                  {t.raw('stateOfPlay.zoneFinis.equipements')?.map((item: string, i: number) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -8 }}
                      animate={inView5 ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.3, delay: 0.15 + i * 0.05 }}
                      className="flex items-start gap-2.5 text-muted-foreground text-sm leading-relaxed"
                    >
                      <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </ul>
                <div className="pt-3 border-t border-gray-200 flex-shrink-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-1 flex items-center gap-1.5">
                    <Gauge className="w-3 h-3" />
                    {t('stateOfPlay.capacite')}
                  </p>
                  <ul className="space-y-2">
                    {t.raw('stateOfPlay.zoneFinis.capacite')?.map((item: string, i: number) => (
                      <li key={i} className="text-sm text-gray-800 leading-snug">{item}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <CertificationsSection />
    </main>
  )
}
