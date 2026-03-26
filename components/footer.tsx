"use client"

import { useTranslations } from "next-intl"

export default function Footer() {
  const t = useTranslations("footer")

  return (
    <footer className="mt-auto border-t border-gray-200" style={{ backgroundColor: "#f5f5f5" }}>
      <div className="max-w-7xl mx-auto px-4 py-2">
        <p className="text-center text-xs text-gray-400 break-words">
          © {new Date().getFullYear()} {t("copyright")}
        </p>
      </div>
    </footer>
  )
}
