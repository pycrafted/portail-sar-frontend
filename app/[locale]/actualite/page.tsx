"use client"

import { useTranslations } from "next-intl"
import SocialActionsPage from "@/components/social-actions-page"

export default function ActualitePage() {
  const t = useTranslations("actualite")
  return <SocialActionsPage sectionLabel={t("sectionLabel")} hideCategoryTags />
}
