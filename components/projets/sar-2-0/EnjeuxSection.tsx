"use client"

import { motion } from "framer-motion"
import { useTranslations } from "next-intl"
import { useInView } from "react-intersection-observer"
import SectionLabel from "@/components/section-label"
import EnjeuxCard from "./EnjeuxCard"
import { Shield, Award, Layers, Zap } from "lucide-react"

export default function EnjeuxSection() {
  const t = useTranslations("sar20")
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const enjeux = [
    { key: "autosuffisance" as const, icon: <Shield className="w-8 h-8 sm:w-10 sm:h-10" /> },
    { key: "normes" as const, icon: <Award className="w-8 h-8 sm:w-10 sm:h-10" /> },
    { key: "diversification" as const, icon: <Layers className="w-8 h-8 sm:w-10 sm:h-10" /> },
    { key: "transition" as const, icon: <Zap className="w-8 h-8 sm:w-10 sm:h-10" /> },
  ]

  return (
    <section className="pt-6 sm:pt-10 md:pt-14 lg:pt-16 pb-10 sm:pb-16 md:pb-20 lg:pb-24 bg-white overflow-hidden" ref={ref}>
      <div className="px-3 sm:px-4 md:px-6">
        <div className="max-w-full sm:max-w-[98%] mx-auto">
          <SectionLabel title={t("enjeuxTitle")} size="small" />
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 mt-5 sm:mt-8 md:mt-10 lg:mt-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
          {enjeux.map((item, index) => (
            <EnjeuxCard
              key={item.key}
              icon={item.icon}
              title={t(`enjeux.${item.key}.title`)}
              description={t(`enjeux.${item.key}.text`)}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
