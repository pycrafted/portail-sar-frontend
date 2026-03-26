"use client"

import { useState, useEffect } from "react"
import { useTranslations, useLocale } from "next-intl"
import { motion, AnimatePresence } from "framer-motion"
import {
  Calendar,
  Clock,
  FileText,
  Tag,
  AlertTriangle,
  ChevronDown,
  Timer,
  Loader2,
  ChevronRight,
} from "lucide-react"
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
  const [selectedId, setSelectedId] = useState<number | null>(null)

  useEffect(() => {
    fetchAppelOffres(locale).then((data) => {
      setTenders(data)
      // Sélectionner le premier actif par défaut
      const firstActive = data.find((ao) => ao.status === "active")
      if (firstActive) setSelectedId(firstActive.id)
      setLoading(false)
    })
  }, [locale])

  const activeTenders = tenders.filter((ao) => ao.status === "active")
  const closedTenders = tenders.filter((ao) => ao.status === "closed")
  const selected      = tenders.find((ao) => ao.id === selectedId) ?? null

  const fmt = (d: string) =>
    new Date(d).toLocaleDateString(locale === "en" ? "en-US" : "fr-FR", {
      day: "numeric", month: "long", year: "numeric",
    })

  const tCat: Record<string, string> = {
    equipment: locale === "en" ? "Equipment" : "Équipements",
    services:  locale === "en" ? "Services"  : "Services",
    supplies:  locale === "en" ? "Supplies"  : "Fournitures",
    works:     locale === "en" ? "Works"     : "Travaux",
  }

  return (
    <main className="bg-white min-h-screen pt-16 sm:pt-20">
      {/* ── Section label ─────────────────────────────────────────────────── */}
      <section className="bg-white pt-10 sm:pt-12">
        <div className="max-w-[98%] mx-auto px-3 sm:px-4 md:px-6 lg:px-6">
          <div className="max-w-[98%] mx-auto">
            <SectionLabel title={t("activeNoticesTitle")} size="small" variant="overline" />
          </div>
        </div>
      </section>

      {/* ── Main layout : sidebar + detail ────────────────────────────────── */}
      <section className="bg-white pb-16 sm:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {loading ? (
            <div className="flex items-center justify-center py-20 gap-2 text-gray-400">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span className="text-sm">{t("loading", { defaultMessage: "Chargement…" })}</span>
            </div>
          ) : (
            <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-start">

              {/* ── Sidebar ─────────────────────────────────────────────── */}
              <aside className="w-full lg:w-[320px] xl:w-[360px] flex-shrink-0 lg:sticky lg:top-24">
                <div className="rounded-xl border border-gray-200 shadow-sm overflow-hidden">

                  {/* Actives */}
                  {activeTenders.length === 0 ? (
                    <div className="flex flex-col items-center py-10 gap-2 text-center px-4">
                      <FileText className="w-5 h-5 text-gray-300" />
                      <p className="text-sm text-gray-400">{t("noActiveTenders")}</p>
                    </div>
                  ) : (
                    <ul className="divide-y divide-gray-100">
                      {activeTenders.map((ao) => (
                        <SidebarItem
                          key={ao.id}
                          tender={ao}
                          locale={locale}
                          isSelected={selectedId === ao.id}
                          onClick={() => setSelectedId(ao.id)}
                        />
                      ))}
                    </ul>
                  )}

                  {/* Clôturées (collapsible) */}
                  {closedTenders.length > 0 && (
                    <div className="border-t border-gray-100">
                      <button
                        onClick={() => setShowClosed((v) => !v)}
                        className="w-full flex items-center gap-2 px-4 py-3 text-xs font-semibold text-gray-400 hover:text-gray-700 hover:bg-gray-50 transition-colors"
                      >
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${showClosed ? "rotate-180" : ""}`}
                        />
                        {t("closedNoticesTitle")} ({closedTenders.length})
                      </button>

                      <AnimatePresence>
                        {showClosed && (
                          <motion.ul
                            key="closed"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.25, ease: "easeInOut" }}
                            className="overflow-hidden divide-y divide-gray-100"
                          >
                            {closedTenders.map((ao) => (
                              <SidebarItem
                                key={ao.id}
                                tender={ao}
                                locale={locale}
                                isSelected={selectedId === ao.id}
                                onClick={() => setSelectedId(ao.id)}
                                isClosed
                              />
                            ))}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </div>
                  )}
                </div>
              </aside>

              {/* ── Detail panel ────────────────────────────────────────── */}
              <div className="flex-1 min-w-0">
                {selected ? (
                  <motion.div
                    key={selected.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* En-tête */}
                    <div className="mb-6 rounded-2xl border border-slate-200 bg-gradient-to-r from-slate-50 to-white px-5 sm:px-7 py-6 shadow-sm">
                      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                        <div className="space-y-2">
                          <p className="text-xs font-semibold text-primary uppercase tracking-[0.2em]">
                            {t("intro.noticeLabel")}
                          </p>
                          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
                            {selected.title}
                          </h1>
                          <p className="text-sm text-slate-600 max-w-2xl">
                            {selected.description}
                          </p>
                        </div>

                        <div className="mt-2 md:mt-0 flex flex-col gap-2 text-xs sm:text-sm text-slate-800 flex-shrink-0">
                          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-mono text-slate-700">
                            <Tag className="w-3 h-3" />
                            {selected.reference}
                          </div>
                          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-medium text-slate-600">
                            {tCat[selected.category] ?? selected.category}
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-primary" />
                            <span className="font-semibold mr-1">{t("publishedOn")} </span>
                            <span>{fmt(selected.publish_date)}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-primary" />
                            <span className="font-semibold mr-1">{t("deadline")} </span>
                            <span>{fmt(selected.deadline)}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* PDF embed */}
                    <div>
                      <h2 className="text-sm font-semibold text-slate-900 mb-3 flex items-center gap-2">
                        <FileText className="w-4 h-4 text-primary" />
                        {t("documentsToDownload")}
                      </h2>

                      {selected.pdf_url ? (
                        <div className="rounded-lg border border-slate-200 shadow-sm overflow-hidden">
                          <iframe
                            src={`${selected.pdf_url}#toolbar=0&navpanes=0&scrollbar=1&view=FitH`}
                            className="w-full"
                            style={{ height: "calc(100vh - 200px)", border: "none", display: "block" }}
                            title={selected.title}
                          />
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
                  </motion.div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-24 gap-3 text-center rounded-xl border border-dashed border-gray-200 bg-gray-50">
                    <FileText className="w-8 h-8 text-gray-300" />
                    <p className="text-sm text-gray-400">
                      {t("selectNotice", { defaultMessage: "Sélectionnez un avis pour voir les détails." })}
                    </p>
                  </div>
                )}
              </div>

            </div>
          )}
        </div>
      </section>
    </main>
  )
}

