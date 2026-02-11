"use client"

import Image from "next/image"

export default function HeroSection() {
  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
      {/* Image de fond raffinerie */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/oil-refinery-production-facility-at-sunset.jpg"
          alt="Raffinerie SAR - Projet SAR 2.0"
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
        <div
          className="absolute inset-0 bg-[#003366] opacity-65"
          aria-hidden
        />
      </div>
    </section>
  )
}
