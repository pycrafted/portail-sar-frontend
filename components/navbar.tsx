"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { useTranslations, useLocale } from 'next-intl'
import { usePathname, useRouter } from 'next/navigation'
import { Menu, X, ChevronDown, Phone, AlertCircle, Linkedin, Facebook, Youtube, MapPin, Mail, Globe } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { locales } from '@/i18n'
import { FrenchFlag, BritishFlag } from './flags'

export default function Navbar() {
  const t = useTranslations('navbar')
  const tLang = useTranslations('language')
  const locale = useLocale()
  const pathname = usePathname()
  const router = useRouter()
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const [showTopBar] = useState(true)
  const [langDropdownOpen, setLangDropdownOpen] = useState(false)
  const [isChangingLanguage, setIsChangingLanguage] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      setScrolled(currentScrollY > 20)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Fermer le menu mobile au passage en vue desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsOpen(false)
        setOpenDropdown(null)
      }
    }
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  // Désactiver le loader quand la locale change (page chargée)
  useEffect(() => {
    setIsChangingLanguage(false)
  }, [locale])

  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  const menuItems = [
    { name: t('home'), href: `/${locale}` },
    { name: t('company'), href: `/${locale}/entreprise#mot-du-directeur` },
    { name: t('activities'), href: `/${locale}/activites` },
    { name: t('news'), href: `/${locale}/actualite` },
    {
      name: t('opportunities'),
      href: `/${locale}/avis-appel-offres`,
      dropdown: [
        { name: t('tenders'), href: `/${locale}/avis-appel-offres` },
        { name: t('recruitment'), href: `/${locale}/recrutement` },
        { name: t('partnership'), href: `/${locale}/demande-agrement` },
      ],
    },
    { name: t('contact'), href: `/${locale}/contact` },
  ]

  const changeLanguage = (newLocale: string) => {
    // Activer le loader immédiatement
    setIsChangingLanguage(true)
    setLangDropdownOpen(false)
    
    // Changer la langue
    const newPathname = pathname.replace(`/${locale}`, `/${newLocale}`)
    router.push(newPathname)
  }

  return (
    <>
      {/* Loader plein écran lors du changement de langue */}
      <AnimatePresence>
        {isChangingLanguage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-white/95 backdrop-blur-sm z-[9999] flex items-center justify-center"
          >
            <div className="text-center">
              <div className="relative mb-6">
                <div className="w-20 h-20 border-4 border-primary/20 border-t-primary rounded-full animate-spin mx-auto"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  {locale === 'fr' ? <BritishFlag className="w-8 h-6" /> : <FrenchFlag className="w-8 h-6" />}
                </div>
              </div>
              <p className="text-gray-900 font-semibold text-lg mb-2">Changement de langue...</p>
              <p className="text-sm text-gray-600">
                {locale === 'fr' ? 'Switching to English...' : 'Passage au français...'}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Barre d'information importante */}
      <motion.div
        className="fixed top-0 w-full z-[60] bg-primary text-white shadow-sm overflow-hidden h-[36px] md:h-[52px] lg:h-[36px]"
        initial={{ y: 0 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        <div className="max-w-[98%] mx-auto px-3 sm:px-4 lg:px-6 h-full flex items-center">

          {/* ── xs/mobile < 640px : numéros uniquement, centrés ── */}
          <div className="sm:hidden flex items-center justify-center gap-4 w-full text-[11px] min-[400px]:text-xs">
            <motion.a href="tel:800003434"
              className="flex items-center gap-1.5 hover:text-white/80 transition-colors touch-manipulation"
              whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <AlertCircle size={12} className="flex-shrink-0" />
              <span className="font-bold whitespace-nowrap">800 00 34 34</span>
            </motion.a>
            <div className="w-px h-3.5 bg-white/40 flex-shrink-0" />
            <motion.a href="tel:+221338398439"
              className="flex items-center gap-1.5 hover:text-white/80 transition-colors touch-manipulation"
              whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Phone size={12} className="flex-shrink-0" />
              <span className="font-bold whitespace-nowrap">33 839 84 39</span>
            </motion.a>
          </div>

          {/* ── sm 640–767px : icônes | numéros avec labels | email ── */}
          <div className="hidden sm:flex md:hidden items-center justify-between w-full text-xs">
            <div className="flex items-center gap-3 flex-shrink-0">
              <motion.a href="https://www.linkedin.com/company/sar-senegal" target="_blank" rel="noopener noreferrer"
                className="hover:text-white/80 transition-colors touch-manipulation"
                whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }} aria-label="LinkedIn">
                <Linkedin size={14} />
              </motion.a>
              <motion.a href="https://www.facebook.com/sar.senegal" target="_blank" rel="noopener noreferrer"
                className="hover:text-white/80 transition-colors touch-manipulation"
                whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }} aria-label="Facebook">
                <Facebook size={14} />
              </motion.a>
              <motion.a href="https://www.youtube.com/@sar-senegal" target="_blank" rel="noopener noreferrer"
                className="hover:text-white/80 transition-colors touch-manipulation"
                whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }} aria-label="YouTube">
                <Youtube size={14} />
              </motion.a>
            </div>
            <div className="flex items-center gap-3">
              <motion.a href="tel:800003434"
                className="flex items-center gap-1.5 hover:text-white/80 transition-colors touch-manipulation"
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <AlertCircle size={13} className="flex-shrink-0" />
                <span className="font-semibold">{t('greenNumber')}</span>
                <span className="font-bold whitespace-nowrap">800 00 34 34</span>
              </motion.a>
              <div className="w-px h-3 bg-white/40 flex-shrink-0" />
              <motion.a href="tel:+221338398439"
                className="flex items-center gap-1.5 hover:text-white/80 transition-colors touch-manipulation"
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Phone size={13} className="flex-shrink-0" />
                <span className="font-semibold">{t('contactUs')}</span>
                <span className="font-bold whitespace-nowrap">33 839 84 39</span>
              </motion.a>
            </div>
            <motion.a href="mailto:sar@sar.sn"
              className="flex items-center gap-1.5 hover:text-white/80 transition-colors touch-manipulation flex-shrink-0"
              whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Mail size={13} className="flex-shrink-0" />
              <span className="font-semibold">sar@sar.sn</span>
            </motion.a>
          </div>

          {/* ── md 768–1023px : 2 rangées ── */}
          <div className="hidden md:flex lg:hidden flex-col gap-y-1 w-full text-xs">
            <div className="flex items-center justify-center gap-5">
              <motion.a href="tel:800003434"
                className="flex items-center gap-1.5 hover:text-white/80 transition-colors touch-manipulation"
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <AlertCircle size={13} className="flex-shrink-0" />
                <span className="font-semibold">{t('greenNumber')}</span>
                <span className="font-bold">800 00 34 34</span>
              </motion.a>
              <div className="w-px h-3.5 bg-white/40 flex-shrink-0" />
              <motion.a href="tel:+221338398439"
                className="flex items-center gap-1.5 hover:text-white/80 transition-colors touch-manipulation"
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Phone size={13} className="flex-shrink-0" />
                <span className="font-semibold">{t('contactUs')}</span>
                <span className="font-bold">33 839 84 39</span>
              </motion.a>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <motion.a href="https://www.linkedin.com/company/sar-senegal" target="_blank" rel="noopener noreferrer"
                  className="hover:text-white/80 transition-colors touch-manipulation"
                  whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }} aria-label="LinkedIn">
                  <Linkedin size={14} />
                </motion.a>
                <motion.a href="https://www.facebook.com/sar.senegal" target="_blank" rel="noopener noreferrer"
                  className="hover:text-white/80 transition-colors touch-manipulation"
                  whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }} aria-label="Facebook">
                  <Facebook size={14} />
                </motion.a>
                <motion.a href="https://www.youtube.com/@sar-senegal" target="_blank" rel="noopener noreferrer"
                  className="hover:text-white/80 transition-colors touch-manipulation"
                  whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }} aria-label="YouTube">
                  <Youtube size={14} />
                </motion.a>
              </div>
              <div className="flex items-center gap-4">
                <motion.div className="flex items-center gap-1.5" whileHover={{ scale: 1.05 }}>
                  <MapPin size={13} className="flex-shrink-0" />
                  <span>{t('addressShort')}</span>
                </motion.div>
                <motion.a href="mailto:sar@sar.sn"
                  className="flex items-center gap-1.5 hover:text-white/80 transition-colors touch-manipulation"
                  whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Mail size={13} className="flex-shrink-0" />
                  <span className="font-semibold">sar@sar.sn</span>
                </motion.a>
              </div>
            </div>
          </div>

          {/* ── lg+ 1024px : ligne complète ── */}
          <div className="hidden lg:flex items-center justify-between gap-x-6 w-full text-sm">
            <div className="flex items-center gap-4 flex-shrink-0">
              <motion.a href="https://www.linkedin.com/company/sar-senegal" target="_blank" rel="noopener noreferrer"
                className="p-1 hover:text-white/80 transition-colors touch-manipulation"
                whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }} aria-label="LinkedIn">
                <Linkedin size={16} />
              </motion.a>
              <motion.a href="https://www.facebook.com/sar.senegal" target="_blank" rel="noopener noreferrer"
                className="p-1 hover:text-white/80 transition-colors touch-manipulation"
                whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }} aria-label="Facebook">
                <Facebook size={16} />
              </motion.a>
              <motion.a href="https://www.youtube.com/@sar-senegal" target="_blank" rel="noopener noreferrer"
                className="p-1 hover:text-white/80 transition-colors touch-manipulation"
                whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }} aria-label="YouTube">
                <Youtube size={16} />
              </motion.a>
            </div>
            <div className="flex items-center gap-6">
              <motion.a href="tel:800003434"
                className="flex items-center gap-2 hover:text-white/80 transition-colors flex-shrink-0 touch-manipulation"
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <AlertCircle size={16} className="flex-shrink-0" />
                <span className="font-semibold">{t('greenNumber')}</span>
                <span className="font-bold whitespace-nowrap">800 00 34 34</span>
                <span className="text-white/90">{t('greenNumberDesc')}</span>
              </motion.a>
              <div className="w-px h-4 bg-white/40 flex-shrink-0" />
              <motion.a href="tel:+221338398439"
                className="flex items-center gap-2 hover:text-white/80 transition-colors flex-shrink-0 touch-manipulation"
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Phone size={16} className="flex-shrink-0" />
                <span className="font-semibold">{t('contactUs')}</span>
                <span className="font-bold whitespace-nowrap">33 839 84 39</span>
              </motion.a>
            </div>
            <div className="flex items-center gap-4 flex-shrink-0">
              <motion.div className="flex items-center gap-2" whileHover={{ scale: 1.05 }}>
                <MapPin size={16} className="flex-shrink-0" />
                <span>{t('address')}</span>
              </motion.div>
              <motion.a href="mailto:sar@sar.sn"
                className="flex items-center gap-2 hover:text-white/80 transition-colors touch-manipulation"
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Mail size={16} className="flex-shrink-0" />
                <span className="font-semibold">sar@sar.sn</span>
              </motion.a>
            </div>
          </div>

        </div>
      </motion.div>

      {/* Navbar principale */}
      <motion.nav
        className={`fixed w-full z-50 bg-white shadow-md ${showTopBar ? 'top-[36px] md:top-[52px] lg:top-[36px]' : 'top-0'}`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        <div className="max-w-[98%] mx-auto px-2 sm:px-4 lg:px-6">
          <div className="flex items-center justify-between h-14 sm:h-16 min-h-[44px]">
          <Link href={`/${locale}`} className="flex items-center space-x-2 sm:space-x-3 min-h-[44px] items-center">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex-shrink-0">
              <Image
                src="/logosar.png"
                alt="SAR Logo"
                width={200}
                height={70}
                className="h-9 w-auto object-contain sm:h-12"
                priority
              />
            </motion.div>
            <span className="text-black text-sm sm:text-base font-semibold tracking-wide hidden lg:block">
              SOCIÉTÉ AFRICAINE DE RAFFINAGE
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-6 xl:space-x-8 mr-4 lg:mr-12 xl:mr-16">
            {menuItems.map((item, index) => (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative"
                onMouseEnter={() => item.dropdown && setOpenDropdown(item.name)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                {item.dropdown ? (
                  <div>
                    <button className="text-sm font-medium text-foreground/80 hover:text-accent transition-colors relative group flex items-center gap-1">
                      {item.name}
                      <ChevronDown
                        size={16}
                        className={`transition-transform ${openDropdown === item.name ? "rotate-180" : ""}`}
                      />
                      <motion.span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300" />
                    </button>

                    <AnimatePresence>
                      {openDropdown === item.name && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.2 }}
                          className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-border overflow-hidden"
                        >
                          {item.dropdown.map((subItem) => (
                            <Link
                              key={subItem.href}
                              href={subItem.href}
                              onClick={scrollToTop}
                              className="block px-4 py-3 text-sm text-foreground/80 hover:bg-primary/10 hover:text-primary transition-colors"
                            >
                              {subItem.name}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    href={item.href}
                      onClick={scrollToTop}
                    className="text-sm font-medium text-foreground/80 hover:text-accent transition-colors relative group"
                  >
                    {item.name}
                    <motion.span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300" />
                  </Link>
                )}
              </motion.div>
            ))}
            
            {/* Language Selector */}
            <div className="relative">
              <motion.button
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className="flex items-center gap-2 text-sm font-medium text-foreground/80 hover:text-accent transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {locale === 'fr' ? <FrenchFlag className="w-6 h-4" /> : <BritishFlag className="w-6 h-4" />}
                <span className="uppercase">{locale}</span>
                <ChevronDown
                  size={14}
                  className={`transition-transform ${langDropdownOpen ? "rotate-180" : ""}`}
                />
              </motion.button>
              
              <AnimatePresence>
                {langDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full right-0 mt-2 w-32 bg-white rounded-lg shadow-xl border border-border overflow-hidden z-50"
                    onMouseLeave={() => setLangDropdownOpen(false)}
                  >
                    {locales.map((loc) => (
                      <button
                        key={loc}
                        onClick={() => changeLanguage(loc)}
                        className={`flex items-center gap-3 w-full px-4 py-2.5 text-sm text-left hover:bg-primary/10 hover:text-primary transition-colors ${
                          locale === loc ? 'bg-primary/5 text-primary font-semibold' : 'text-foreground/80'
                        }`}
                      >
                        {loc === 'fr' ? <FrenchFlag className="w-6 h-4" /> : <BritishFlag className="w-6 h-4" />}
                        <span>{loc === 'fr' ? 'Français' : 'English'}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <motion.button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-3 -m-2 rounded-lg hover:bg-secondary touch-manipulation min-h-[44px] min-w-[44px] flex items-center justify-center"
            whileTap={{ scale: 0.9 }}
            aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={isOpen}
          >
            <AnimatePresence mode="wait">
              {isOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X size={24} />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu size={24} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="lg:hidden bg-white border-t border-border max-h-[calc(100vh-8rem)] overflow-y-auto overscroll-contain"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-4 py-4 pb-6 space-y-1">
              {menuItems.map((item, index) => (
                <motion.div
                  key={item.href}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.05 }}
                >
                  {item.dropdown ? (
                    <div>
                      <button
                        onClick={() => setOpenDropdown(openDropdown === item.name ? null : item.name)}
                        className="flex items-center justify-between w-full text-base font-medium text-foreground/80 hover:text-accent transition-colors py-3 min-h-[48px] touch-manipulation"
                      >
                        {item.name}
                        <ChevronDown
                          size={16}
                          className={`transition-transform flex-shrink-0 ${openDropdown === item.name ? "rotate-180" : ""}`}
                        />
                      </button>
                      <AnimatePresence>
                        {openDropdown === item.name && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="pl-4 mt-1 space-y-0"
                          >
                            {item.dropdown.map((subItem) => (
                              <Link
                                key={subItem.href}
                                href={subItem.href}
                              onClick={() => {
                                scrollToTop()
                                setIsOpen(false)
                              }}
                                className="block text-sm text-foreground/70 hover:text-accent transition-colors py-3 min-h-[44px] flex items-center touch-manipulation"
                              >
                                {subItem.name}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={() => {
                        scrollToTop()
                        setIsOpen(false)
                      }}
                      className="block text-base font-medium text-foreground/80 hover:text-accent transition-colors py-3 min-h-[48px] flex items-center touch-manipulation"
                    >
                      {item.name}
                    </Link>
                  )}
                </motion.div>
              ))}
              
              {/* Language Selector Mobile */}
              <div className="pt-4 border-t border-border mt-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-base font-medium text-foreground/80">{tLang('select')}</span>
                  <div className="flex gap-2">
                    {locales.map((loc) => (
                      <button
                        key={loc}
                        onClick={() => changeLanguage(loc)}
                        className={`flex items-center gap-2 px-4 py-3 min-h-[44px] text-sm rounded-md transition-colors touch-manipulation ${
                          locale === loc 
                            ? 'bg-primary text-white font-semibold' 
                            : 'bg-secondary text-foreground/80 hover:bg-secondary/80'
                        }`}
                      >
                        {loc === 'fr' ? <FrenchFlag className="w-5 h-3.5 flex-shrink-0" /> : <BritishFlag className="w-5 h-3.5 flex-shrink-0" />}
                        <span>{loc === 'fr' ? 'FR' : 'EN'}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      </motion.nav>
    </>
  )
}
