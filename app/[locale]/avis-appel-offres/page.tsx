"use client"

import { useState, useEffect } from "react"
import { useTranslations, useLocale } from "next-intl"
import { motion, AnimatePresence } from "framer-motion"
import {
  Calendar,
  ChevronRight,
  Clock,
  FileText,
  Tag,
  AlertTriangle,
  ChevronDown,
  Timer,
  Loader2,
} from "lucide-react"
import Link from "next/link"
import SectionLabel from "@/components/section-label"
import { fetchAppelOffres, type AppelOffre } from "@/lib/appel-offres-api"

// ─── Constants ────────────────────────────────────────────────────────────────

const CATEGORY_STYLES: Record<string, { bg: string; text: string; border: string }> = {
  equipment: { bg: "bg-blue-50",   text: "text-blue-700",   border: "border-blue-200"   },
  services:  { bg: "bg-violet-50", text: "text-violet-700", border: "border-violet-200" },
  supplies:  { bg: "bg-amber-50",  text: "text-amber-700",  border: "border-amber-200"  },
  works:     { bg: "bg-teal-50",   text: "text-teal-700",   border: "border-teal-200"   },
}

const FALLBACK_CAT = { bg: "bg-gray-50", text: "text-gray-600", border: "border-gray-200" }

// ─── Helpers ──────────────────────────────────────────────────────────────────

