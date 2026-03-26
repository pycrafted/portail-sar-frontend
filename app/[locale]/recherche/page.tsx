"use client"

import { useEffect, useState, useCallback } from "react"
import { useSearchParams } from "next/navigation"
import { useLocale } from "next-intl"
import Link from "next/link"
import { Search, FileText, Briefcase, Newspaper, ChevronRight } from "lucide-react"
import { searchStaticPages, type StaticPage } from "@/lib/static-search-index"

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"

interface ApiResult {
  type: "actualite" | "appel_offre" | "emploi"
  id: number
  title: string
  excerpt: string
  url: string
  badge?: string
  department?: string
  image?: string
}

interface SearchResponse {
  results: ApiResult[]
  query: string
  total: number
}

const typeConfig = {
  page: {
    label: { fr: "Pages", en: "Pages" },
    icon: FileText,
    color: "#1D1D1B",
  },
  actualite: {
    label: { fr: "Actualités", en: "News" },
    icon: Newspaper,
    color: "#E52621",
  },
  appel_offre: {
    label: { fr: "Appels d'offres", en: "Tenders" },
    icon: Briefcase,
    color: "#d40924",
  },
  emploi: {
    label: { fr: "Offres d'emploi", en: "Job Offers" },
    icon: Briefcase,
    color: "#1D1D1B",
  },
}

export default function RecherchePage() {
  const searchParams = useSearchParams()
  const locale = useLocale()
  const query = searchParams.get("q") || ""

  const [apiResults, setApiResults] = useState<ApiResult[]>([])
  const [staticResults, setStaticResults] = useState<StaticPage[]>([])
  const [loading, setLoading] = useState(false)

  const fetchResults = useCallback(async (q: string) => {
    if (q.trim().length < 2) {
      setApiResults([])
      setStaticResults([])
      return
    }

    setLoading(true)
    try {
      const res = await fetch(`${API_URL}/api/search?q=${encodeURIComponent(q)}&locale=${locale}`)
      if (res.ok) {
        const data: SearchResponse = await res.json()
        setApiResults(data.results)
      }
    } catch {
      setApiResults([])
    } finally {
      setLoading(false)
    }

    setStaticResults(searchStaticPages(q, locale))
  }, [locale])

  useEffect(() => {
    fetchResults(query)
  }, [query, fetchResults])

  const total = apiResults.length + staticResults.length

  // Group API results by type
  const grouped = apiResults.reduce<Record<string, ApiResult[]>>((acc, r) => {
    if (!acc[r.type]) acc[r.type] = []
    acc[r.type].push(r)
    return acc
  }, {})

  return (
    <main className="pt-20 min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <div className="h-0.5 w-10 bg-primary" />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">
            {locale === "en" ? "Search results" : "Résultats de recherche"}
          </h1>
          {query && !loading && (
            <p className="text-sm text-gray-500">
              {total} {total <= 1 ? (locale === "en" ? "result" : "résultat") : (locale === "en" ? "results" : "résultats")}{" "}
              {locale === "en" ? "for" : "pour"}{" "}
              <span className="font-semibold text-gray-800">&ldquo;{query}&rdquo;</span>
            </p>
          )}
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex items-center gap-3 text-gray-500 py-12">
            <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            <span className="text-sm">{locale === "en" ? "Searching…" : "Recherche en cours…"}</span>
          </div>
        )}

        {/* No query */}
        {!query && !loading && (
          <div className="py-16 text-center">
            <Search className="w-12 h-12 text-gray-200 mx-auto mb-4" />
            <p className="text-gray-400 text-base">
              {locale === "en" ? "Enter a search term in the navigation bar." : "Entrez un terme dans la barre de navigation."}
            </p>
          </div>
        )}

        {/* No results */}
        {query && !loading && total === 0 && (
          <div className="py-16 text-center">
            <Search className="w-12 h-12 text-gray-200 mx-auto mb-4" />
            <p className="text-gray-500 text-base">
              {locale === "en"
                ? `No results found for "${query}".`
                : `Aucun résultat pour « ${query} ».`}
            </p>
          </div>
        )}

        {/* Static pages */}
        {!loading && staticResults.length > 0 && (
          <ResultGroup
            label={locale === "en" ? "Pages" : "Pages"}
            icon={FileText}
            color="#1D1D1B"
          >
            {staticResults.map((page) => {
              const title = locale === "en" ? page.titleEn : page.titleFr
              const desc  = locale === "en" ? page.descriptionEn : page.descriptionFr
              return (
                <ResultItem
                  key={page.url}
                  title={title}
                  excerpt={desc}
                  href={`/${locale}${page.url}`}
                  color="#1D1D1B"
                />
              )
            })}
          </ResultGroup>
        )}

        {/* Dynamic results grouped by type */}
        {!loading && Object.entries(grouped).map(([type, items]) => {
          const cfg = typeConfig[type as keyof typeof typeConfig]
          if (!cfg) return null
          const label = locale === "en" ? cfg.label.en : cfg.label.fr
          return (
            <ResultGroup key={type} label={label} icon={cfg.icon} color={cfg.color}>
              {items.map((item) => (
                <ResultItem
                  key={`${item.type}-${item.id}`}
                  title={item.title}
                  excerpt={item.excerpt}
                  href={item.url}
                  color={cfg.color}
                  badge={item.badge}
                  meta={item.department}
                />
              ))}
            </ResultGroup>
          )
        })}
      </div>
    </main>
  )
}

function ResultGroup({
  label,
  icon: Icon,
  color,
  children,
}: {
  label: string
  icon: React.ElementType
  color: string
  children: React.ReactNode
}) {
  return (
    <div className="mb-10">
      <div className="flex items-center gap-2 mb-4">
        <Icon className="w-4 h-4" style={{ color }} />
        <h2 className="text-xs font-semibold uppercase tracking-widest" style={{ color }}>
          {label}
        </h2>
      </div>
      <div className="divide-y divide-gray-100 border-t border-gray-100">
        {children}
      </div>
    </div>
  )
}

function ResultItem({
  title,
  excerpt,
  href,
  color,
  badge,
  meta,
}: {
  title: string
  excerpt: string
  href: string
  color: string
  badge?: string
  meta?: string
}) {
  return (
    <Link
      href={href}
      className="group flex items-start justify-between gap-4 py-4 hover:bg-gray-50 px-2 -mx-2 transition-colors"
    >
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1 flex-wrap">
          <h3 className="text-sm font-semibold text-gray-900 group-hover:underline">
            {title}
          </h3>
          {badge && (
            <span
              className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
              style={{ backgroundColor: `${color}15`, color }}
            >
              {badge}
            </span>
          )}
          {meta && (
            <span className="text-[10px] text-gray-400 font-medium">{meta}</span>
          )}
        </div>
        <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">{excerpt}</p>
      </div>
      <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-gray-500 flex-shrink-0 mt-0.5 transition-colors" />
    </Link>
  )
}
