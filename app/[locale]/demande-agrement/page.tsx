"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Building2, FileText, Upload, Mail, CheckCircle2, FileCheck, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import SectionLabel from "@/components/section-label"
import { useTranslations, useLocale } from "next-intl"
import { useInView } from "react-intersection-observer"

const STEPS = ['companyInfo', 'contactInfo', 'services', 'documents'] as const

export default function DemandeAgrementPage() {
  const t = useTranslations('partnership')
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [ref2, inView2] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState({
    companyName: "",
    legalForm: "",
    registrationNumber: "",
    address: "",
    phone: "",
    email: "",
    website: "",
    legalRepresentative: "",
    contactName: "",
    contactPhone: "",
    contactEmail: "",
    category: "",
    description: "",
    capabilities: "",
    references: "",
    certifications: "",
  })
  const [files, setFiles] = useState<File[]>([])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files))
    }
  }

  const requiredByStep: Record<number, (keyof typeof formData)[]> = {
    0: ['companyName', 'legalForm', 'registrationNumber', 'address', 'phone', 'email', 'legalRepresentative'],
    1: ['contactName', 'contactPhone', 'contactEmail'],
    2: ['category', 'description'],
    3: [],
  }

  const validateCurrentStep = (): boolean => {
    const keys = requiredByStep[currentStep]
    for (const key of keys) {
      const value = formData[key]
      if (value === undefined || String(value).trim() === '') return false
    }
    return true
  }

  const handleNext = () => {
    if (!validateCurrentStep()) {
      const keys = requiredByStep[currentStep]
      const firstEmpty = keys.find(k => !String(formData[k] ?? '').trim())
      if (firstEmpty) {
        const el = document.querySelector<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>(`[name="${firstEmpty}"]`)
        el?.focus()
      }
      return
    }
    setCurrentStep(s => Math.min(s + 1, STEPS.length - 1))
  }

  const handlePrevious = () => {
    setCurrentStep(s => Math.max(s - 1, 0))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Logique de soumission du formulaire
    console.log("Form submitted:", formData, files)
  }

  return (
    <main className="pt-20">
      {/* Information Section */}
      <section className="pt-24 pb-8 bg-white relative overflow-hidden" ref={ref}>
        <div className="max-w-[98%] mx-auto px-2 sm:px-4 lg:px-6">
          <div className="max-w-[98%] mx-auto">
            <SectionLabel title={t('information.title')} size="small" />
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Building2, titleKey: 'information.steps.companyInfo' },
              { icon: Users, titleKey: 'information.steps.contactInfo' },
              { icon: FileText, titleKey: 'information.steps.services' },
              { icon: FileCheck, titleKey: 'information.steps.documents' },
            ].map((item, index) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                >
                  <Card className="border-2 border-gray-200 hover:border-accent transition-all duration-300 shadow-sm hover:shadow-xl h-full">
                    <CardContent className="p-6 text-center">
                      <div className="inline-flex p-4 bg-accent/10 rounded-full mb-4">
                        <Icon className="text-accent" size={32} />
                      </div>
                      <h3 className="text-lg font-bold mb-2">{t(item.titleKey + '.title')}</h3>
                      <p className="text-sm text-muted-foreground">{t(item.titleKey + '.description')}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="pt-6 pb-24 bg-white relative overflow-hidden" ref={ref2}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView2 ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <Card className="border-2 border-gray-200 shadow-xl">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <FileText className="text-accent" size={32} />
                  <h2 className="text-3xl font-bold">{t('form.title')}</h2>
                </div>
                <p className="text-muted-foreground mb-6">{t('form.description')}</p>

                {/* Stepper */}
                <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 mb-8 pb-6 border-b border-gray-200">
                  {STEPS.map((stepKey, index) => (
                    <div key={stepKey} className="flex items-center gap-2">
                      <div
                        className={`flex items-center justify-center w-9 h-9 rounded-full text-sm font-semibold transition-colors ${
                          index === currentStep
                            ? 'bg-accent text-accent-foreground'
                            : index < currentStep
                              ? 'bg-accent/20 text-accent'
                              : 'bg-gray-200 text-muted-foreground'
                        }`}
                      >
                        {index + 1}
                      </div>
                      <span className={`hidden sm:inline text-sm font-medium ${index === currentStep ? 'text-foreground' : 'text-muted-foreground'}`}>
                        {t('information.steps.' + stepKey + '.title')}
                      </span>
                      {index < STEPS.length - 1 && (
                        <span className="hidden md:inline text-muted-foreground mx-1">→</span>
                      )}
                    </div>
                  ))}
                </div>
                {/* Texte d'étape supprimé à la demande (Étape X sur Y ...) */}

                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Étape 1 : Informations générales */}
                  <div className={currentStep !== 0 ? 'hidden' : ''}>
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                      <Building2 className="text-accent" size={24} />
                      {t('form.sections.companyInfo')}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">{t('form.fields.companyName')}</label>
                        <Input
                          name="companyName"
                          value={formData.companyName}
                          onChange={handleInputChange}
                          required
                          placeholder={t('form.placeholders.companyName')}
                          className="placeholder:text-gray-300"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">{t('form.fields.legalForm')}</label>
                        <Input
                          name="legalForm"
                          value={formData.legalForm}
                          onChange={handleInputChange}
                          required
                          placeholder={t('form.placeholders.legalForm')}
                          className="placeholder:text-gray-300"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">{t('form.fields.registrationNumber')}</label>
                        <Input
                          name="registrationNumber"
                          value={formData.registrationNumber}
                          onChange={handleInputChange}
                          required
                          placeholder={t('form.placeholders.registrationNumber')}
                          className="placeholder:text-gray-300"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">{t('form.fields.address')}</label>
                        <Input
                          name="address"
                          value={formData.address}
                          onChange={handleInputChange}
                          required
                          placeholder={t('form.placeholders.address')}
                          className="placeholder:text-gray-300"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">{t('form.fields.phone')}</label>
                        <Input
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleInputChange}
                          required
                          placeholder={t('form.placeholders.phone')}
                          className="placeholder:text-gray-300"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">{t('form.fields.email')}</label>
                        <Input
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          placeholder={t('form.placeholders.email')}
                          className="placeholder:text-gray-300"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">{t('form.fields.website')}</label>
                        <Input
                          name="website"
                          type="url"
                          value={formData.website}
                          onChange={handleInputChange}
                          placeholder={t('form.placeholders.website')}
                          className="placeholder:text-gray-300"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">{t('form.fields.legalRepresentative')}</label>
                        <Input
                          name="legalRepresentative"
                          value={formData.legalRepresentative}
                          onChange={handleInputChange}
                          required
                          placeholder={t('form.placeholders.legalRepresentative')}
                          className="placeholder:text-gray-300"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Étape 2 : Contact commercial */}
                  <div className={currentStep !== 1 ? 'hidden' : ''}>
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                      <Users className="text-accent" size={24} />
                      {t('form.sections.contactInfo')}
                    </h3>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">{t('form.fields.contactName')}</label>
                        <Input
                          name="contactName"
                          value={formData.contactName}
                          onChange={handleInputChange}
                          required
                          placeholder={t('form.placeholders.contactName')}
                          className="placeholder:text-gray-300"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">{t('form.fields.contactPhone')}</label>
                        <Input
                          name="contactPhone"
                          type="tel"
                          value={formData.contactPhone}
                          onChange={handleInputChange}
                          required
                          placeholder={t('form.placeholders.contactPhone')}
                          className="placeholder:text-gray-300"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">{t('form.fields.contactEmail')}</label>
                        <Input
                          name="contactEmail"
                          type="email"
                          value={formData.contactEmail}
                          onChange={handleInputChange}
                          required
                          placeholder={t('form.placeholders.contactEmail')}
                          className="placeholder:text-gray-300"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Étape 3 : Services/Produits */}
                  <div className={currentStep !== 2 ? 'hidden' : ''}>
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                      <FileText className="text-accent" size={24} />
                      {t('form.sections.services')}
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">{t('form.fields.category')}</label>
                        <select
                          name="category"
                          value={formData.category}
                          onChange={handleInputChange}
                          required
                          className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
                        >
                          <option value="">{t('form.placeholders.category')}</option>
                          <option value="fournitures">{t('form.categories.supplies')}</option>
                          <option value="services">{t('form.categories.services')}</option>
                          <option value="maintenance">{t('form.categories.maintenance')}</option>
                          <option value="logistique">{t('form.categories.logistics')}</option>
                          <option value="equipements">{t('form.categories.equipment')}</option>
                          <option value="travaux">{t('form.categories.works')}</option>
                          <option value="autre">{t('form.categories.other')}</option>
                        </select>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium mb-2">{t('form.fields.description')}</label>
                          <Textarea
                            name="description"
                            value={formData.description}
                            onChange={handleInputChange}
                            required
                            rows={4}
                            placeholder={t('form.placeholders.description')}
                            className="placeholder:text-gray-300"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2">{t('form.fields.capabilities')}</label>
                          <Textarea
                            name="capabilities"
                            value={formData.capabilities}
                            onChange={handleInputChange}
                            rows={3}
                            placeholder={t('form.placeholders.capabilities')}
                            className="placeholder:text-gray-300"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium mb-2">{t('form.fields.references')}</label>
                          <Textarea
                            name="references"
                            value={formData.references}
                            onChange={handleInputChange}
                            rows={3}
                            placeholder={t('form.placeholders.references')}
                            className="placeholder:text-gray-300"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2">{t('form.fields.certifications')}</label>
                          <Textarea
                            name="certifications"
                            value={formData.certifications}
                            onChange={handleInputChange}
                            rows={2}
                            placeholder={t('form.placeholders.certifications')}
                            className="placeholder:text-gray-300"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Étape 4 : Documents */}
                  <div className={currentStep !== 3 ? 'hidden' : ''}>
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                      <Upload className="text-accent" size={24} />
                      {t('form.sections.documents')}
                    </h3>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                      <Upload className="mx-auto mb-4 text-muted-foreground" size={48} />
                      <p className="text-sm text-muted-foreground mb-4">{t('form.documents.description')}</p>
                      <input
                        type="file"
                        multiple
                        onChange={handleFileChange}
                        className="hidden"
                        id="file-upload"
                        accept=".pdf,.doc,.docx"
                      />
                      <label htmlFor="file-upload">
                        <Button type="button" variant="outline" asChild>
                          <span>{t('form.documents.selectFiles')}</span>
                        </Button>
                      </label>
                      {files.length > 0 && (
                        <div className="mt-4 space-y-2">
                          {files.map((file, index) => (
                            <div key={index} className="flex items-center justify-between p-2 bg-secondary rounded">
                              <span className="text-sm">{file.name}</span>
                              <span className="text-xs text-muted-foreground">{(file.size / 1024 / 1024).toFixed(2)} MB</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Navigation par étapes */}
                  <div className="flex flex-wrap items-center justify-end gap-4 pt-8 border-t">
                    <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                      {currentStep > 0 ? (
                        <Button type="button" variant="outline" size="lg" onClick={handlePrevious}>
                          {t('form.previous')}
                        </Button>
                      ) : null}
                      {currentStep < STEPS.length - 1 ? (
                        <Button type="button" size="lg" className="bg-accent hover:bg-accent/90" onClick={handleNext}>
                          {t('form.next')}
                        </Button>
                      ) : (
                        <Button type="submit" size="lg" className="bg-accent hover:bg-accent/90">
                          <Mail className="mr-2" size={20} />
                          {t('form.submit')}
                        </Button>
                      )}
                    </div>
                  </div>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    </main>
  )
}