function getDaysRemaining(deadline: string): number {
  return Math.ceil((new Date(deadline).getTime() - Date.now()) / 86_400_000)
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AvisAppelOffresPage() {
  const t          = useTranslations("tenders")
  const locale     = useLocale()
  const [showClosed, setShowClosed] = useState(false)
  const [tenders, setTenders]       = useState<AppelOffre[]>([])
  const [loading, setLoading]       = useState(true)

  useEffect(() => {
    fetchAppelOffres(locale).then((data) => {
      setTenders(data)
      setLoading(false)
    })
  }, [locale])

  const activeTenders = tenders.filter((ao) => ao.status === "active")
  const closedTenders = tenders.filter((ao) => ao.status === "closed")

  return (
    <main className="bg-white min-h-screen pt-16 sm:pt-20">
      {/* ── Section label ─────────────────────────────────────────────────── */}
      <section className="bg-white pt-10 sm:pt-12">
        <div className="max-w-[98%] mx-auto px-3 sm:px-4 md:px-6 lg:px-6">
          <div className="max-w-[98%] mx-auto">
            <SectionLabel title={t("activeNoticesTitle")} size="small" />
          </div>
        </div>
      </section>

      {/* ── Main content ──────────────────────────────────────────────────── */}
      <section className="bg-white pb-16 sm:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* ── Loading ──────────────────────────────────────────────────── */}
          {loading && (
            <div className="flex items-center justify-center py-20 gap-2 text-gray-400">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span className="text-sm">{t("loading", { defaultMessage: "Chargement…" })}</span>
            </div>
          )}

          {/* ── Active tenders ───────────────────────────────────────────── */}
          {!loading && (
            <div className="mb-4">
              {activeTenders.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col items-center py-16 gap-3 text-center"
                >
                  <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center">
                    <FileText className="w-5 h-5 text-gray-300" />
                  </div>
                  <p className="text-sm text-gray-400">{t("noActiveTenders")}</p>
                </motion.div>
              ) : (
                <div className="space-y-4">
                  {activeTenders.map((ao, i) => (
                    <TenderCard key={ao.id} tender={ao} locale={locale} index={i} />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ── Closed tenders (collapsible) ─────────────────────────────── */}
          {!loading && closedTenders.length > 0 && (
            <div className="mt-10 pt-8 border-t border-gray-100">
              <button
                onClick={() => setShowClosed((v) => !v)}
                className="flex items-center gap-2 text-sm font-semibold text-gray-400 hover:text-gray-700 transition-colors mb-5"
              >
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${showClosed ? "rotate-180" : ""}`}
                />
                {t("closedNoticesTitle")} ({closedTenders.length})
              </button>

              <AnimatePresence>
                {showClosed && (
                  <motion.div
                    key="closed-list"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.28, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="space-y-3 py-1">
                      {closedTenders.map((ao, i) => (
                        <TenderCard key={ao.id} tender={ao} locale={locale} index={i} isClosed />
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}

// ─── Tender Card ──────────────────────────────────────────────────────────────

function TenderCard({
  tender,
  locale,
  index,
  isClosed = false,
}: {
  tender: AppelOffre
  locale: string
  index: number
  isClosed?: boolean
}) {
  const t        = useTranslations("tenders")
  const daysLeft = getDaysRemaining(tender.deadline)
  const isUrgent = !isClosed && daysLeft > 0 && daysLeft <= 7
  const cat      = CATEGORY_STYLES[tender.category] ?? FALLBACK_CAT

  const tCat: Record<string, string> = {
    equipment: locale === "en" ? "Equipment" : "Équipements",
    services:  locale === "en" ? "Services"  : "Services",
    supplies:  locale === "en" ? "Supplies"  : "Fournitures",
    works:     locale === "en" ? "Works"     : "Travaux",
  }

  const fmt = (d: string) =>
    new Date(d).toLocaleDateString(locale === "en" ? "en-US" : "fr-FR", {
      day: "numeric", month: "short", year: "numeric",
    })

  return (
    <Link href={`/${locale}/avis-appel-offres/${tender.id}`}>
      <motion.article
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.07, duration: 0.45 }}
        whileHover={{ y: -2 }}
        className={`group flex rounded-xl border bg-white overflow-hidden cursor-pointer transition-all duration-200 ${
          isClosed
            ? "border-gray-100"
            : "border-gray-200 shadow-sm hover:shadow-[0_6px_24px_rgba(0,0,0,0.07)] hover:border-primary/20"
        }`}
      >
        {/* Left accent bar */}
        <div
          className={`w-[3px] flex-shrink-0 transition-colors ${
            isClosed ? "bg-gray-200" : isUrgent ? "bg-amber-400" : "bg-primary"
          }`}
        />

        <div className="flex-1 px-5 py-5 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-start gap-4 lg:gap-6">

            {/* Info */}
            <div className="flex-1 min-w-0">
              {/* Badges */}
              <div className="flex flex-wrap items-center gap-2 mb-2.5">
                <code
                  className="text-[11px] font-mono font-semibold tracking-wider rounded px-2 py-px"
                  style={{ color: "#8a96a8", background: "#f7f8fa", border: "1px solid #eaecf0" }}
                >
                  {tender.reference}
                </code>

                <span
                  className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-px rounded-full border ${cat.bg} ${cat.text} ${cat.border}`}
                >
                  <Tag className="w-2.5 h-2.5" />
                  {tCat[tender.category] ?? tender.category}
                </span>

                {isUrgent && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-px rounded-full">
                    <AlertTriangle className="w-2.5 h-2.5" />
                    {t("urgent")}
                  </span>
                )}

                {isClosed && (
                  <span className="inline-flex items-center text-[11px] font-medium text-gray-400 bg-gray-50 border border-gray-100 px-2 py-px rounded-full">
                    {t("deadlinePassed")}
                  </span>
                )}
              </div>

              {/* Title */}
              <h3
                className={`text-base sm:text-[17px] font-bold leading-snug mb-1.5 transition-colors line-clamp-2 ${
                  isClosed ? "text-gray-400" : "text-gray-900 group-hover:text-primary"
                }`}
              >
                {tender.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-gray-400 line-clamp-2 leading-relaxed">
                {tender.description}
              </p>
            </div>

            {/* Meta + CTA */}
            <div className="flex flex-row lg:flex-col items-end justify-between lg:items-end gap-3 flex-shrink-0 lg:min-w-[200px] lg:text-right">
              <div className="space-y-1.5">
                <div className="flex items-center lg:justify-end gap-1.5 text-[11px] text-gray-400">
                  <Clock className="w-3 h-3 flex-shrink-0 text-gray-300" />
                  <span>
                    {t("publishedOn")}{" "}
                    <span className="font-medium text-gray-500">{fmt(tender.publish_date)}</span>
                  </span>
                </div>

                <div
                  className={`flex items-center lg:justify-end gap-1.5 text-[11px] ${
                    isUrgent ? "text-amber-600" : "text-gray-400"
                  }`}
                >
                  <Calendar
                    className={`w-3 h-3 flex-shrink-0 ${isUrgent ? "text-amber-400" : "text-gray-300"}`}
                  />
                  <span>
                    {t("depositDeadlineLabel")}{" "}
                    <span className={`font-semibold ${isUrgent ? "text-amber-700" : "text-gray-600"}`}>
                      {fmt(tender.deadline)}
                    </span>
                  </span>
                </div>

                {!isClosed && daysLeft > 0 && (
                  <div
                    className={`flex items-center lg:justify-end gap-1 text-[11px] font-bold ${
                      isUrgent ? "text-amber-600" : "text-emerald-600"
                    }`}
                  >
                    <Timer className={`w-3 h-3 ${isUrgent ? "text-amber-400" : "text-emerald-400"}`} />
                    {daysLeft} {t("daysRemaining")}
                  </div>
                )}
              </div>

              {/* CTA */}
              <span
                className={`inline-flex items-center gap-1 text-xs font-bold transition-all ${
                  isClosed ? "text-gray-300" : "text-primary group-hover:gap-2"
                }`}
              >
                {t("viewNoticeDetails")}
                <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>

          </div>
        </div>
      </motion.article>
    </Link>
  )
}
