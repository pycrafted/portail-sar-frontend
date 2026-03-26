export interface StaticPage {
  titleFr: string
  titleEn: string
  descriptionFr: string
  descriptionEn: string
  url: string        // path sans locale, ex: "/activites"
  category: string   // "page"
  keywordsFr: string[]
  keywordsEn: string[]
}

export const staticPages: StaticPage[] = [
  {
    titleFr: "Accueil",
    titleEn: "Home",
    descriptionFr: "Page d'accueil de la Société Africaine de Raffinage.",
    descriptionEn: "Home page of the Société Africaine de Raffinage.",
    url: "",
    category: "page",
    keywordsFr: ["accueil", "sar", "raffinerie", "société africaine"],
    keywordsEn: ["home", "sar", "refinery", "african society"],
  },
  {
    titleFr: "Mot du Directeur Général",
    titleEn: "CEO Message",
    descriptionFr: "Message du Directeur Général de la SAR.",
    descriptionEn: "Message from the CEO of SAR.",
    url: "/entreprise#mot-du-directeur",
    category: "page",
    keywordsFr: ["directeur", "général", "message", "dg", "entreprise"],
    keywordsEn: ["ceo", "director", "message", "company"],
  },
  {
    titleFr: "Mission & Vision",
    titleEn: "Mission & Vision",
    descriptionFr: "La mission et la vision de la Société Africaine de Raffinage.",
    descriptionEn: "The mission and vision of the Société Africaine de Raffinage.",
    url: "/entreprise#mission",
    category: "page",
    keywordsFr: ["mission", "vision", "valeurs", "entreprise", "objectifs"],
    keywordsEn: ["mission", "vision", "values", "company", "goals"],
  },
  {
    titleFr: "Gouvernance",
    titleEn: "Governance",
    descriptionFr: "Structure de gouvernance et conseil d'administration de la SAR.",
    descriptionEn: "Governance structure and board of directors of SAR.",
    url: "/entreprise#gouvernance",
    category: "page",
    keywordsFr: ["gouvernance", "conseil", "administration", "actionnaires"],
    keywordsEn: ["governance", "board", "directors", "shareholders"],
  },
  {
    titleFr: "Organigramme",
    titleEn: "Org Chart",
    descriptionFr: "Organigramme et structure organisationnelle de la SAR.",
    descriptionEn: "Organizational chart and structure of SAR.",
    url: "/entreprise#organigramme",
    category: "page",
    keywordsFr: ["organigramme", "organisation", "structure", "direction"],
    keywordsEn: ["org chart", "organization", "structure", "management"],
  },
  {
    titleFr: "Activités — Raffinage",
    titleEn: "Activities — Refining",
    descriptionFr: "Activité de raffinage de pétrole brut de la SAR.",
    descriptionEn: "Crude oil refining activity of SAR.",
    url: "/activites#refining",
    category: "page",
    keywordsFr: ["raffinage", "pétrole", "brut", "carburant", "activités"],
    keywordsEn: ["refining", "oil", "crude", "fuel", "activities"],
  },
  {
    titleFr: "Activités — Sécurité",
    titleEn: "Activities — Safety",
    descriptionFr: "Sécurité industrielle et prévention des accidents à la SAR.",
    descriptionEn: "Industrial safety and accident prevention at SAR.",
    url: "/activites#safety",
    category: "page",
    keywordsFr: ["sécurité", "accidents", "prévention", "HSE", "industrielle"],
    keywordsEn: ["safety", "accidents", "prevention", "HSE", "industrial"],
  },
  {
    titleFr: "Activités — Laboratoire",
    titleEn: "Activities — Laboratory",
    descriptionFr: "Laboratoire d'analyses et de contrôle qualité de la SAR.",
    descriptionEn: "Analysis and quality control laboratory of SAR.",
    url: "/activites#laboratory",
    category: "page",
    keywordsFr: ["laboratoire", "analyses", "qualité", "contrôle", "ISO"],
    keywordsEn: ["laboratory", "analysis", "quality", "control", "ISO"],
  },
  {
    titleFr: "Activités — Produits",
    titleEn: "Activities — Products",
    descriptionFr: "Les produits pétroliers raffinés distribués par la SAR.",
    descriptionEn: "The refined petroleum products distributed by SAR.",
    url: "/activites#products",
    category: "page",
    keywordsFr: ["produits", "essence", "gasoil", "fuel", "bitume", "GPL"],
    keywordsEn: ["products", "gasoline", "diesel", "fuel", "bitumen", "LPG"],
  },
  {
    titleFr: "Contact",
    titleEn: "Contact",
    descriptionFr: "Contactez la Société Africaine de Raffinage. Téléphone, email, adresse.",
    descriptionEn: "Contact the Société Africaine de Raffinage. Phone, email, address.",
    url: "/contact",
    category: "page",
    keywordsFr: ["contact", "téléphone", "email", "adresse", "formulaire"],
    keywordsEn: ["contact", "phone", "email", "address", "form"],
  },
  {
    titleFr: "Avis d'Appel d'Offres",
    titleEn: "Call for Tenders",
    descriptionFr: "Avis d'appel d'offres et marchés publics de la SAR.",
    descriptionEn: "Call for tenders and public procurement of SAR.",
    url: "/avis-appel-offres",
    category: "page",
    keywordsFr: ["appel", "offres", "marché", "fournisseur", "soumission"],
    keywordsEn: ["tender", "bid", "market", "supplier", "submission"],
  },
  {
    titleFr: "Recrutement",
    titleEn: "Recruitment",
    descriptionFr: "Offres d'emploi et opportunités de carrière à la SAR.",
    descriptionEn: "Job offers and career opportunities at SAR.",
    url: "/recrutement",
    category: "page",
    keywordsFr: ["recrutement", "emploi", "carrière", "poste", "candidature"],
    keywordsEn: ["recruitment", "job", "career", "position", "application"],
  },
  {
    titleFr: "Demande d'Agrément Fournisseur",
    titleEn: "Supplier Accreditation",
    descriptionFr: "Formulaire de demande d'agrément pour devenir fournisseur de la SAR.",
    descriptionEn: "Accreditation request form to become a supplier of SAR.",
    url: "/demande-agrement",
    category: "page",
    keywordsFr: ["agrément", "fournisseur", "qualification", "partenaire"],
    keywordsEn: ["accreditation", "supplier", "qualification", "partner"],
  },
  {
    titleFr: "Actualités",
    titleEn: "News",
    descriptionFr: "Actualités, communiqués et actions sociales de la SAR.",
    descriptionEn: "News, press releases and social actions of SAR.",
    url: "/actualite",
    category: "page",
    keywordsFr: ["actualités", "news", "communiqué", "actions", "sociales"],
    keywordsEn: ["news", "press", "release", "social", "actions"],
  },
]

export function searchStaticPages(query: string, locale: string): StaticPage[] {
  const term = query.toLowerCase().trim()
  if (term.length < 2) return []

  return staticPages.filter((page) => {
    const title = locale === "en" ? page.titleEn : page.titleFr
    const desc  = locale === "en" ? page.descriptionEn : page.descriptionFr
    const keywords = locale === "en" ? page.keywordsEn : page.keywordsFr

    return (
      title.toLowerCase().includes(term) ||
      desc.toLowerCase().includes(term) ||
      keywords.some((k) => k.toLowerCase().includes(term))
    )
  })
}
