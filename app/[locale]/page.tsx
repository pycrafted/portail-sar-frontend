"use client"

import { useState, useEffect } from "react"
import { useTranslations, useLocale } from 'next-intl'
import { Newspaper } from "lucide-react"
import Hero from "@/components/hero"
import CeoMessage from "@/components/ceo-message"
import Timeline from "@/components/timeline"
import StrategicProjects from "@/components/strategic-projects"
import VisiteGuideeBlock from "@/components/visite-guidee-block"
import LocationsSection from "@/components/locations-section"
import ActivitiesGrid from "@/components/activities-grid"
import KeyFiguresSection from "@/components/key-figures-section"
import RSEFeaturedCards from "@/components/rse-featured-cards"
import PartnersCarousel from "@/components/partners-carousel"
import SectionLabel from "@/components/section-label"
import InstitutionalVideo from "@/components/institutional-video"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"

interface Actualite {
  id: number
  title: string
  date: string
  image?: string | null
}

export default function Home() {
  const t = useTranslations()
  const tNavbar = useTranslations('navbar')
  const locale = useLocale()
  const [ref3, inView3] = useInView({ triggerOnce: true, threshold: 0.3 })
  const [refVisite, inViewVisite] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [latestNews, setLatestNews] = useState<{ title: string }[]>([])
  const [loadingNews, setLoadingNews] = useState(true)

  useEffect(() => {
    console.log('========================================');
    console.log('[Home] ===== HOME COMPONENT MOUNTED =====');
    console.log('[Home] Timestamp:', new Date().toISOString());
    console.log('[Home] Current locale:', locale);
    console.log('[Home] Window location:', typeof window !== 'undefined' ? window.location.href : 'SSR');
    console.log('[Home] ========================================');
  }, [locale])

  useEffect(() => {
    console.log('[Home] Latest news state changed:', {
      count: latestNews.length,
      loading: loadingNews,
      news: latestNews.slice(0, 2).map(n => n.title)
    });
  }, [latestNews, loadingNews])

  // Récupérer les 5 dernières actualités depuis l'API Laravel (base de données)
  useEffect(() => {
    const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://10.113.245.36:8000'
    
    console.log('[Home] ===== FETCHING LATEST NEWS =====');
    console.log('[Home] Full endpoint:', `${API_URL}/api/actualites/?locale=${locale}`);
    
    const fetchLatestNews = async () => {
      const startTime = Date.now();
      try {
        console.log('[Home] Setting loading state to true...');
        setLoadingNews(true)
        
        console.log('[Home] Making fetch request...');
        const response = await fetch(`${API_URL}/api/actualites/?locale=${locale}`, {
          signal: AbortSignal.timeout(5000), // Timeout de 5 secondes
        })
        
        const fetchTime = Date.now() - startTime;
        console.log('[Home] Fetch completed in', fetchTime, 'ms');
        console.log('[Home] Response status:', response.status);
        console.log('[Home] Response statusText:', response.statusText);
        console.log('[Home] Response ok?', response.ok);
        console.log('[Home] Response headers:', Object.fromEntries(response.headers.entries()));
        
        if (!response.ok) {
          throw new Error(`Erreur HTTP: ${response.status}`)
        }
        
        console.log('[Home] Parsing JSON response...');
        const data = await response.json()
        console.log('[Home] Response data type:', Array.isArray(data) ? 'Array' : typeof data);
        console.log('[Home] Response data keys:', Array.isArray(data) ? `Array[${data.length}]` : Object.keys(data));
        
        // Gérer différents formats de réponse
        let actualites: Actualite[] = []
        if (Array.isArray(data)) {
          console.log('[Home] Data is array, length:', data.length);
          actualites = data
        } else if (data.results && Array.isArray(data.results)) {
          console.log('[Home] Data has results array, length:', data.results.length);
          actualites = data.results
        } else if (data.data && Array.isArray(data.data)) {
          console.log('[Home] Data has data array, length:', data.data.length);
          actualites = data.data
        } else {
          console.warn('[Home] Unknown data format:', Object.keys(data));
        }
        
        console.log('[Home] Total actualites found:', actualites.length);
        
        // Prendre les 5 dernières actualités et extraire uniquement les titres
        const latest = actualites
          .slice(0, 5)
          .filter((actualite: Actualite) => actualite && actualite.title)
          .map((actualite: Actualite) => ({ title: actualite.title }))
        
        console.log('[Home] Filtered latest news count:', latest.length);
        console.log('[Home] Latest news titles:', latest.map(n => n.title));
        console.log('[Home] Setting latest news state...');
        setLatestNews(latest)
        console.log('[Home] ✓ News loaded successfully');
      } catch (err) {
        const errorTime = Date.now() - startTime;
        console.error('[Home] ✗✗✗ ERROR FETCHING NEWS ✗✗✗');
        console.error('[Home] Error after', errorTime, 'ms');
        console.error('[Home] Error type:', err instanceof Error ? err.constructor.name : typeof err);
        if (err instanceof Error) {
          console.error('[Home] Error message:', err.message);
          console.error('[Home] Error name:', err.name);
          if (err.cause) {
            console.error('[Home] Error cause:', err.cause);
          }
        }
        console.error('[Home] Setting empty news array...');
        // Erreur silencieuse - le backend n'est peut-être pas disponible
        // En cas d'erreur, on laisse un tableau vide (la bande ne s'affichera pas)
        setLatestNews([])
      } finally {
        console.log('[Home] Setting loading state to false...');
        setLoadingNews(false)
        console.log('[Home] ========================================');
      }
    }

    fetchLatestNews()
  }, [])

  return (
    <main className="overflow-x-hidden">
      <Hero latestNews={latestNews} loadingNews={loadingNews} />

      <CeoMessage />

      <ActivitiesGrid />

      <Timeline />

      <InstitutionalVideo />

      <section ref={ref3} className="pt-0 sm:pt-1 md:pt-2 pb-16 sm:pb-20 md:pb-24 px-3 sm:px-4 md:px-6 bg-white">
        <div className="max-w-full sm:max-w-[98%] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView3 ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Étiquette alternative pour \"Actualités\" calquée sur le design \"Médias / Vidéos\" */} 
          <div className="mb-6 sm:mb-8">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center shadow-sm">
                  <Newspaper className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div>
                  <p className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-primary/80 font-semibold">
                    Médias
                  </p>
                  <h2 className="text-base sm:text-xl md:text-2xl font-bold text-gray-900 leading-snug">
                    {t('news.title')}
                  </h2>
                </div>
              </div>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 mt-5 sm:mt-6 md:mt-8">
            <RSEFeaturedCards />
          </div>
        </motion.div>
        </div>
      </section>

      <KeyFiguresSection />

      <StrategicProjects />

      {/* Visite guidée */}
      <section id="visite-guidee" className="pt-6 sm:pt-10 md:pt-14 lg:pt-16 pb-12 sm:pb-16 md:pb-20 lg:pb-24 bg-white overflow-hidden scroll-mt-20 sm:scroll-mt-24" ref={refVisite}>
        <div className="max-w-full sm:max-w-[98%] mx-auto px-3 sm:px-4 md:px-6">
          <div className="max-w-full sm:max-w-[98%] mx-auto">
            <SectionLabel title={tNavbar('visiteGuidee')} size="small" />
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 mt-5 sm:mt-8 md:mt-10 lg:mt-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inViewVisite ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <VisiteGuideeBlock />
          </motion.div>
        </div>
      </section>

      <LocationsSection />

      <section className="py-5 sm:py-6 md:py-8 lg:py-12 bg-white overflow-hidden relative">
        {/* Image de fond */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/4.png')",
          }}
        />
        {/* Overlay rouge pour teinter l'image */}
        <div className="absolute inset-0 bg-red-500/40" />
        
        <div className="px-3 sm:px-4 md:px-6 relative z-10">
          <div className="max-w-full sm:max-w-[98%] mx-auto">
            <SectionLabel title={t('partners.title')} size="small" />
          </div>
        </div>
        <div className="relative z-10">
          <PartnersCarousel />
        </div>
      </section>
    </main>
  )
}

