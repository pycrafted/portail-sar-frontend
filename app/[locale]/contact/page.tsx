"use client"

import { Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import SectionLabel from "@/components/section-label"
import { useTranslations, useLocale } from "next-intl"
import { useState } from "react"

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://10.113.245.164:8000"

export default function ContactPage() {
  const t = useTranslations('contact')
  const tForm = useTranslations('contact.form')
  const locale = useLocale()
  const [ref2, inView2] = useInView({ triggerOnce: true, threshold: 0.1 })

  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })
  const [submitting, setSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [submitError, setSubmitError] = useState("")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setSubmitError("")

    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, locale }),
      })

      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data?.message || "Une erreur est survenue.")
      }

      setSubmitSuccess(true)
      setForm({ first_name: "", last_name: "", email: "", phone: "", subject: "", message: "" })
    } catch (err: unknown) {
      setSubmitError(err instanceof Error ? err.message : "Une erreur est survenue.")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="pt-20 min-h-screen bg-white">
      <section className="pt-8 pb-10 sm:pb-14 md:pb-16 lg:pb-20 xl:pb-24 bg-white relative overflow-hidden" ref={ref2}>
        <div className="max-w-[98%] mx-auto px-3 sm:px-4 lg:px-6">
          <div className="max-w-[98%] mx-auto">
            <SectionLabel title={t('title')} size="small" variant="overline" />
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 mt-8 sm:mt-10 md:mt-12 lg:mt-16">
          <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6 sm:gap-8 lg:gap-10 items-stretch">

            {/* ── Colonne info ── */}
            <div className="flex flex-col gap-4 sm:gap-5">

              {/* Téléphone */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={inView2 ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="border border-neutral-200 border-l-4 border-l-primary bg-white transition-shadow duration-300 hover:shadow-md p-4 sm:p-5"
              >
                <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">{t('phone')}</p>
                <div className="h-0.5 w-10 bg-primary/70 mt-1 mb-3" aria-hidden />
                <div className="space-y-3">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-0.5">{t('standard')}</p>
                    <p className="text-sm font-semibold text-gray-900">+221 33 839 84 39</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-0.5">{t('greenNumber')}</p>
                    <p className="text-sm font-semibold text-primary">800 00 34 34</p>
                  </div>
                </div>
              </motion.div>

              {/* E-mail */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={inView2 ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="border border-neutral-200 border-l-4 border-l-primary bg-white transition-shadow duration-300 hover:shadow-md p-4 sm:p-5"
              >
                <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">{t('email')}</p>
                <div className="h-0.5 w-10 bg-primary/70 mt-1 mb-3" aria-hidden />
                <a
                  href="mailto:sar@sar.sn"
                  className="text-sm font-semibold text-gray-900 hover:text-primary transition-colors"
                >
                  sar@sar.sn
                </a>
              </motion.div>

              {/* Horaires */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={inView2 ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="border border-neutral-200 border-l-4 border-l-primary bg-white transition-shadow duration-300 hover:shadow-md p-4 sm:p-5"
              >
                <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">{t('officeHours')}</p>
                <div className="h-0.5 w-10 bg-primary/70 mt-1 mb-3" aria-hidden />
                <div className="space-y-3">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-0.5">{t('mondayThursday')}</p>
                    <p className="text-sm font-semibold text-gray-900">{t('hoursText')}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-0.5">{t('friday')}</p>
                    <p className="text-sm font-semibold text-gray-900">{t('fridayHours')}</p>
                  </div>
                  <div className="pt-2 border-t border-gray-100">
                    <p className="text-xs text-gray-600 leading-relaxed">{t('plantHours')}</p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* ── Formulaire ── */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={inView2 ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="border border-neutral-200 border-l-4 border-l-primary bg-white transition-shadow duration-300 hover:shadow-md p-5 sm:p-6 md:p-8 flex flex-col"
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">{t('sendMessage')}</p>
              <div className="h-0.5 w-10 bg-primary/70 mt-1 mb-3" aria-hidden />

              {submitSuccess ? (
                <div className="flex-1 flex flex-col items-center justify-center py-12 text-center border border-emerald-200 border-l-4 border-l-emerald-500 bg-emerald-50 space-y-3">
                  <div className="flex h-12 w-12 items-center justify-center bg-emerald-600 text-white text-xl font-bold">✓</div>
                  <p className="text-base font-semibold text-emerald-900">{tForm('successMessage')}</p>
                  <Button
                    variant="outline"
                    onClick={() => setSubmitSuccess(false)}
                    className="mt-2 !rounded-none"
                  >
                    {tForm('sendAnother')}
                  </Button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-4 sm:space-y-5 flex-1 flex flex-col [&_input]:!rounded-none [&_textarea]:!rounded-none [&_input]:placeholder:text-gray-300 [&_textarea]:placeholder:text-gray-300"
                >
                  <div className="grid md:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label className="block text-sm font-medium mb-1.5">{tForm('firstName')} <span className="text-red-500">*</span></label>
                      <Input name="first_name" value={form.first_name} onChange={handleChange} placeholder={tForm('firstNamePlaceholder')} required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1.5">{tForm('lastName')} <span className="text-red-500">*</span></label>
                      <Input name="last_name" value={form.last_name} onChange={handleChange} placeholder={tForm('lastNamePlaceholder')} required />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label className="block text-sm font-medium mb-1.5">{tForm('email')} <span className="text-red-500">*</span></label>
                      <Input type="email" name="email" value={form.email} onChange={handleChange} placeholder={tForm('emailPlaceholder')} required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1.5">{tForm('phone')}</label>
                      <Input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder={tForm('phonePlaceholder')} />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1.5">{tForm('subject')} <span className="text-red-500">*</span></label>
                    <Input name="subject" value={form.subject} onChange={handleChange} placeholder={tForm('subjectPlaceholder')} required />
                  </div>

                  <div className="flex-1 flex flex-col">
                    <label className="block text-sm font-medium mb-1.5">{tForm('message')} <span className="text-red-500">*</span></label>
                    <Textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder={tForm('messagePlaceholder')}
                      rows={8}
                      required
                      className="flex-1 !rounded-none"
                    />
                  </div>

                  {submitError && (
                    <div className="border-l-4 border-l-red-500 bg-red-50 px-4 py-3 text-sm text-red-700">
                      {submitError}
                    </div>
                  )}

                  <Button
                    type="submit"
                    disabled={submitting}
                    className="!rounded-none w-full bg-accent hover:bg-accent/90 text-accent-foreground py-5 text-sm font-semibold disabled:opacity-60"
                  >
                    {submitting ? (
                      <span className="flex items-center gap-2 justify-center">
                        <Loader2 size={16} className="animate-spin" />
                        {tForm('sending')}
                      </span>
                    ) : tForm('send')}
                  </Button>

                  <p className="text-xs text-gray-400 text-center">
                    * {tForm('requiredFields')}
                  </p>
                </form>
              )}
            </motion.div>

          </div>
        </div>
      </section>
    </main>
  )
}