// ─── Sidebar Item ─────────────────────────────────────────────────────────────

function SidebarItem({
  tender,
  locale,
  isSelected,
  onClick,
  isClosed = false,
}: {
  tender: AppelOffre
  locale: string
  isSelected: boolean
  onClick: () => void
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
    <li>
      <button
        onClick={onClick}
        className={`w-full text-left px-4 py-4 transition-all duration-150 flex items-start gap-3 group ${
          isSelected
            ? "bg-primary/5 border-l-2 border-primary"
            : "hover:bg-gray-50 border-l-2 border-transparent"
        } ${isClosed ? "opacity-60" : ""}`}
      >
        {/* Accent left bar déjà géré via border-l-2 */}
        <div className="flex-1 min-w-0">
          {/* Badges */}
          <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
            <code
              className="text-[10px] font-mono font-semibold tracking-wider rounded px-1.5 py-px"
              style={{ color: "#8a96a8", background: "#f7f8fa", border: "1px solid #eaecf0" }}
            >
              {tender.reference}
            </code>
            <span
              className={`inline-flex items-center gap-1 text-[10px] font-semibold px-1.5 py-px rounded-full border ${cat.bg} ${cat.text} ${cat.border}`}
            >
              <Tag className="w-2 h-2" />
              {tCat[tender.category] ?? tender.category}
            </span>
            {isUrgent && (
              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-1.5 py-px rounded-full">
                <AlertTriangle className="w-2 h-2" />
                {t("urgent")}
              </span>
            )}
          </div>

          {/* Title */}
          <p className={`text-xs font-semibold leading-snug line-clamp-2 mb-1.5 ${
            isSelected ? "text-primary" : "text-gray-800 group-hover:text-primary"
          }`}>
            {tender.title}
          </p>

          {/* Deadline */}
          <div className={`flex items-center gap-1 text-[10px] ${isUrgent ? "text-amber-600" : "text-gray-400"}`}>
            {isClosed ? (
              <Calendar className="w-2.5 h-2.5 text-gray-300 flex-shrink-0" />
            ) : (
              <Timer className={`w-2.5 h-2.5 flex-shrink-0 ${isUrgent ? "text-amber-400" : "text-gray-300"}`} />
            )}
            {isClosed
              ? fmt(tender.deadline)
              : daysLeft > 0
                ? `${daysLeft} ${t("daysRemaining")}`
                : fmt(tender.deadline)
            }
          </div>
        </div>

        <ChevronRight
          className={`w-3.5 h-3.5 flex-shrink-0 mt-0.5 transition-transform ${
            isSelected ? "text-primary translate-x-0.5" : "text-gray-300 group-hover:text-gray-400"
          }`}
        />
      </button>
    </li>
  )
}
