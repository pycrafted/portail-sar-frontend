"use client"

import { useState, useEffect, type FormEvent } from "react"
import { motion } from "framer-motion"
import { Calendar, Download, FileText, Clock, Wallet, Building2, CheckCircle2, XCircle, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import SectionLabel from "@/components/section-label"
import { useTranslations, useLocale } from "next-intl"

interface Tender {
  id: string
  reference: string
  title: string
  description: string
  categoryKey: string
  category?: string
  deadline: string
  publishDate: string
  publish_date?: string
  status: "active" | "closed"
  documents: { name: string; size: string; path?: string }[]
  days_until_deadline?: number
  is_urgent?: boolean
}

// Fonction pour obtenir les données des appels d'offres traduites
const getTendersData = (t: any) => [
  {
    id: "1",
    reference: "AO-SAR-2025-001",
    title: t('tenderData.tender1.title'),
    description: t('tenderData.tender1.description'),
    categoryKey: "equipment",
    deadline: "2025-03-15",
    publishDate: "2025-01-20",
    status: "active" as const,
    documents: [
      { name: "Cahier des charges.pdf", size: "2.5 MB" },
      { name: "Règlement de consultation.pdf", size: "1.2 MB" },
      { name: "Modèle de soumission.docx", size: "450 KB" },
    ],
  },
  {
    id: "2",
    reference: "AO-SAR-2025-002",
    title: t('tenderData.tender2.title'),
    description: t('tenderData.tender2.description'),
    categoryKey: "services",
    deadline: "2025-03-30",
    publishDate: "2025-01-25",
    status: "active" as const,
    documents: [
      { name: "Cahier des charges technique.pdf", size: "3.8 MB" },
      { name: "Plans des installations.pdf", size: "5.2 MB" },
      { name: "Conditions générales.pdf", size: "980 KB" },
    ],
  },
  {
    id: "3",
    reference: "AO-SAR-2025-003",
    title: t('tenderData.tender3.title'),
    description: t('tenderData.tender3.description'),
    categoryKey: "supplies",
    deadline: "2025-04-10",
    publishDate: "2025-02-01",
    status: "active" as const,
    documents: [
      { name: "Spécifications techniques.pdf", size: "1.8 MB" },
      { name: "Bordereau des prix.xlsx", size: "650 KB" },
      { name: "Conditions de livraison.pdf", size: "720 KB" },
    ],
  },
  {
    id: "4",
    reference: "AO-SAR-2024-045",
    title: t('tenderData.tender4.title'),
    description: t('tenderData.tender4.description'),
    categoryKey: "works",
    deadline: "2024-12-31",
    publishDate: "2024-10-15",
    status: "closed" as const,
    documents: [
      { name: "Dossier technique complet.pdf", size: "12.5 MB" },
      { name: "Plans d'implantation.pdf", size: "8.3 MB" },
      { name: "Spécifications matériaux.pdf", size: "4.1 MB" },
    ],
  },
  {
    id: "5",
    reference: "AO-SAR-2024-038",
    title: t('tenderData.tender5.title'),
    description: t('tenderData.tender5.description'),
    categoryKey: "services",
    deadline: "2024-11-30",
    publishDate: "2024-09-20",
    status: "closed" as const,
    documents: [
      { name: "Termes de référence.pdf", size: "1.5 MB" },
      { name: "Méthodologie attendue.pdf", size: "890 KB" },
    ],
  },
]

export default function AppelOffresPage() {
  const t = useTranslations('tenders')
  const tCategories = useTranslations('tenders.categories')
  const locale = useLocale()
  const [activeTab, setActiveTab] = useState("active")
  const [tenders, setTenders] = useState<Tender[]>([])
  const [loading, setLoading] = useState(true)
  const [globalAlert, setGlobalAlert] = useState<string | null>(null)

  // Charger les appels d'offres depuis l'API Laravel
  useEffect(() => {
    const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://10.113.245.36:8000'
    
    fetch(`${API_URL}/api/appel-offres?locale=${locale}`)
      .then(res => res.ok ? res.json() : Promise.reject())
      .then((data: any[]) => {
        const mappedTenders = data.map(ao => ({
          id: String(ao.id),
          reference: ao.reference,
          title: ao.title,
          description: ao.description,
          categoryKey: ao.category,
          category: tCategories(ao.category),
          deadline: ao.deadline,
          publishDate: ao.publish_date,
          status: ao.status,
          documents: ao.documents || [],
          days_until_deadline: ao.days_until_deadline,
          is_urgent: ao.is_urgent
        }))
        setTenders(mappedTenders)
      })
      .catch(error => {
        console.error('Erreur chargement appels d\'offres:', error)
        // Fallback vers les données statiques en cas d'erreur
        const fallbackTenders = getTendersData(t).map(tender => ({
          ...tender,
          category: tCategories(tender.categoryKey)
        }))
        setTenders(fallbackTenders)
      })
      .finally(() => setLoading(false))
  }, [locale, t, tCategories])

  const activeTenders = tenders.filter((tender) => tender.status === "active")
  const closedTenders = tenders.filter((tender) => tender.status === "closed")

  const TenderCard = ({ tender }: { tender: Tender }) => {
    const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://10.113.245.36:8000'
    const isActive = tender.status === "active"
    const computedDaysUntilDeadline = Math.ceil(
      (new Date(tender.deadline).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24),
    )
    // On se base uniquement sur la date de deadline pour éviter les incohérences backend
    const daysUntilDeadline = computedDaysUntilDeadline
    const isUrgent = tender.is_urgent ?? (isActive && daysUntilDeadline <= 7)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [submitMessage, setSubmitMessage] = useState<string | null>(null)
    const [isSubmitSuccess, setIsSubmitSuccess] = useState(false)
    const [selectedFiles, setSelectedFiles] = useState<File[]>([])

    const handleSubmitOffer = async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault()
      setSubmitMessage(null)
      setIsSubmitSuccess(false)

      if (selectedFiles.length === 0) {
        setSubmitMessage(t('noFilesSelectedError') || 'Veuillez sélectionner au moins un fichier.')
        return
      }

      const form = event.currentTarget
      const formData = new FormData(form)

      // Remplacer les fichiers du champ par tous les fichiers sélectionnés (y compris sur plusieurs sélections)
      formData.delete('documents[]')
      selectedFiles.forEach((file) => {
        formData.append('documents[]', file)
      })

      setIsSubmitting(true)
      try {
        const response = await fetch(`${API_URL}/api/appel-offres/${tender.id}/soumissions`, {
          method: 'POST',
          body: formData,
        })

        if (!response.ok) {
          throw new Error('Erreur lors de la soumission')
        }

        const successText = t('submitSuccess') || 'Soumission envoyée avec succès.'
        setSubmitMessage(successText)
        setIsSubmitSuccess(true)
        form.reset()
        setSelectedFiles([])
        // Fermer le modal après une soumission réussie
        setIsModalOpen(false)
        // Afficher une alerte globale en haut pendant 3 secondes
        setGlobalAlert(successText)
        setTimeout(() => {
          setGlobalAlert(null)
        }, 3000)
      } catch (error) {
        console.error(error)
        setSubmitMessage(t('submitError') || 'Une erreur est survenue lors de la soumission.')
        setIsSubmitSuccess(false)
      } finally {
        setIsSubmitting(false)
      }
    }

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-all duration-300"
        style={{ backgroundColor: '#ffffff' }}
      >
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <Badge variant={isActive ? "default" : "secondary"} className="font-mono">
                {tender.reference}
              </Badge>
              <Badge variant="outline">{tender.category}</Badge>
            </div>
            <h3 className="text-xl font-bold text-foreground mb-2">{tender.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{tender.description}</p>
          </div>
          <div className="ml-4">
            {isActive ? (
              <CheckCircle2 className="w-8 h-8 text-green-500" />
            ) : (
              <XCircle className="w-8 h-8 text-muted-foreground" />
            )}
          </div>
        </div>

        <div className="flex flex-wrap justify-start items-center gap-[150px] mb-6 p-4 bg-secondary/30 rounded-lg">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-primary" />
            <div>
              <p className="text-xs text-muted-foreground">{t('publishedOn')}</p>
              <p className="font-semibold text-sm">
                {new Date(tender.publishDate).toLocaleDateString(
                  locale === 'en' ? 'en-US' : 'fr-FR',
                )}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-primary" />
            <div>
              <p className="text-xs text-muted-foreground">{t('deadline')}</p>
              <p className="font-semibold text-sm">
                {new Date(tender.deadline).toLocaleDateString(
                  locale === 'en' ? 'en-US' : 'fr-FR',
                )}
              </p>
            </div>
          </div>
        </div>

        <div className="mb-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <FileText className="w-4 h-4 text-primary" />
            {t('documentsToDownload')}
          </h4>
          <div className="space-y-2">
            {tender.documents.map((doc, index) => {
              const hasFile = Boolean(doc.path)
              return (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-secondary/20 rounded-lg hover:bg-secondary/40 transition-colors"
                >
                  <div className="flex items-center gap-2 flex-1 min-w-0">
                    <FileText className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                    <span className="text-sm font-medium truncate">{doc.name}</span>
                    <span className="text-xs text-muted-foreground flex-shrink-0">({doc.size})</span>
                  </div>
                  {hasFile ? (
                    <a
                      href={`${API_URL}/storage/${doc.path}`}
                      download={doc.name}
                      className="flex-shrink-0"
                    >
                      <Button
                        size="sm"
                        variant="ghost"
                        className="hover:text-primary hover:bg-primary/10"
                        type="button"
                      >
                        <Download className="w-4 h-4" />
                      </Button>
                    </a>
                  ) : (
                    <Button 
                      size="sm" 
                      variant="ghost" 
                      className="opacity-50 cursor-not-allowed"
                      disabled
                      title="Document non disponible (créez l'AO dans l'admin)"
                    >
                      <Download className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {isActive && (
          <div className="pt-4 border-t border-border flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm">
              <Clock className="w-4 h-4 text-primary" />
              <span className="text-muted-foreground">
                {daysUntilDeadline >= 0 ? `${Math.max(0, daysUntilDeadline)} ${t('daysRemaining')}` : t('deadlinePassed')}
              </span>
            </div>
            <Button
              className="bg-primary hover:bg-primary/90"
              type="button"
              onClick={() => {
                setSubmitMessage(null)
                setIsModalOpen(true)
              }}
            >
              <Building2 className="w-4 h-4 mr-2" />
              {t('submitOffer')}
            </Button>
          </div>
        )}

        {isActive && (
          <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
            <DialogContent className="w-full max-w-lg sm:max-w-2xl max-h-[90vh] overflow-y-auto overflow-x-hidden px-4 sm:px-6">
              <DialogHeader>
                <DialogTitle>{t('submitOffer')}</DialogTitle>
                <DialogDescription>
                  {t('modalIntro') || "Complétez les informations ci-dessous pour soumettre votre offre à cet appel d'offres."}
                </DialogDescription>
              </DialogHeader>

              <form onSubmit={handleSubmitOffer} className="space-y-5 mt-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <input
                    type="text"
                    name="company_name"
                    placeholder={t('companyNamePlaceholder') || "Nom de l'entreprise"}
                    className="border border-gray-300 rounded-md px-3 py-2 text-sm w-full"
                    required
                  />
                  <input
                    type="text"
                    name="contact_name"
                    placeholder={t('contactNamePlaceholder') || "Nom du contact"}
                    className="border border-gray-300 rounded-md px-3 py-2 text-sm w-full"
                    required
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder={t('emailPlaceholder') || "Email"}
                    className="border border-gray-300 rounded-md px-3 py-2 text-sm w-full"
                    required
                  />
                  <input
                    type="text"
                    name="phone"
                    placeholder={t('phonePlaceholder') || "Téléphone"}
                    className="border border-gray-300 rounded-md px-3 py-2 text-sm w-full"
                    required
                  />
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-semibold text-gray-800">
                    {t('uploadDocumentsLabel') || "Documents de soumission (plusieurs fichiers possibles)"}
                  </label>
                  <div className="flex flex-col gap-2">
                    <label className="inline-flex items-center justify-center px-4 py-2 rounded-md border border-dashed border-gray-300 bg-gray-50 text-sm font-medium text-gray-800 cursor-pointer hover:bg-gray-100 transition-colors">
                      <span className="mr-2">📎</span>
                      <span>{t('selectFilesLabel') || "Sélectionner des fichiers"}</span>
                      <input
                        type="file"
                        name="documents[]"
                        multiple
                        className="hidden"
                        onChange={(e) => {
                          const files = Array.from(e.target.files ?? [])
                          if (files.length === 0) return
                          setSelectedFiles((prev) => [...prev, ...files])
                        }}
                      />
                    </label>
                    <div className="min-h-[1.5rem]">
                      {selectedFiles.length > 0 ? (
                        <ul className="space-y-1 text-xs text-gray-700">
                          {selectedFiles.map((file, index) => (
                            <li
                              key={index}
                              className="flex flex-wrap items-center justify-between gap-1 rounded-md bg-gray-50 px-2 py-1 border border-gray-200"
                            >
                              <span className="break-all max-w-full sm:max-w-xs">{file.name}</span>
                              <span className="text-[10px] text-gray-500 whitespace-nowrap">
                                {(file.size / 1024 / 1024).toFixed(2)} MB
                              </span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-xs text-muted-foreground">
                          {t('noFilesSelected') || "Aucun fichier sélectionné pour le moment."}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {submitMessage && (
                  <p className="flex items-center gap-2 text-xs text-muted-foreground">
                    {isSubmitSuccess && (
                      <CheckCircle2 className="w-4 h-4 text-green-500" />
                    )}
                    <span>{submitMessage}</span>
                  </p>
                )}

                <div className="flex justify-end gap-2 pt-2">
                  <Button
                    type="button"
                    variant="ghost"
                    className="border border-gray-200"
                    onClick={() => setIsModalOpen(false)}
                    disabled={isSubmitting}
                  >
                    {t('cancel') || "Annuler"}
                  </Button>
                  <Button
                    type="submit"
                    className="bg-primary hover:bg-primary/90"
                    disabled={isSubmitting}
                  >
                    <Building2 className="w-4 h-4 mr-2" />
                    {isSubmitting ? t('submitting') || "Envoi..." : t('submitOffer')}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        )}
      </motion.div>
    )
  }

  return (
    <main className="pt-20 bg-white min-h-screen" style={{ backgroundColor: '#ffffff' }}>
      {globalAlert && (
        <div className="fixed top-16 left-1/2 z-50 -translate-x-1/2 px-4">
          <div className="rounded-md bg-green-600 text-white px-4 py-2 text-sm shadow-lg">
            {globalAlert}
          </div>
        </div>
      )}
      {/* Main Content */}
      <section className="py-24 bg-white relative overflow-hidden" style={{ backgroundColor: '#ffffff' }}>
        <div className="max-w-[98%] mx-auto px-2 sm:px-4 lg:px-6">
          <div className="max-w-[98%] mx-auto">
            <SectionLabel
              title={t('publicMarkets')}
              size="small"
            />
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">

          {/* Instructions Section — en haut */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 p-8 bg-white rounded-xl border-2 border-gray-200 shadow-sm"
            style={{ backgroundColor: '#ffffff' }}
          >
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <FileText className="w-6 h-6 text-primary" />
              {t('howToSubmit.title')}
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold">
                    1
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{t('howToSubmit.step1.title')}</h3>
                    <p className="text-sm text-muted-foreground">
                      {t('howToSubmit.step1.description')}
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold">
                    2
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{t('howToSubmit.step2.title')}</h3>
                    <p className="text-sm text-muted-foreground">
                      {t('howToSubmit.step2.description')}
                    </p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold">
                    3
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{t('howToSubmit.step3.title')}</h3>
                    <p className="text-sm text-muted-foreground">
                      {t('howToSubmit.step3.description')}
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold">
                    4
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{t('howToSubmit.step4.title')}</h3>
                    <p className="text-sm text-muted-foreground">
                      {t('howToSubmit.step4.description')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-6 p-4 bg-white rounded-lg border border-border">
              <p className="text-sm text-muted-foreground">
                <strong>{t('howToSubmit.contact')}</strong> {t('howToSubmit.contactText')}{" "}
                <a href="mailto:marches@sar.sn" className="text-primary hover:underline">
                  marches@sar.sn
                </a>{" "}
                {t('howToSubmit.contactPhone')} +221 33 849 05 05
              </p>
            </div>
          </motion.div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
              <p className="text-gray-600">Chargement des appels d'offres...</p>
            </div>
          ) : (
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-12">
                <TabsTrigger
                  value="active"
                  className="text-base data-[state=active]:bg-green-600 data-[state=active]:text-white data-[state=inactive]:text-green-700"
                >
                  {t('tabs.active')} ({activeTenders.length})
                </TabsTrigger>
                <TabsTrigger
                  value="closed"
                  className="text-base data-[state=active]:bg-red-600 data-[state=active]:text-white data-[state=inactive]:text-red-700"
                >
                  {t('tabs.closed')} ({closedTenders.length})
                </TabsTrigger>
              </TabsList>

              <TabsContent value="active" className="space-y-6">
                {activeTenders.length > 0 ? (
                  activeTenders.map((tender) => <TenderCard key={tender.id} tender={tender} />)
                ) : (
                  <div className="text-center py-20">
                    <FileText className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                    <p className="text-xl text-muted-foreground">{t('noActiveTenders')}</p>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="closed" className="space-y-6">
                {closedTenders.length > 0 ? (
                  closedTenders.map((tender) => <TenderCard key={tender.id} tender={tender} />)
                ) : (
                  <div className="text-center py-20">
                    <FileText className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                    <p className="text-xl text-muted-foreground">Aucun appel d'offres fermé</p>
                  </div>
                )}
              </TabsContent>
            </Tabs>
          )}
        </div>
      </section>
    </main>
  )
}
