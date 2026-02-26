const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://10.113.245.164:8000"

export interface AppelOffreDoc {
  name: string
  size: string
  path: string
}

export interface AppelOffre {
  id: number
  reference: string
  title: string
  description: string
  category: "equipment" | "services" | "supplies" | "works"
  deadline: string
  publish_date: string
  status: "active" | "closed"
  documents: AppelOffreDoc[]
  pdf_url: string | null
  days_until_deadline: number
  is_urgent: boolean
}

export async function fetchAppelOffres(locale = "fr"): Promise<AppelOffre[]> {
  try {
    const res = await fetch(`${API_URL}/api/appel-offres?locale=${locale}`, {
      next: { revalidate: 60 },
    })
    if (!res.ok) return []
    return res.json()
  } catch {
    return []
  }
}

export async function fetchAppelOffre(
  id: string,
  locale = "fr"
): Promise<AppelOffre | null> {
  try {
    const res = await fetch(`${API_URL}/api/appel-offres/${id}?locale=${locale}`, {
      next: { revalidate: 60 },
    })
    if (!res.ok) return null
    return res.json()
  } catch {
    return null
  }
}
