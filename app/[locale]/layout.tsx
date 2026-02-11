import type React from "react"
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { locales } from '@/i18n';
import { Playfair_Display } from 'next/font/google';
import { GeistSans } from 'geist/font/sans';
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import Loader from "@/components/loader"
import ScrollProgress from "@/components/scroll-progress"
import AnimatedBackground from "@/components/animated-background"
import CustomCursor from "@/components/custom-cursor"
import HtmlLangUpdater from "@/components/html-lang-updater"
import UpcomingEventCard from "@/components/upcoming-event-card"
import { LoadingProvider } from "@/components/loading-context"
import { Toaster } from "@/components/ui/toaster"
import "../globals.css"

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-playfair',
  display: 'swap',
});


export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  console.log('========================================');
  console.log('[LocaleLayout] ===== LAYOUT RENDERED =====');
  console.log('[LocaleLayout] Timestamp:', new Date().toISOString());
  console.log('[LocaleLayout] Params type:', typeof params);
  console.log('[LocaleLayout] Params is Promise:', params instanceof Promise);
  
  // Unwrap params (Next.js 16+)
  console.log('[LocaleLayout] Unwrapping params...');
  const { locale } = await params;
  
  console.log('[LocaleLayout] ✓ Params unwrapped');
  console.log('[LocaleLayout] Received locale:', locale);
  console.log('[LocaleLayout] Locale type:', typeof locale);
  console.log('[LocaleLayout] Supported locales:', locales);
  console.log('[LocaleLayout] Locales type:', typeof locales);
  console.log('[LocaleLayout] Is locale in supported list?', locales.includes(locale as any));
  
  // Valider que la locale est supportée
  if (!locales.includes(locale as any)) {
    console.error('========================================');
    console.error('[LocaleLayout] ✗✗✗ INVALID LOCALE ✗✗✗');
    console.error('[LocaleLayout] Invalid locale:', locale);
    console.error('[LocaleLayout] Supported locales:', locales);
    console.error('[LocaleLayout] Calling notFound()...');
    console.error('========================================');
    notFound();
  }

  console.log('[LocaleLayout] ✓ Locale validated');
  console.log('[LocaleLayout] Loading messages for locale:', locale);
  console.log('[LocaleLayout] Calling getMessages() with locale:', locale);
  
  // Charger les messages pour la locale - passer la locale explicitement
  const messages = await getMessages({ locale });
  
  const messageKeys = Object.keys(messages);
  const messageCount = messageKeys.length;
  const topLevelKeys = messageKeys.slice(0, 10);
  
  console.log('[LocaleLayout] ✓ Messages loaded');
  console.log('[LocaleLayout] Total message keys:', messageCount);
  console.log('[LocaleLayout] Top-level keys:', topLevelKeys);
  console.log('[LocaleLayout] Has "common" key?', 'common' in messages);
  console.log('[LocaleLayout] Has "navbar" key?', 'navbar' in messages);
  console.log('[LocaleLayout] ========================================');

  return (
    <NextIntlClientProvider messages={messages} locale={locale}>
      <HtmlLangUpdater />
      <LoadingProvider>
        <div className={`${GeistSans.variable} ${playfair.variable} flex flex-col min-h-screen`}>
          <Loader />
          <ScrollProgress />
          <AnimatedBackground />
          <CustomCursor />
          <Navbar />
          <UpcomingEventCard />
          <div className="flex-1 flex flex-col">
            {children}
          </div>
          <Footer />
          <Toaster />
        </div>
      </LoadingProvider>
    </NextIntlClientProvider>
  );
}

