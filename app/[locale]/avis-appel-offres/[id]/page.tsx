"use client"

import { useEffect, useState } from "react"
import { useLocale, useTranslations } from "next-intl"
import { useParams } from "next/navigation"
import { motion } from "framer-motion"
import { Calendar, Clock, FileText, ArrowRight, Tag, Loader2 } from "lucide-react"
import Link from "next/link"
import SectionLabel from "@/components/section-label"
import { fetchAppelOffre, type AppelOffre } from "@/lib/appel-offres-api"

export default function AvisAppelOffresDetailPage() {
  const t      = useTranslations("tenders")
  const locale = useLocale()
  const params = useParams()
  const id     = params?.id as string

  const [tender, setTender]     = useState<AppelOffre | null>(null)
  const [loading, setLoading]   = useState(true)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    if (!id) return
    fetchAppelOffre(id, locale).then((data) => {
      if (!data) setNotFound(true)
      else setTender(data)
      setLoading(false)
    })
  }, [id, locale])

  const fmt = (d: string) =>
    new Date(d).toLocaleDateString(locale === "en" ? "en-US" : "fr-FR", {
      day: "numeric", month: "long", year: "numeric",
    })

  // ── Loading ──────────────────────────────────────────────────────────────
  if (loading) {
    return (
      <main className="min-h-screen bg-white pt-16 sm:pt-20">
        <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex items-center justify-center gap-2 text-gray-400">
          <Loader2 className="w-4 h-4 animate-spin" />
          <span className="text-sm">{t("loading", { defaultMessage: "Chargement…" })}</span>
        </section>
      </main>
    )
  }

  // ── Not found ────────────────────────────────────────────────────────────
  if (notFound || !tender) {
    return (
      <main className="min-h-screen bg-white pt-16 sm:pt-20">
        <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <p className="text-sm text-gray-500 mb-2">{t("error")}</p>
          <p className="text-base text-gray-700">{t("errors.detailNotFound")}</p>
          <div className="mt-6">
            <Link
              href={`/${locale}/avis-appel-offres`}
              className="inline-flex items-center text-sm font-medium text-primary hover:underline"
            >
              <ArrowRight className="w-4 h-4 mr-1" />
              {t("backToNotices", { defaultMessage: "Retour aux avis" })}
            </Link>
          </div>
        </section>
      </main>
    )
  }

  const tCat: Record<string, string> = {
    equipment: locale === "en" ? "Equipment" : "Équipements",
    services:  locale === "en" ? "Services"  : "Services",
    supplies:  locale === "en" ? "Supplies"  : "Fournitures",
    works:     locale === "en" ? "Works"     : "Travaux",
  }

  return (
    <main className="min-h-screen bg-white pt-16 sm:pt-20">
      {/* Section label */}
      <section className="bg-white pt-10 sm:pt-12">
        <div className="max-w-[98%] mx-auto px-3 sm:px-4 md:px-6 lg:px-6">
          <div className="max-w-[98%] mx-auto">
            <SectionLabel title={t("noticesTitle")} size="small" />
          </div>
        </div>
      </section>

      <section className="bg-white pb-16 sm:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Fil d'Ariane */}
          <div className="text-xs text-gray-500 mb-4 flex items-center gap-1">
            <Link
              href={`/${locale}/avis-appel-offres`}
              className="hover:text-primary hover:underline"
            >
              {t("noticesTitle")}
            </Link>
            <span>/</span>
            <span className="font-medium text-gray-700">{tender.reference}</span>
          </div>

          {/* En-tête */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 rounded-2xl border border-slate-200 bg-gradient-to-r from-slate-50 to-white px-5 sm:px-7 py-6 shadow-sm"
          >
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div className="space-y-2">
                <p className="text-xs font-semibold text-primary uppercase tracking-[0.2em]">
                  {t("intro.noticeLabel")}
                </p>
                <h1 className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
                  {tender.title}
                </h1>
                <p className="text-sm text-slate-600 max-w-2xl">
                  {tender.description}
                </p>
              </div>

              <div className="mt-2 md:mt-0 flex flex-col gap-2 text-xs sm:text-sm text-slate-800">
                <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-mono text-slate-700">
                  <Tag className="w-3 h-3" />
                  {tender.reference}
                </div>
                <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-medium text-slate-600">
                  {tCat[tender.category] ?? tender.category}
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-primary" />
                  <span className="font-semibold mr-1">{t("publishedOn")} </span>
                  <span>{fmt(tender.publish_date)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-primary" />
                  <span className="font-semibold mr-1">{t("deadline")} </span>
                  <span>{fmt(tender.deadline)}</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* PDF embed */}
          <div className="mt-8">
            <h2 className="text-sm font-semibold text-slate-900 mb-3 flex items-center gap-2">
              <FileText className="w-4 h-4 text-primary" />
              {t("documentsToDownload")}
            </h2>

            {tender.pdf_url ? (
              <div className="relative w-full max-w-5xl mx-auto rounded-lg border border-slate-200 shadow-sm overflow-hidden">
                <div className="relative w-full" style={{ paddingBottom: "80vh", maxHeight: "80vh" }}>
                  <iframe
                    src={tender.pdf_url}
                    className="absolute top-0 left-0 w-full h-full"
                    style={{ border: "none" }}
                    title={tender.title}
                  />
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center py-12 gap-3 text-center rounded-xl border border-dashed border-slate-200 bg-slate-50">
                <FileText className="w-8 h-8 text-slate-300" />
                <p className="text-sm text-slate-400">
                  {t("noPdfAvailable", { defaultMessage: "Aucun document disponible pour cet avis." })}
                </p>
              </div>
            )}
          </div>

        </div>
      </section>
    </main>
  )
}
