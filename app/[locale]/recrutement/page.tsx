"use client"

import { useState, type FormEvent } from "react"
import { GraduationCap, FileSearch, Upload } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import SectionLabel from "@/components/section-label"
import { useTranslations, useLocale } from "next-intl"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"

export default function RecrutementPage() {
  const t = useTranslations('recruitment')
  const tInternships = useTranslations('recruitment.internships')
  const tInternshipRequest = useTranslations('recruitment.internships.internshipRequest')
  const [ref2, inView2] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState<string | null>(null)
  const [isSubmitSuccess, setIsSubmitSuccess] = useState(false)
  const [selectedCv, setSelectedCv] = useState<File | null>(null)
  const [selectedLetter, setSelectedLetter] = useState<File | null>(null)
  const [globalAlert, setGlobalAlert] = useState<string | null>(null)

  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://10.113.245.36:8000'
  const locale = useLocale()

  const handleInternshipApply = () => {
    setSubmitMessage(null)
    setIsSubmitSuccess(false)
    setIsModalOpen(true)
  }

  const handleSubmitInternship = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitMessage(null)
    setIsSubmitSuccess(false)

    if (!selectedCv || !selectedLetter) {
      setSubmitMessage('Veuillez joindre votre CV et votre lettre de motivation.')
      return
    }

    const form = event.currentTarget
    const formData = new FormData(form)

    formData.append('cv', selectedCv)
    formData.append('cover_letter', selectedLetter)

    setIsSubmitting(true)
    try {
      const response = await fetch(`${API_URL}/api/internships/applications?locale=${locale}`, {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        throw new Error('Erreur lors de la soumission')
      }

      const successText = 'Votre demande de stage a été envoyée avec succès.'
      setSubmitMessage(successText)
      setIsSubmitSuccess(true)
      form.reset()
      setSelectedCv(null)
      setSelectedLetter(null)
      setIsModalOpen(false)

      // Alerte globale en haut comme pour les appels d'offres
      setGlobalAlert(successText)
      setTimeout(() => {
        setGlobalAlert(null)
      }, 3000)
    } catch (error) {
      console.error(error)
      setSubmitMessage("Une erreur est survenue lors de la soumission. Veuillez réessayer.")
      setIsSubmitSuccess(false)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="pt-20">
      {globalAlert && (
        <div className="fixed top-16 left-1/2 z-50 -translate-x-1/2 px-4">
          <div className="rounded-md bg-green-600 text-white px-4 py-2 text-sm shadow-lg">
            {globalAlert}
          </div>
        </div>
      )}
      {/* Offres d'emploi — étiquette + message informatif */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-[98%] mx-auto px-2 sm:px-4 lg:px-6 mb-8">
          <SectionLabel title={t('noPositions.title')} size="small" />
        </div>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="relative overflow-hidden rounded-2xl border-2 border-gray-200/80 bg-white shadow-lg shadow-gray-200/50"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-accent" />
            <div className="p-8 sm:p-10 md:p-12 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-accent/10 text-accent mb-6">
                <FileSearch className="w-8 h-8 sm:w-10 sm:h-10" strokeWidth={1.5} />
              </div>
              <p className="text-lg sm:text-xl font-semibold text-accent mb-4">
                {t('noPositions.message')}
              </p>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl mx-auto">
                {t('noPositions.subtitle')}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stages */}
      <section className="pt-0 pb-24 bg-white relative overflow-hidden" ref={ref2}>
        <div className="max-w-[98%] mx-auto px-2 sm:px-4 lg:px-6">
          <div className="max-w-[98%] mx-auto">
            <SectionLabel
              title={tInternships('title')}
              size="small"
            />
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={inView2 ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                {tInternships('description')}
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-accent text-xl">✓</span>
                  <span>{tInternships('technicalInternships')}</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent text-xl">✓</span>
                  <span>{tInternships('laboratoryInternships')}</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent text-xl">✓</span>
                  <span>{tInternships('safetyInternships')}</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent text-xl">✓</span>
                  <span>{tInternships('administrativeInternships')}</span>
                </li>
              </ul>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={inView2 ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              whileHover={{ y: -8 }}
            >
              <Card className="border-2 border-gray-200 hover:border-accent transition-all duration-300 shadow-sm hover:shadow-xl">
                <CardContent className="p-8">
                  <GraduationCap className="text-accent mb-4" size={48} />
                  <h3 className="text-2xl font-bold mb-4">{tInternshipRequest('title')}</h3>
                  <p className="text-muted-foreground mb-6">
                    {tInternshipRequest('description')}
                  </p>
                  <Button
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
                    onClick={handleInternshipApply}
                  >
                    {tInternshipRequest('button')}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>

        {/* Modal de candidature stage (inspiré des appels d'offres) */}
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogContent className="w-full max-w-lg sm:max-w-2xl max-h-[90vh] overflow-y-auto overflow-x-hidden px-4 sm:px-6">
            <DialogHeader>
              <DialogTitle>{tInternshipRequest('title')}</DialogTitle>
            </DialogHeader>
            <form className="space-y-4" onSubmit={handleSubmitInternship}>
              <div className="mt-1 space-y-4">
                <div className="border rounded-md p-4">
                  <label className="block text-sm font-medium mb-2">
                    CV (PDF ou DOC, max 10 Mo)
                  </label>
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                    <Button
                      type="button"
                      variant="outline"
                      className="flex items-center gap-2"
                      onClick={() => {
                        const input = document.getElementById('cv-input') as HTMLInputElement | null
                        input?.click()
                      }}
                    >
                      <Upload className="w-4 h-4" />
                      Sélectionner un fichier
                    </Button>
                    <span className="text-sm text-muted-foreground break-all max-w-full sm:max-w-xs">
                      {selectedCv ? selectedCv.name : "Aucun fichier sélectionné"}
                    </span>
                  </div>
                  <input
                    id="cv-input"
                    type="file"
                    accept=".pdf,.doc,.docx"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0] || null
                      setSelectedCv(file)
                    }}
                  />
                </div>

                <div className="border rounded-md p-4">
                  <label className="block text-sm font-medium mb-2">
                    Lettre de motivation (PDF ou DOC, max 10 Mo)
                  </label>
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                    <Button
                      type="button"
                      variant="outline"
                      className="flex items-center gap-2"
                      onClick={() => {
                        const input = document.getElementById('letter-input') as HTMLInputElement | null
                        input?.click()
                      }}
                    >
                      <Upload className="w-4 h-4" />
                      Sélectionner un fichier
                    </Button>
                    <span className="text-sm text-muted-foreground break-all max-w-full sm:max-w-xs">
                      {selectedLetter ? selectedLetter.name : "Aucun fichier sélectionné"}
                    </span>
                  </div>
                  <input
                    id="letter-input"
                    type="file"
                    accept=".pdf,.doc,.docx"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0] || null
                      setSelectedLetter(file)
                    }}
                  />
                </div>
              </div>

              {submitMessage && (
                <p
                  className={`text-sm ${
                    isSubmitSuccess ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  {submitMessage}
                </p>
              )}

              <div className="flex justify-end gap-3 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsModalOpen(false)}
                >
                  Annuler
                </Button>
                <Button
                  type="submit"
                  className="bg-accent hover:bg-accent/90 text-accent-foreground"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Envoi...' : 'Envoyer la demande'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </section>
    </main>
  )
}
