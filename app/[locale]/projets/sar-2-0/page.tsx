"use client"

import StrategicProjects from "@/components/strategic-projects"
import EnjeuxSection from "@/components/projets/sar-2-0/EnjeuxSection"
import ComposantesSection from "@/components/projets/sar-2-0/ComposantesSection"

export default function ProjetSAR20Page() {
  return (
    <main className="min-h-screen bg-white pt-16 sm:pt-20 overflow-x-hidden">
      <StrategicProjects hideReadMore />
      <EnjeuxSection />
      <ComposantesSection />
    </main>
  )
}
