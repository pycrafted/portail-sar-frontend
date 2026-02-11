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
    { key: "autosuffisance" as const, icon: <Shield className="w-10 h-10" /> },
    { key: "normes" as const, icon: <Award className="w-10 h-10" /> },
    { key: "diversification" as const, icon: <Layers className="w-10 h-10" /> },
    { key: "transition" as const, icon: <Zap className="w-10 h-10" /> },
  ]

  return (
    <section className="pt-8 sm:pt-12 md:pt-16 pb-16 md:pb-24 bg-white overflow-hidden" ref={ref}>
      <div className="px-2 sm:px-4 lg:px-6">
        <div className="max-w-[98%] mx-auto">
          <SectionLabel title={t("enjeuxTitle")} />
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8 mt-8 sm:mt-12">
        <div className="grid sm:grid-cols-2 gap-6 md:gap-8">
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
