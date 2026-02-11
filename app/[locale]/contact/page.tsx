"use client"

import { Phone, Mail, Clock } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import SectionLabel from "@/components/section-label"
import { useTranslations } from "next-intl"

export default function ContactPage() {
  const t = useTranslations('contact')
  const tForm = useTranslations('contact.form')
  const [ref2, inView2] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <main className="pt-20 min-h-screen bg-white">
      {/* Contact Info & Form */}
      <section className="py-24 bg-white relative overflow-hidden" ref={ref2}>
        <div className="max-w-[98%] mx-auto px-2 sm:px-4 lg:px-6">
          <div className="max-w-[98%] mx-auto">
            <SectionLabel
              title={t('title')}
            />
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
          <div className="grid lg:grid-cols-3 gap-8 items-stretch">
            {/* Contact Cards */}
            <div className="flex flex-col h-full gap-6">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={inView2 ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="flex-1 flex flex-col"
              >
                <motion.div
                  animate={inView2 ? {
                    scale: [1, 1.02, 1],
                  } : {}}
                  transition={{
                    duration: 3,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                  }}
                  className="flex-1 flex flex-col"
                >
                  <Card className="border-2 border-gray-200 hover:border-accent transition-all duration-300 shadow-sm hover:shadow-xl flex-1 flex flex-col">
                  <CardContent className="p-5 flex-1 flex flex-col">
                    <div className="flex items-start gap-3 flex-1">
                      <div className="flex-shrink-0 p-2.5 bg-accent/10 rounded-lg">
                        <Phone className="text-accent" size={20} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-sm mb-2 text-gray-900">{t('phone')}</h3>
                        <div className="space-y-1.5">
                          <div>
                            <Badge className="mb-1 text-xs bg-accent/10 text-accent border-accent/30">{t('standard')}</Badge>
                            <p className="font-semibold text-sm text-gray-900">+221 33 839 84 39</p>
                          </div>
                          <div>
                            <Badge className="mb-1 text-xs bg-accent/10 text-accent border-accent/30">{t('greenNumber')}</Badge>
                            <p className="font-semibold text-sm text-accent">800 00 34 34</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={inView2 ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="flex-1 flex flex-col"
              >
                <motion.div
                  animate={inView2 ? {
                    scale: [1, 1.02, 1],
                  } : {}}
                  transition={{
                    duration: 3,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                  }}
                  className="flex-1 flex flex-col"
                >
                  <Card className="border-2 border-gray-200 hover:border-accent transition-all duration-300 shadow-sm hover:shadow-xl flex-1 flex flex-col">
                  <CardContent className="p-5 flex-1 flex flex-col">
                    <div className="flex items-start gap-3 flex-1">
                      <div className="flex-shrink-0 p-2.5 bg-accent/10 rounded-lg">
                        <Mail className="text-accent" size={20} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-sm mb-2 text-gray-900">{t('email')}</h3>
                        <Badge className="mb-1 text-xs bg-accent/10 text-accent border-accent/30">{t('generalContact')}</Badge>
                        <a href="mailto:sar@sar.sn" className="font-semibold text-sm text-gray-900 hover:text-accent hover:underline block mt-1.5">
                          sar@sar.sn
                        </a>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={inView2 ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex-1 flex flex-col"
              >
              <motion.div
                  animate={inView2 ? {
                    scale: [1, 1.02, 1],
                  } : {}}
                  transition={{
                    duration: 3,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                  }}
                  className="flex-1 flex flex-col"
              >
                  <Card className="border-2 border-gray-200 hover:border-accent transition-all duration-300 shadow-sm hover:shadow-xl flex-1 flex flex-col">
                  <CardContent className="p-5 flex-1 flex flex-col">
                    <div className="flex items-start gap-3 flex-1">
                      <div className="flex-shrink-0 p-2.5 bg-accent/10 rounded-lg">
                        <Clock className="text-accent" size={20} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-sm mb-2 text-gray-900">{t('officeHours')}</h3>
                        <div className="space-y-1.5">
                          <div>
                            <Badge className="mb-1 text-xs bg-accent/10 text-accent border-accent/30">{t('mondayThursday')}</Badge>
                            <p className="font-semibold text-sm text-gray-900">{t('hoursText')}</p>
                          </div>
                          <div>
                            <Badge className="mb-1 text-xs bg-accent/10 text-accent border-accent/30">{t('friday')}</Badge>
                            <p className="font-semibold text-sm text-gray-900">{t('fridayHours')}</p>
                          </div>
                          <p className="text-xs font-semibold text-gray-700 mt-2 pt-2 border-t border-gray-200">{t('plantHours')}</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                </motion.div>
              </motion.div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2 flex flex-col h-full">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={inView2 ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="flex-1 flex flex-col"
              >
                <Card className="border-2 border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 flex-1 flex flex-col">
                  <CardContent className="p-8 flex-1 flex flex-col">
                    <h2 className="text-3xl font-bold mb-6">
                      {t('sendMessage')}
                    </h2>

                  <form className="space-y-6 flex-1 flex flex-col">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium mb-2">{tForm('firstName')} *</label>
                        <Input placeholder={tForm('firstNamePlaceholder')} required />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">{tForm('lastName')} *</label>
                        <Input placeholder={tForm('lastNamePlaceholder')} required />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium mb-2">{tForm('email')} *</label>
                        <Input type="email" placeholder={tForm('emailPlaceholder')} required />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">{tForm('phone')}</label>
                        <Input type="tel" placeholder={tForm('phonePlaceholder')} />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">{tForm('subject')} *</label>
                      <Input placeholder={tForm('subjectPlaceholder')} required />
                    </div>

                    <div className="flex-1 flex flex-col">
                      <label className="block text-sm font-medium mb-2">{tForm('message')} *</label>
                      <Textarea placeholder={tForm('messagePlaceholder')} rows={8} required className="flex-1" />
                    </div>

                    <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground text-lg py-6">
                      {tForm('send')}
                    </Button>
                  </form>

                  <p className="text-sm text-muted-foreground mt-6 text-center">
                    * {tForm('requiredFields')}
                  </p>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
