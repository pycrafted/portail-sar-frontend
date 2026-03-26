"use client"

import { useState, useRef } from "react"
import { motion } from "framer-motion"
import { Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import SectionLabel from "@/components/section-label"
import { useInView } from "react-intersection-observer"

// ─── Types ───────────────────────────────────────────────────────────────────
interface ContactRow { nom: string; prenom: string; telephone: string; email: string }
interface FournisseurRow { nom: string; pctN1: string; pctN2: string; pctN3: string }
interface ExperienceRow { societe: string; descriptif: string }
type YesNo = "oui" | "non" | ""
type YesNoNa = "oui" | "non" | "na" | ""

// ─── Constants ────────────────────────────────────────────────────────────────
const STEPS = [
  { key: "header",      label: "En-tête & Contacts"      },
  { key: "general",     label: "Informations Générales"  },
  { key: "economic",    label: "Activités & RH"          },
  { key: "maintenance", label: "Maintenance"             },
  { key: "quality",     label: "Qualité & Environnement" },
  { key: "documents",   label: "Pièces Jointes"          },
] as const

const DOMAINES = [
  "Produits chimiques / Procédé",
  "Informatique / Telecom",
  "Matériels / Équipements industriels",
  "Communication",
  "Prestations industrielles",
  "Moyens généraux",
  "Ingénierie",
  "Transport / Transit",
]

const CONTACT_ROLES = [
  "Directeur",
  "Resp. Commercial",
  "Resp. Technique",
  "Resp. Qualité / Sécurité",
]

interface UploadDoc {
  key: string
  label: string
  required: boolean
  conditional?: "certifie" | "nonCertifie" | "transit"
}

const UPLOAD_DOCS: UploadDoc[] = [
  { key: "quitus",            label: "Quitus fiscal",                                          required: true  },
  { key: "plaquette",         label: "Plaquette de présentation de l'Entreprise",              required: true  },
  { key: "organigramme",      label: "Organigramme de l'Entreprise et du Groupe",              required: true  },
  { key: "qualifications",    label: "Liste des qualifications et Habilitations",              required: true  },
  { key: "agences",           label: "Liste de vos agences",                                   required: false },
  { key: "assurance",         label: "Copie du Certificat d'assurance",                        required: true  },
  { key: "carnetAccident",    label: "Carnet d'accident",                                      required: false },
  { key: "rcNinea",           label: "Copie du Registre de Commerce et NINEA",                required: true  },
  { key: "cgaSignees",        label: "Conditions générales d'achat signées",                   required: false },
  { key: "attestationCss",    label: "Attestation CSS",                                        required: true  },
  { key: "attestationIpres",  label: "Attestation IPRES",                                      required: true  },
  { key: "attestationFisc",   label: "Attestation fiscale",                                    required: true  },
  { key: "attestationInsp",   label: "Attestation Inspection du travail",                      required: true  },
  // Conditionnels – certifié
  { key: "certQualite",       label: "Certificat Qualité (si certifié)",                       required: false, conditional: "certifie"    },
  { key: "certEnv",           label: "Certificat Environnement (si certifié)",                 required: false, conditional: "certifie"    },
  { key: "certSecu",          label: "Certificat Sécurité (si certifié)",                      required: false, conditional: "certifie"    },
  { key: "charteEnv",         label: "Charte Environnement (si certifié)",                     required: false, conditional: "certifie"    },
  // Conditionnels – non certifié
  { key: "charteQualite",     label: "Charte / Politique Qualité (si non certifié)",           required: false, conditional: "nonCertifie" },
  { key: "charteSecuNc",      label: "Charte / Politique Sécurité (si non certifié)",          required: false, conditional: "nonCertifie" },
  // Conditionnels – transit
  { key: "creditDouanes",     label: "Crédit Douanes (si société de Transit)",                 required: false, conditional: "transit"     },
  { key: "agrementDouanes",   label: "Agrément Douanes (si société de Transit)",               required: false, conditional: "transit"     },
]

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://10.113.245.36:8000'

// ─── Small reusable sub-components ───────────────────────────────────────────
function FieldLabel({ label, required }: { label: string; required?: boolean }) {
  return (
    <label className="block text-sm font-medium mb-1.5">
      {label}{required && <span className="text-red-500 ml-1">*</span>}
    </label>
  )
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-3">
      <h4 className="text-xs font-semibold uppercase tracking-widest text-gray-400">{children}</h4>
      <div className="h-0.5 w-10 bg-primary/70 mt-1" aria-hidden />
    </div>
  )
}

function YesNoRadio({ name, value, onChange }: { name: string; value: YesNo; onChange: (v: YesNo) => void }) {
  return (
    <div className="flex gap-4">
      {(["oui", "non"] as YesNo[]).map(opt => (
        <label key={opt} className="flex items-center gap-1.5 cursor-pointer select-none">
          <input
            type="radio"
            name={name}
            value={opt}
            checked={value === opt}
            onChange={() => onChange(opt)}
            className="accent-red-600"
          />
          <span className="text-sm">{opt === "oui" ? "Oui" : "Non"}</span>
        </label>
      ))}
    </div>
  )
}

function YesNoNaRadio({ name, value, onChange }: { name: string; value: YesNoNa; onChange: (v: YesNoNa) => void }) {
  return (
    <div className="flex gap-4">
      {(["oui", "non", "na"] as YesNoNa[]).map(opt => (
        <label key={opt} className="flex items-center gap-1.5 cursor-pointer select-none">
          <input
            type="radio"
            name={name}
            value={opt}
            checked={value === opt}
            onChange={() => onChange(opt)}
            className="accent-red-600"
          />
          <span className="text-sm">{opt === "oui" ? "Oui" : opt === "non" ? "Non" : "N/A"}</span>
        </label>
      ))}
    </div>
  )
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function DemandeAgrementPage() {
  const [ref] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [ref2, inView2] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [currentStep, setCurrentStep] = useState(0)
  const [errors, setErrors] = useState<string[]>([])
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})
  const errorsRef = useRef<HTMLDivElement>(null)

  // ── Section 1 ──────────────────────────────────────────────────────────────
  const [companyName,        setCompanyName]        = useState("")
  const [domaines,           setDomaines]           = useState<string[]>([])
  const [activitePrincipale, setActivitePrincipale] = useState("")
  const [activiteConcernee,  setActiviteConcernee]  = useState("")
  const [marquesRep,         setMarquesRep]         = useState("")
  const [contacts, setContacts] = useState<ContactRow[]>(
    CONTACT_ROLES.map(() => ({ nom: "", prenom: "", telephone: "", email: "" }))
  )
  const [sigNom,       setSigNom]       = useState("")
  const [sigPrenom,    setSigPrenom]    = useState("")
  const [sigFonction,  setSigFonction]  = useState("")
  const [sigTel,       setSigTel]       = useState("")
  const [sigFax,       setSigFax]       = useState("")
  const [sigEmail,     setSigEmail]     = useState("")
  const [sigDate,      setSigDate]      = useState("")
  const [sigSignature, setSigSignature] = useState("")

  // ── Section 2 ──────────────────────────────────────────────────────────────
  const [raisonSociale,    setRaisonSociale]    = useState("")
  const [adresse,          setAdresse]          = useState("")
  const [ville,            setVille]            = useState("")
  const [codePostal,       setCodePostal]       = useState("")
  const [pays,             setPays]             = useState("")
  const [telephone,        setTelephone]        = useState("")
  const [fax,              setFax]              = useState("")
  const [siteWeb,          setSiteWeb]          = useState("")
  const [statutJuridique,  setStatutJuridique]  = useState("")
  const [numRC,            setNumRC]            = useState("")
  const [ninea,            setNinea]            = useState("")
  const [capital,          setCapital]          = useState("")
  const [numCompte,        setNumCompte]        = useState("")
  const [refBancaires,     setRefBancaires]     = useState("")
  const [appartientGroupe, setAppartientGroupe] = useState<YesNo>("")
  const [nomGroupe,        setNomGroupe]        = useState("")
  const [cgaSans,          setCgaSans]          = useState<YesNo>("")
  const [cgaAvec,          setCgaAvec]          = useState<YesNo>("")

  // ── Section 3 ──────────────────────────────────────────────────────────────
  const [fournisseurs, setFournisseurs] = useState<FournisseurRow[]>([
    { nom: "", pctN1: "", pctN2: "", pctN3: "" },
  ])
  const [rh, setRh] = useState({
    salariesCadres: "", salariesAM: "", salariesOuvriers: "",
    interimCadres:  "", interimAM:  "", interimOuvriers:  "",
  })
  const [periodeExercice, setPeriodeExercice] = useState("")
  const [dateDebut,       setDateDebut]       = useState("")
  const [dateCloture,     setDateCloture]     = useState("")
  const [sysOs,      setSysOs]      = useState<YesNo>(""); const [sysOsFourn,  setSysOsFourn]  = useState("")
  const [sysLog,     setSysLog]     = useState<YesNo>(""); const [sysLogFourn, setSysLogFourn] = useState("")
  const [sysMail,    setSysMail]    = useState<YesNo>(""); const [sysMailFourn,setSysMailFourn]= useState("")
  const [sysNet,     setSysNet]     = useState<YesNo>(""); const [sysNetFourn, setSysNetFourn] = useState("")

  // ── Section 4 ──────────────────────────────────────────────────────────────
  const isIndustrial = domaines.includes("Prestations industrielles") ||
                       domaines.includes("Matériels / Équipements industriels")
  const [experiences,           setExperiences]           = useState<ExperienceRow[]>([{ societe: "", descriptif: "" }])
  const [supervisionOrg,        setSupervisionOrg]        = useState<YesNo>("")
  const [supervisionPresence,   setSupervisionPresence]   = useState<YesNo>("")
  const [accidentsRapports,     setAccidentsRapports]     = useState<YesNo>("")
  const [qualifPrevention,      setQualifPrevention]      = useState<YesNo>("")
  const [epiAdequats,           setEpiAdequats]           = useState<YesNo>("")

  // ── Section 5 ──────────────────────────────────────────────────────────────
  const [referentielReconnu,    setReferentielReconnu]    = useState<YesNo>("")
  const [referentielLequel,     setReferentielLequel]     = useState("")
  const [iso14001,              setIso14001]              = useState<YesNoNa>("")
  const [siesIsrs,              setSiesIsrs]              = useState<YesNo>("")
  const [mase,                  setMase]                  = useState<YesNo>("")
  const [autreSysteme,          setAutreSysteme]          = useState<YesNo>("")
  const [autreSystemePrec,      setAutreSystemePrec]      = useState("")
  const [politiqueSecu,         setPolitiqueSecu]         = useState<YesNoNa>("")
  const [personnelConsignes,    setPersonnelConsignes]    = useState<YesNoNa>("")
  const [carnetsAccidents,      setCarnetsAccidents]      = useState<YesNoNa>("")
  const [carnetsNumeros,        setCarnetsNumeros]        = useState("")

  // ── Section 6 ──────────────────────────────────────────────────────────────
  const [uploadedFiles, setUploadedFiles] = useState<Record<string, File | null>>({})
  const [submitting,    setSubmitting]    = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [submitError,   setSubmitError]   = useState("")
  const isCertified    = referentielReconnu === "oui"
  const isNotCertified = referentielReconnu === "non"
  const isTransit      = domaines.includes("Transport / Transit")

  // ── Helpers ────────────────────────────────────────────────────────────────
  const updateContact    = (i: number, f: keyof ContactRow,    v: string) => setContacts(p    => p.map((c, j) => j === i ? { ...c, [f]: v } : c))
  const addFournisseur   = () => setFournisseurs(p => [...p, { nom: "", pctN1: "", pctN2: "", pctN3: "" }])
  const removeFournisseur= (i: number) => setFournisseurs(p => p.filter((_, j) => j !== i))
  const updateFournisseur= (i: number, f: keyof FournisseurRow, v: string) => setFournisseurs(p => p.map((r, j) => j === i ? { ...r, [f]: v } : r))
  const addExperience    = () => setExperiences(p => [...p, { societe: "", descriptif: "" }])
  const removeExperience = (i: number) => setExperiences(p => p.filter((_, j) => j !== i))
  const updateExperience = (i: number, f: keyof ExperienceRow, v: string) => setExperiences(p => p.map((e, j) => j === i ? { ...e, [f]: v } : e))
  const handleFile       = (key: string, file: File | null) => setUploadedFiles(p => ({ ...p, [key]: file }))

  // ── Validation ─────────────────────────────────────────────────────────────
  const validateStep = (step: number): { messages: string[]; fields: Record<string, string> } => {
    const messages: string[] = []
    const fields: Record<string, string> = {}

    if (step === 0) {
      if (!companyName.trim()) {
        messages.push("Le nom de l'entreprise est obligatoire")
        fields.companyName = "Ce champ est obligatoire"
      }
      if (domaines.length === 0) {
        messages.push("Veuillez sélectionner au moins un domaine d'activité")
        fields.domaines = "Sélectionnez au moins un domaine"
      }
      if (!sigNom.trim()) {
        messages.push("Le nom du signataire est obligatoire")
        fields.sigNom = "Ce champ est obligatoire"
      }
      if (!sigEmail.trim()) {
        messages.push("L'e-mail du signataire est obligatoire")
        fields.sigEmail = "Ce champ est obligatoire"
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(sigEmail)) {
        messages.push("L'adresse e-mail du signataire n'est pas valide")
        fields.sigEmail = "Adresse e-mail invalide"
      }
    }

    if (step === 1) {
      if (!raisonSociale.trim()) {
        messages.push("La raison sociale est obligatoire")
        fields.raisonSociale = "Ce champ est obligatoire"
      }
      if (!adresse.trim()) {
        messages.push("L'adresse est obligatoire")
        fields.adresse = "Ce champ est obligatoire"
      }
      if (!telephone.trim()) {
        messages.push("Le numéro de téléphone est obligatoire")
        fields.telephone = "Ce champ est obligatoire"
      }
      if (!statutJuridique.trim()) {
        messages.push("Le statut juridique est obligatoire")
        fields.statutJuridique = "Ce champ est obligatoire"
      }
      if (appartientGroupe === "oui" && !nomGroupe.trim()) {
        messages.push("Le nom du groupe est obligatoire (vous avez indiqué appartenir à un groupe)")
        fields.nomGroupe = "Ce champ est obligatoire"
      }
    }

    if (step === 5) {
      // Vérifier les documents obligatoires (sans condition)
      const missingRequired = UPLOAD_DOCS
        .filter(d => d.required && !d.conditional && !uploadedFiles[d.key])
      if (missingRequired.length > 0) {
        messages.push(
          `Documents obligatoires manquants (${missingRequired.length}) : ${missingRequired.map(d => d.label).join(", ")}`
        )
        missingRequired.forEach(d => { fields[`file_${d.key}`] = "Document obligatoire" })
      }
    }

    return { messages, fields }
  }

  const totalSteps = isIndustrial ? STEPS.length : STEPS.length - 1

  const showErrors = (messages: string[], fields: Record<string, string>) => {
    setErrors(messages)
    setFieldErrors(fields)
    setTimeout(() => errorsRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }), 50)
  }

  const handleNext = () => {
    const { messages, fields } = validateStep(currentStep)
    if (messages.length > 0) { showErrors(messages, fields); return }
    setErrors([])
    setFieldErrors({})
    let next = currentStep + 1
    // skip maintenance step if not industrial
    if (next === 3 && !isIndustrial) next = 4
    setCurrentStep(Math.min(next, STEPS.length - 1))
  }

  const handlePrevious = () => {
    setErrors([])
    setFieldErrors({})
    let prev = currentStep - 1
    if (prev === 3 && !isIndustrial) prev = 2
    setCurrentStep(Math.max(prev, 0))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    // Valider les documents obligatoires avant envoi
    const { messages, fields } = validateStep(5)
    if (messages.length > 0) { showErrors(messages, fields); return }
    setErrors([])
    setFieldErrors({})
    setSubmitting(true)
    setSubmitError("")

    try {
      const fd = new FormData()

      // Étape 1
      fd.append("company_name",        companyName)
      fd.append("domaines",            JSON.stringify(domaines))
      fd.append("activite_principale", activitePrincipale)
      fd.append("activite_concernee",  activiteConcernee)
      fd.append("marques_rep",         marquesRep)
      fd.append("contacts",            JSON.stringify(contacts))
      fd.append("sig_nom",             sigNom)
      fd.append("sig_prenom",          sigPrenom)
      fd.append("sig_fonction",        sigFonction)
      fd.append("sig_tel",             sigTel)
      fd.append("sig_fax",             sigFax)
      fd.append("sig_email",           sigEmail)
      fd.append("sig_date",            sigDate)
      fd.append("sig_signature",       sigSignature)

      // Étape 2
      fd.append("raison_sociale",    raisonSociale)
      fd.append("adresse",           adresse)
      fd.append("ville",             ville)
      fd.append("code_postal",       codePostal)
      fd.append("pays",              pays)
      fd.append("telephone",         telephone)
      fd.append("fax",               fax)
      fd.append("site_web",          siteWeb)
      fd.append("statut_juridique",  statutJuridique)
      fd.append("num_rc",            numRC)
      fd.append("ninea",             ninea)
      fd.append("capital",           capital)
      fd.append("num_compte",        numCompte)
      fd.append("ref_bancaires",     refBancaires)
      fd.append("appartient_groupe", appartientGroupe)
      fd.append("nom_groupe",        nomGroupe)
      fd.append("cga_sans",          cgaSans)
      fd.append("cga_avec",          cgaAvec)

      // Étape 3
      fd.append("fournisseurs",      JSON.stringify(fournisseurs))
      fd.append("rh",                JSON.stringify(rh))
      fd.append("periode_exercice",  periodeExercice)
      fd.append("date_debut",        dateDebut)
      fd.append("date_cloture",      dateCloture)
      fd.append("sys_os",            sysOs);  fd.append("sys_os_fourn",   sysOsFourn)
      fd.append("sys_log",           sysLog); fd.append("sys_log_fourn",  sysLogFourn)
      fd.append("sys_mail",          sysMail);fd.append("sys_mail_fourn", sysMailFourn)
      fd.append("sys_net",           sysNet); fd.append("sys_net_fourn",  sysNetFourn)

      // Étape 4
      fd.append("experiences",          JSON.stringify(experiences))
      fd.append("supervision_org",      supervisionOrg)
      fd.append("supervision_presence", supervisionPresence)
      fd.append("accidents_rapports",   accidentsRapports)
      fd.append("qualif_prevention",    qualifPrevention)
      fd.append("epi_adequats",         epiAdequats)

      // Étape 5
      fd.append("referentiel_reconnu",  referentielReconnu)
      fd.append("referentiel_lequel",   referentielLequel)
      fd.append("iso14001",             iso14001)
      fd.append("sies_isrs",            siesIsrs)
      fd.append("mase",                 mase)
      fd.append("autre_systeme",        autreSysteme)
      fd.append("autre_systeme_prec",   autreSystemePrec)
      fd.append("politique_secu",       politiqueSecu)
      fd.append("personnel_consignes",  personnelConsignes)
      fd.append("carnets_accidents",    carnetsAccidents)
      fd.append("carnets_numeros",      carnetsNumeros)

      // Étape 6 — fichiers
      const fileMapping: Record<string, string> = {
        quitus: "file_quitus", plaquette: "file_plaquette",
        organigramme: "file_organigramme", qualifications: "file_qualifications",
        assurance: "file_assurance", rcNinea: "file_rc_ninea",
        attestationCss: "file_attestation_css", attestationIpres: "file_attestation_ipres",
        attestationFisc: "file_attestation_fisc", attestationInsp: "file_attestation_insp",
        agences: "file_agences", carnetAccident: "file_carnet_accident",
        cgaSignees: "file_cga_signees", certQualite: "file_cert_qualite",
        certEnv: "file_cert_env", certSecu: "file_cert_secu",
        charteEnv: "file_charte_env", charteQualite: "file_charte_qualite",
        charteSecuNc: "file_charte_secu_nc", creditDouanes: "file_credit_douanes",
        agrementDouanes: "file_agrement_douanes",
      }
      for (const [key, backendKey] of Object.entries(fileMapping)) {
        const file = uploadedFiles[key]
        if (file) fd.append(backendKey, file)
      }

      const res = await fetch(`${API_URL}/api/demande-agrement`, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: fd,
      })

      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        throw new Error(err.message || "Une erreur est survenue lors de l'envoi.")
      }

      setSubmitSuccess(true)
    } catch (err: unknown) {
      setSubmitError(err instanceof Error ? err.message : "Une erreur est survenue.")
    } finally {
      setSubmitting(false)
    }
  }

  // ── Stepper display index (collapses maintenance when hidden) ───────────────
  const stepperItems = STEPS.filter((_, i) => i !== 3 || isIndustrial)

  // ── Row style helpers ──────────────────────────────────────────────────────
  const rowClass = "flex items-center justify-between flex-wrap gap-4 p-3 border border-gray-100 bg-gray-50/50"

  return (
    <main className="pt-20">
      {/* ── Hero section ── */}
      <section className="pt-8 pb-8 bg-white relative overflow-hidden" ref={ref}>
        <div className="max-w-[98%] mx-auto px-2 sm:px-4 lg:px-6">
          <SectionLabel title="Questionnaire Fournisseurs" size="small" variant="overline" />
        </div>

      </section>

      {/* ── Form section ── */}
      <section className="pt-4 pb-24 bg-white" ref={ref2}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView2 ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="border border-neutral-200 border-l-4 border-l-primary bg-white">

              {/* ── En-tête motivationnel ── */}
              <div className="px-4 sm:px-6 md:px-8 pt-6 pb-5 border-b border-neutral-200">
                <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">Questionnaire Fournisseurs</p>
                <div className="h-0.5 w-10 bg-primary/70 rounded-full mt-1 mb-3" aria-hidden />
                <p className="text-sm text-gray-600 leading-relaxed max-w-2xl">
                  Complétez ce formulaire en <span className="font-semibold text-gray-900">{totalSteps} étapes</span> pour soumettre votre demande d'agrément auprès de la SAR. Chaque section est guidée et sauvegardée jusqu'à l'envoi final.
                </p>
              </div>

              <div className="p-4 sm:p-6 md:p-8">

                {/* ── Stepper ── */}
                <div className="mb-8">
                  <div className="flex items-center gap-0 overflow-x-auto pb-1">
                    {stepperItems.map((step, idx) => {
                      const realIdx = STEPS.findIndex(s => s.key === step.key)
                      const isPast    = realIdx < currentStep
                      const isCurrent = realIdx === currentStep
                      return (
                        <div key={step.key} className="flex items-center flex-shrink-0">
                          <div className={`flex items-center gap-2 px-3 py-2 text-xs font-semibold transition-colors border-b-2 ${
                            isCurrent ? "border-primary text-primary"
                            : isPast  ? "border-primary/40 text-primary/60"
                            :           "border-transparent text-gray-400"
                          }`}>
                            <span className={`flex items-center justify-center w-5 h-5 text-[10px] font-bold border transition-colors flex-shrink-0 ${
                              isCurrent ? "border-primary text-primary bg-primary/5"
                              : isPast  ? "border-primary/40 text-primary/60 bg-primary/5"
                              :           "border-gray-300 text-gray-400"
                            }`}>
                              {isPast ? "✓" : idx + 1}
                            </span>
                            <span className="hidden sm:inline whitespace-nowrap">{step.label}</span>
                          </div>
                          {idx < stepperItems.length - 1 && (
                            <span className="text-gray-300 text-xs mx-1 flex-shrink-0">—</span>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* ── Errors ── */}
                {errors.length > 0 && (
                  <div
                    ref={errorsRef}
                    className="mb-6 p-4 bg-red-50 border-l-4 border-red-500"
                    role="alert"
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex-1">
                        <p className="text-sm font-bold text-red-800 mb-2">
                          {errors.length === 1
                            ? "Veuillez corriger l'erreur suivante avant de continuer :"
                            : `Veuillez corriger les ${errors.length} erreurs suivantes avant de continuer :`}
                        </p>
                        <ol className="list-decimal list-inside space-y-1">
                          {errors.map((e, i) => (
                            <li key={i} className="text-sm text-red-700 font-medium">{e}</li>
                          ))}
                        </ol>
                      </div>
                    </div>
                  </div>
                )}

                {/* ── Succès ── */}
                {submitSuccess && (
                  <div className="border border-emerald-200 border-l-4 border-l-emerald-500 bg-emerald-50 p-8 text-center space-y-3">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center bg-emerald-600 text-white text-2xl font-bold">✓</div>
                    <h3 className="text-lg font-semibold text-emerald-900">Demande soumise avec succès !</h3>
                    <p className="text-sm text-emerald-700">
                      Votre demande d&apos;agrément a bien été enregistrée. L&apos;équipe SAR vous contactera prochainement.
                    </p>
                  </div>
                )}

                {/* ── Erreur soumission ── */}
                {submitError && (
                  <div className="border border-red-200 border-l-4 border-l-red-500 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {submitError}
                  </div>
                )}

                <form onSubmit={handleSubmit} noValidate className={`space-y-6 [&_input]:!rounded-none [&_textarea]:!rounded-none [&_input]:placeholder:text-gray-300 [&_textarea]:placeholder:text-gray-300 ${submitSuccess ? "hidden" : ""}`}>

                  {/* ══════════════════════════════════════════════════════════
                      ÉTAPE 1 — EN-TÊTE & CONTACTS
                  ══════════════════════════════════════════════════════════ */}
                  <div className={currentStep !== 0 ? "hidden" : "space-y-6"}>
                    <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-400">
                      En-tête &amp; Contacts
                    </h3>
                    <div className="h-0.5 w-10 bg-primary/70 -mt-4 mb-2" aria-hidden />

                    {/* Nom de l'entreprise */}
                    <div className="max-w-md">
                      <FieldLabel label="Nom de l'entreprise" required />
                      <Input
                        value={companyName}
                        onChange={e => { setCompanyName(e.target.value); setFieldErrors(p => ({ ...p, companyName: "" })) }}
                        placeholder="Société Africaine de Raffinage…"
                        className={fieldErrors.companyName ? "border-red-400 bg-red-50 focus-visible:ring-red-300" : ""}
                      />
                      {fieldErrors.companyName && <p className="text-xs text-red-600 mt-1 font-medium">{fieldErrors.companyName}</p>}
                    </div>

                    {/* Domaine d'activité */}
                    <div>
                      <FieldLabel label="Domaine d'activité" required />
                      <div className={`grid grid-cols-2 sm:grid-cols-4 gap-2 mt-1 ${fieldErrors.domaines ? "p-2 border border-red-400 bg-red-50" : ""}`}>
                        {DOMAINES.map(d => (
                          <label
                            key={d}
                            className="flex items-start gap-2 cursor-pointer p-2 border hover:bg-accent/5 transition-colors"
                          >
                            <input
                              type="checkbox"
                              checked={domaines.includes(d)}
                              onChange={e => {
                                if (e.target.checked) { setDomaines(prev => [...prev, d]); setFieldErrors(p => ({ ...p, domaines: "" })) }
                                else setDomaines(prev => prev.filter(x => x !== d))
                              }}
                              className="mt-0.5 accent-red-600"
                            />
                            <span className="text-xs leading-tight">{d}</span>
                          </label>
                        ))}
                      </div>
                      {fieldErrors.domaines && <p className="text-xs text-red-600 mt-1 font-medium">{fieldErrors.domaines}</p>}
                    </div>

                    {/* Activités */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <FieldLabel label="Activité principale" />
                        <Input
                          value={activitePrincipale}
                          onChange={e => setActivitePrincipale(e.target.value)}
                          placeholder="Ex : fourniture de produits chimiques"
                        />
                      </div>
                      <div>
                        <FieldLabel label="Activité(s) concernée(s) par ce questionnaire" />
                        <Input
                          value={activiteConcernee}
                          onChange={e => setActiviteConcernee(e.target.value)}
                          placeholder="Ex : maintenance industrielle"
                        />
                      </div>
                      <div>
                        <FieldLabel label="Marques représentées" />
                        <Input
                          value={marquesRep}
                          onChange={e => setMarquesRep(e.target.value)}
                          placeholder="Ex : Shell, Total, Castrol"
                        />
                      </div>
                    </div>

                    {/* Tableau des contacts */}
                    <div>
                      <SectionTitle>Liste des contacts</SectionTitle>
                      <div className="overflow-x-auto border border-gray-200">
                        <table className="w-full text-sm border-collapse min-w-[560px]">
                          <thead>
                            <tr className="bg-gray-50">
                              <th className="px-3 py-2 text-left text-xs font-semibold uppercase tracking-widest text-gray-500 border-b border-gray-200 w-40">Rôle</th>
                              <th className="px-3 py-2 text-left text-xs font-semibold uppercase tracking-widest text-gray-500 border-b border-l border-gray-200">Nom</th>
                              <th className="px-3 py-2 text-left text-xs font-semibold uppercase tracking-widest text-gray-500 border-b border-l border-gray-200">Prénom</th>
                              <th className="px-3 py-2 text-left text-xs font-semibold uppercase tracking-widest text-gray-500 border-b border-l border-gray-200">Téléphone</th>
                              <th className="px-3 py-2 text-left text-xs font-semibold uppercase tracking-widest text-gray-500 border-b border-l border-gray-200">E-mail</th>
                            </tr>
                          </thead>
                          <tbody>
                            {CONTACT_ROLES.map((role, idx) => (
                              <tr key={role} className="hover:bg-gray-50">
                                <td className="px-3 py-1.5 text-xs font-medium text-muted-foreground border-t border-gray-200">{role}</td>
                                <td className="px-1 py-1 border-t border-l border-gray-200">
                                  <Input className="h-7 text-xs border-0 shadow-none focus-visible:ring-0" value={contacts[idx].nom} onChange={e => updateContact(idx, "nom", e.target.value)} />
                                </td>
                                <td className="px-1 py-1 border-t border-l border-gray-200">
                                  <Input className="h-7 text-xs border-0 shadow-none focus-visible:ring-0" value={contacts[idx].prenom} onChange={e => updateContact(idx, "prenom", e.target.value)} />
                                </td>
                                <td className="px-1 py-1 border-t border-l border-gray-200">
                                  <Input className="h-7 text-xs border-0 shadow-none focus-visible:ring-0" type="tel" value={contacts[idx].telephone} onChange={e => updateContact(idx, "telephone", e.target.value)} />
                                </td>
                                <td className="px-1 py-1 border-t border-l border-gray-200">
                                  <Input className="h-7 text-xs border-0 shadow-none focus-visible:ring-0" type="email" value={contacts[idx].email} onChange={e => updateContact(idx, "email", e.target.value)} />
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Signataire */}
                    <div>
                      <SectionTitle>Signataire / Rempli par</SectionTitle>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div>
                          <FieldLabel label="Nom" required />
                          <Input value={sigNom} onChange={e => { setSigNom(e.target.value); setFieldErrors(p => ({ ...p, sigNom: "" })) }} className={fieldErrors.sigNom ? "border-red-400 bg-red-50" : ""} />
                          {fieldErrors.sigNom && <p className="text-xs text-red-600 mt-1 font-medium">{fieldErrors.sigNom}</p>}
                        </div>
                        <div><FieldLabel label="Prénom" /><Input value={sigPrenom} onChange={e => setSigPrenom(e.target.value)} /></div>
                        <div><FieldLabel label="Fonction" /><Input value={sigFonction} onChange={e => setSigFonction(e.target.value)} /></div>
                        <div><FieldLabel label="Téléphone" /><Input type="tel" value={sigTel} onChange={e => setSigTel(e.target.value)} /></div>
                        <div><FieldLabel label="Fax" /><Input value={sigFax} onChange={e => setSigFax(e.target.value)} /></div>
                        <div>
                          <FieldLabel label="E-mail" required />
                          <Input type="email" value={sigEmail} onChange={e => { setSigEmail(e.target.value); setFieldErrors(p => ({ ...p, sigEmail: "" })) }} className={fieldErrors.sigEmail ? "border-red-400 bg-red-50" : ""} />
                          {fieldErrors.sigEmail && <p className="text-xs text-red-600 mt-1 font-medium">{fieldErrors.sigEmail}</p>}
                        </div>
                        <div><FieldLabel label="Date" /><Input type="date" value={sigDate} onChange={e => setSigDate(e.target.value)} /></div>
                        <div><FieldLabel label="Signature (nom complet)" /><Input value={sigSignature} onChange={e => setSigSignature(e.target.value)} /></div>
                      </div>
                    </div>
                  </div>

                  {/* ══════════════════════════════════════════════════════════
                      ÉTAPE 2 — INFORMATIONS GÉNÉRALES (I)
                  ══════════════════════════════════════════════════════════ */}
                  <div className={currentStep !== 1 ? "hidden" : "space-y-6"}>
                    <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-400">
                      Informations Générales
                    </h3>
                    <div className="h-0.5 w-10 bg-primary/70 -mt-4 mb-2" aria-hidden />

                    {/* Identification */}
                    <div>
                      <SectionTitle>Identification</SectionTitle>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div className="lg:col-span-2">
                          <FieldLabel label="Raison sociale" required />
                          <Input value={raisonSociale} onChange={e => { setRaisonSociale(e.target.value); setFieldErrors(p => ({ ...p, raisonSociale: "" })) }} placeholder="Dénomination sociale complète" className={fieldErrors.raisonSociale ? "border-red-400 bg-red-50" : ""} />
                          {fieldErrors.raisonSociale && <p className="text-xs text-red-600 mt-1 font-medium">{fieldErrors.raisonSociale}</p>}
                        </div>
                        <div className="lg:col-span-2">
                          <FieldLabel label="Adresse" required />
                          <Input value={adresse} onChange={e => { setAdresse(e.target.value); setFieldErrors(p => ({ ...p, adresse: "" })) }} placeholder="Rue, quartier…" className={fieldErrors.adresse ? "border-red-400 bg-red-50" : ""} />
                          {fieldErrors.adresse && <p className="text-xs text-red-600 mt-1 font-medium">{fieldErrors.adresse}</p>}
                        </div>
                        <div><FieldLabel label="Ville" /><Input value={ville} onChange={e => setVille(e.target.value)} placeholder="Dakar" /></div>
                        <div><FieldLabel label="Code postal" /><Input value={codePostal} onChange={e => setCodePostal(e.target.value)} /></div>
                        <div><FieldLabel label="Pays" /><Input value={pays} onChange={e => setPays(e.target.value)} placeholder="Sénégal" /></div>
                        <div>
                          <FieldLabel label="Téléphone" required />
                          <Input type="tel" value={telephone} onChange={e => { setTelephone(e.target.value); setFieldErrors(p => ({ ...p, telephone: "" })) }} placeholder="+221 33…" className={fieldErrors.telephone ? "border-red-400 bg-red-50" : ""} />
                          {fieldErrors.telephone && <p className="text-xs text-red-600 mt-1 font-medium">{fieldErrors.telephone}</p>}
                        </div>
                        <div><FieldLabel label="Fax" /><Input value={fax} onChange={e => setFax(e.target.value)} /></div>
                        <div className="lg:col-span-2"><FieldLabel label="Site web" /><Input type="url" value={siteWeb} onChange={e => setSiteWeb(e.target.value)} placeholder="https://…" /></div>
                      </div>
                    </div>

                    {/* Statut juridique & financier */}
                    <div>
                      <SectionTitle>Statut Juridique et Financier</SectionTitle>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <div>
                          <FieldLabel label="Statut juridique" required />
                          <Input value={statutJuridique} onChange={e => { setStatutJuridique(e.target.value); setFieldErrors(p => ({ ...p, statutJuridique: "" })) }} placeholder="SA, SARL, SAS…" className={fieldErrors.statutJuridique ? "border-red-400 bg-red-50" : ""} />
                          {fieldErrors.statutJuridique && <p className="text-xs text-red-600 mt-1 font-medium">{fieldErrors.statutJuridique}</p>}
                        </div>
                        <div><FieldLabel label="N° Registre de commerce" /><Input value={numRC} onChange={e => setNumRC(e.target.value)} placeholder="SN DKR 2024 A 12345" /></div>
                        <div><FieldLabel label="NINEA" /><Input value={ninea} onChange={e => setNinea(e.target.value)} /></div>
                        <div><FieldLabel label="Capital social (F CFA)" /><Input type="number" min="0" value={capital} onChange={e => setCapital(e.target.value)} placeholder="0" /></div>
                        <div><FieldLabel label="N° Compte contribuable" /><Input value={numCompte} onChange={e => setNumCompte(e.target.value)} /></div>
                        <div><FieldLabel label="Références bancaires" /><Input value={refBancaires} onChange={e => setRefBancaires(e.target.value)} placeholder="Banque, N° compte…" /></div>
                      </div>
                    </div>

                    {/* Actionnariat */}
                    <div>
                      <SectionTitle>Actionnariat</SectionTitle>
                      <div className="flex flex-wrap items-end gap-6">
                        <div>
                          <FieldLabel label="Appartenance à un groupe" />
                          <YesNoRadio name="appartientGroupe" value={appartientGroupe} onChange={setAppartientGroupe} />
                        </div>
                        {appartientGroupe === "oui" && (
                          <div className="min-w-[200px]">
                            <FieldLabel label="Nom du Groupe" required />
                            <Input value={nomGroupe} onChange={e => { setNomGroupe(e.target.value); setFieldErrors(p => ({ ...p, nomGroupe: "" })) }} placeholder="Nom du groupe" className={fieldErrors.nomGroupe ? "border-red-400 bg-red-50" : ""} />
                            {fieldErrors.nomGroupe && <p className="text-xs text-red-600 mt-1 font-medium">{fieldErrors.nomGroupe}</p>}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* CGA */}
                    <div>
                      <SectionTitle>Conditions Générales d'Achat (CGA)</SectionTitle>
                      <div className="flex flex-wrap gap-8">
                        <div>
                          <FieldLabel label="Accepte sans commentaire" />
                          <YesNoRadio name="cgaSans" value={cgaSans} onChange={setCgaSans} />
                        </div>
                        <div>
                          <FieldLabel label="Accepte avec commentaires" />
                          <YesNoRadio name="cgaAvec" value={cgaAvec} onChange={setCgaAvec} />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* ══════════════════════════════════════════════════════════
                      ÉTAPE 3 — ACTIVITÉS ÉCONOMIQUES, RH & FINANCES (II & III)
                  ══════════════════════════════════════════════════════════ */}
                  <div className={currentStep !== 2 ? "hidden" : "space-y-6"}>
                    <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-400">
                      Activités Économiques, RH et Finances
                    </h3>
                    <div className="h-0.5 w-10 bg-primary/70 -mt-4 mb-2" aria-hidden />

                    {/* Principaux fournisseurs */}
                    <div>
                      <SectionTitle>Principaux Fournisseurs</SectionTitle>
                      <div className="overflow-x-auto border border-gray-200">
                        <table className="w-full text-sm border-collapse min-w-[480px]">
                          <thead>
                            <tr className="bg-gray-50">
                              <th className="px-3 py-2 text-left text-xs font-semibold uppercase tracking-widest text-gray-500 border-b border-gray-200">Fournisseur</th>
                              <th className="px-3 py-2 text-center text-xs font-semibold uppercase tracking-widest text-gray-500 border-b border-l border-gray-200">% CA n-1</th>
                              <th className="px-3 py-2 text-center text-xs font-semibold uppercase tracking-widest text-gray-500 border-b border-l border-gray-200">% CA n-2</th>
                              <th className="px-3 py-2 text-center text-xs font-semibold uppercase tracking-widest text-gray-500 border-b border-l border-gray-200">% CA n-3</th>
                              <th className="px-3 py-2 border-b border-l border-gray-200 w-10" />
                            </tr>
                          </thead>
                          <tbody>
                            {fournisseurs.map((f, idx) => (
                              <tr key={idx} className="hover:bg-gray-50">
                                <td className="px-1 py-1 border-t border-gray-200">
                                  <Input className="h-7 text-xs border-0 shadow-none focus-visible:ring-0" value={f.nom} onChange={e => updateFournisseur(idx, "nom", e.target.value)} placeholder="Nom du fournisseur" />
                                </td>
                                <td className="px-1 py-1 border-t border-l border-gray-200">
                                  <Input className="h-7 text-xs border-0 shadow-none focus-visible:ring-0 text-center" type="number" min="0" max="100" value={f.pctN1} onChange={e => updateFournisseur(idx, "pctN1", e.target.value)} placeholder="%" />
                                </td>
                                <td className="px-1 py-1 border-t border-l border-gray-200">
                                  <Input className="h-7 text-xs border-0 shadow-none focus-visible:ring-0 text-center" type="number" min="0" max="100" value={f.pctN2} onChange={e => updateFournisseur(idx, "pctN2", e.target.value)} placeholder="%" />
                                </td>
                                <td className="px-1 py-1 border-t border-l border-gray-200">
                                  <Input className="h-7 text-xs border-0 shadow-none focus-visible:ring-0 text-center" type="number" min="0" max="100" value={f.pctN3} onChange={e => updateFournisseur(idx, "pctN3", e.target.value)} placeholder="%" />
                                </td>
                                <td className="px-2 py-1 border-t border-l border-gray-200 text-center">
                                  {fournisseurs.length > 1 && (
                                    <button type="button" onClick={() => removeFournisseur(idx)} className="text-red-400 hover:text-red-600 transition-colors">
                                      <Trash2 size={14} />
                                    </button>
                                  )}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      <Button type="button" variant="outline" size="sm" className="mt-2 !rounded-none text-accent border-accent/40 hover:bg-accent/5" onClick={addFournisseur}>
                        Ajouter un fournisseur
                      </Button>
                    </div>

                    {/* Ressources Humaines */}
                    <div>
                      <SectionTitle>Ressources Humaines</SectionTitle>
                      <div className="overflow-x-auto border border-gray-200">
                        <table className="w-full text-sm border-collapse min-w-[420px]">
                          <thead>
                            <tr className="bg-gray-50">
                              <th className="px-3 py-2 text-left text-xs font-semibold uppercase tracking-widest text-gray-500 border-b border-gray-200 w-44" />
                              <th className="px-4 py-2 text-center text-xs font-semibold uppercase tracking-widest text-gray-500 border-b border-l border-gray-200">Cadres</th>
                              <th className="px-4 py-2 text-center text-xs font-semibold uppercase tracking-widest text-gray-500 border-b border-l border-gray-200">Agents de maîtrise</th>
                              <th className="px-4 py-2 text-center text-xs font-semibold uppercase tracking-widest text-gray-500 border-b border-l border-gray-200">Ouvriers</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr className="hover:bg-gray-50">
                              <td className="px-3 py-1.5 text-xs font-medium text-muted-foreground border-t border-gray-200">Nombre de salariés</td>
                              <td className="px-1 py-1 border-t border-l border-gray-200"><Input className="h-7 text-xs border-0 shadow-none text-center w-24 focus-visible:ring-0" type="number" min="0" value={rh.salariesCadres} onChange={e => setRh(r => ({ ...r, salariesCadres: e.target.value }))} /></td>
                              <td className="px-1 py-1 border-t border-l border-gray-200"><Input className="h-7 text-xs border-0 shadow-none text-center w-24 focus-visible:ring-0" type="number" min="0" value={rh.salariesAM} onChange={e => setRh(r => ({ ...r, salariesAM: e.target.value }))} /></td>
                              <td className="px-1 py-1 border-t border-l border-gray-200"><Input className="h-7 text-xs border-0 shadow-none text-center w-24 focus-visible:ring-0" type="number" min="0" value={rh.salariesOuvriers} onChange={e => setRh(r => ({ ...r, salariesOuvriers: e.target.value }))} /></td>
                            </tr>
                            <tr className="hover:bg-gray-50">
                              <td className="px-3 py-1.5 text-xs font-medium text-muted-foreground border-t border-gray-200">Nombre d'intérimaires</td>
                              <td className="px-1 py-1 border-t border-l border-gray-200"><Input className="h-7 text-xs border-0 shadow-none text-center w-24 focus-visible:ring-0" type="number" min="0" value={rh.interimCadres} onChange={e => setRh(r => ({ ...r, interimCadres: e.target.value }))} /></td>
                              <td className="px-1 py-1 border-t border-l border-gray-200"><Input className="h-7 text-xs border-0 shadow-none text-center w-24 focus-visible:ring-0" type="number" min="0" value={rh.interimAM} onChange={e => setRh(r => ({ ...r, interimAM: e.target.value }))} /></td>
                              <td className="px-1 py-1 border-t border-l border-gray-200"><Input className="h-7 text-xs border-0 shadow-none text-center w-24 focus-visible:ring-0" type="number" min="0" value={rh.interimOuvriers} onChange={e => setRh(r => ({ ...r, interimOuvriers: e.target.value }))} /></td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Informations Financières */}
                    <div>
                      <SectionTitle>Informations Financières</SectionTitle>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div><FieldLabel label="Périodicité de l'exercice" /><Input value={periodeExercice} onChange={e => setPeriodeExercice(e.target.value)} placeholder="Annuel, semestriel…" /></div>
                        <div><FieldLabel label="Date de début" /><Input type="date" value={dateDebut} onChange={e => setDateDebut(e.target.value)} /></div>
                        <div><FieldLabel label="Date de clôture" /><Input type="date" value={dateCloture} onChange={e => setDateCloture(e.target.value)} /></div>
                      </div>
                    </div>

                    {/* Système informatique */}
                    <div>
                      <SectionTitle>Capacités / Système informatique</SectionTitle>
                      <div className="overflow-x-auto border border-gray-200">
                        <table className="w-full text-sm border-collapse min-w-[480px]">
                          <thead>
                            <tr className="bg-gray-50">
                              <th className="px-3 py-2 text-left text-xs font-semibold uppercase tracking-widest text-gray-500 border-b border-gray-200">Système</th>
                              <th className="px-3 py-2 text-center text-xs font-semibold uppercase tracking-widest text-gray-500 border-b border-l border-gray-200 w-32">Disponible</th>
                              <th className="px-3 py-2 text-left text-xs font-semibold uppercase tracking-widest text-gray-500 border-b border-l border-gray-200">Préciser le fournisseur</th>
                            </tr>
                          </thead>
                          <tbody>
                            {[
                              { label: "Système d'exploitation bureautique", yn: sysOs,   setYn: setSysOs,   fourn: sysOsFourn,   setFourn: setSysOsFourn,   name: "sysOs"  },
                              { label: "Logiciels bureautiques",             yn: sysLog,  setYn: setSysLog,  fourn: sysLogFourn,  setFourn: setSysLogFourn,  name: "sysLog" },
                              { label: "Messagerie électronique",            yn: sysMail, setYn: setSysMail, fourn: sysMailFourn, setFourn: setSysMailFourn, name: "sysMail"},
                              { label: "Connexion INTERNET",                 yn: sysNet,  setYn: setSysNet,  fourn: sysNetFourn,  setFourn: setSysNetFourn,  name: "sysNet" },
                            ].map(row => (
                              <tr key={row.name} className="hover:bg-gray-50">
                                <td className="px-3 py-2 border-t border-gray-200 text-xs">{row.label}</td>
                                <td className="px-3 py-2 border-t border-l border-gray-200">
                                  <YesNoRadio name={row.name} value={row.yn} onChange={row.setYn} />
                                </td>
                                <td className="px-1 py-1 border-t border-l border-gray-200">
                                  <Input
                                    className="h-7 text-xs border-0 shadow-none focus-visible:ring-0"
                                    value={row.fourn}
                                    onChange={e => row.setFourn(e.target.value)}
                                    placeholder={row.yn === "oui" ? "Nom du fournisseur…" : ""}
                                    disabled={row.yn !== "oui"}
                                  />
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>

                  {/* ══════════════════════════════════════════════════════════
                      ÉTAPE 4 — MAINTENANCE (conditionnel : domaine industriel)
                  ══════════════════════════════════════════════════════════ */}
                  <div className={currentStep !== 3 ? "hidden" : "space-y-6"}>
                    <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-400">
                      Maintenance
                    </h3>
                    <div className="h-0.5 w-10 bg-primary/70 -mt-4 mb-2" aria-hidden />

                    {/* IV-1 Expérience */}
                    <div>
                      <SectionTitle>Expérience (Dernières prestations)</SectionTitle>
                      <div className="overflow-x-auto border border-gray-200">
                        <table className="w-full text-sm border-collapse min-w-[400px]">
                          <thead>
                            <tr className="bg-gray-50">
                              <th className="px-3 py-2 text-left text-xs font-semibold uppercase tracking-widest text-gray-500 border-b border-gray-200">Société</th>
                              <th className="px-3 py-2 text-left text-xs font-semibold uppercase tracking-widest text-gray-500 border-b border-l border-gray-200">Bref descriptif de la mission</th>
                              <th className="px-3 py-2 border-b border-l border-gray-200 w-10" />
                            </tr>
                          </thead>
                          <tbody>
                            {experiences.map((exp, idx) => (
                              <tr key={idx}>
                                <td className="px-1 py-1 border-t border-gray-200">
                                  <Input className="h-7 text-xs border-0 shadow-none focus-visible:ring-0" value={exp.societe} onChange={e => updateExperience(idx, "societe", e.target.value)} placeholder="Nom de la société…" />
                                </td>
                                <td className="px-1 py-1 border-t border-l border-gray-200">
                                  <Input className="h-7 text-xs border-0 shadow-none focus-visible:ring-0" value={exp.descriptif} onChange={e => updateExperience(idx, "descriptif", e.target.value)} placeholder="Description de la mission…" />
                                </td>
                                <td className="px-2 py-1 border-t border-l border-gray-200 text-center">
                                  {experiences.length > 1 && (
                                    <button type="button" onClick={() => removeExperience(idx)} className="text-red-400 hover:text-red-600 transition-colors">
                                      <Trash2 size={14} />
                                    </button>
                                  )}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      <Button type="button" variant="outline" size="sm" className="mt-2 !rounded-none text-accent border-accent/40 hover:bg-accent/5" onClick={addExperience}>
                        Ajouter une prestation
                      </Button>
                    </div>

                    {/* IV-2 Supervision */}
                    <div>
                      <SectionTitle>Supervision</SectionTitle>
                      <div className="space-y-3">
                        <div className={rowClass}>
                          <span className="text-sm">Organisation de supervision des travaux</span>
                          <YesNoRadio name="supervisionOrg" value={supervisionOrg} onChange={setSupervisionOrg} />
                        </div>
                        <div className={rowClass}>
                          <span className="text-sm">Présence d'un superviseur sur le chantier</span>
                          <YesNoRadio name="supervisionPresence" value={supervisionPresence} onChange={setSupervisionPresence} />
                        </div>
                      </div>
                    </div>

                    {/* IV-3/4/5 Sécurité */}
                    <div>
                      <SectionTitle>Sécurité et Incidents</SectionTitle>
                      <div className="space-y-3">
                        <div className={rowClass}>
                          <span className="text-sm">Rapports sur accidents / incidents disponibles</span>
                          <YesNoRadio name="accidentsRapports" value={accidentsRapports} onChange={setAccidentsRapports} />
                        </div>
                        <div className={rowClass}>
                          <span className="text-sm">Système de qualification / prévention des risques</span>
                          <YesNoRadio name="qualifPrevention" value={qualifPrevention} onChange={setQualifPrevention} />
                        </div>
                        <div className={rowClass}>
                          <span className="text-sm">Équipements de Protection Individuelle (EPI) adéquats fournis</span>
                          <YesNoRadio name="epiAdequats" value={epiAdequats} onChange={setEpiAdequats} />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* ══════════════════════════════════════════════════════════
                      ÉTAPE 5 — QUALITÉ & ENVIRONNEMENT / SÉCURITÉ-SANTÉ (V & VI)
                  ══════════════════════════════════════════════════════════ */}
                  <div className={currentStep !== 4 ? "hidden" : "space-y-6"}>
                    <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-400">
                      Qualité, Environnement &amp; Sécurité-Santé
                    </h3>
                    <div className="h-0.5 w-10 bg-primary/70 -mt-4 mb-2" aria-hidden />

                    {/* V-1 Certification */}
                    <div>
                      <SectionTitle>V-1 — Certification Qualité</SectionTitle>
                      <div className="flex flex-wrap items-end gap-6 p-3 border border-gray-100 bg-gray-50/50">
                        <div>
                          <p className="text-sm mb-2">Référentiel qualité reconnu</p>
                          <YesNoRadio name="referentielReconnu" value={referentielReconnu} onChange={setReferentielReconnu} />
                        </div>
                        {referentielReconnu === "oui" && (
                          <div>
                            <FieldLabel label="Lequel" required />
                            <Input
                              value={referentielLequel}
                              onChange={e => setReferentielLequel(e.target.value)}
                              placeholder="ISO 9001, IATF 16949…"
                              className="w-48"
                            />
                          </div>
                        )}
                      </div>
                    </div>

                    {/* V-2 Environnement */}
                    <div>
                      <SectionTitle>V-2 — Environnement</SectionTitle>
                      <div className={rowClass}>
                        <span className="text-sm">Référencé ISO 14001</span>
                        <YesNoNaRadio name="iso14001" value={iso14001} onChange={setIso14001} />
                      </div>
                    </div>

                    {/* VI Sécurité-Santé */}
                    <div>
                      <SectionTitle>Sécurité-Santé</SectionTitle>
                      <div className="space-y-4">
                        <p className="text-sm font-medium text-muted-foreground">Système de Management :</p>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <div className="p-3 border border-gray-100 bg-gray-50/50">
                            <p className="text-sm mb-2 font-medium">SIES / ISRS</p>
                            <YesNoRadio name="siesIsrs" value={siesIsrs} onChange={setSiesIsrs} />
                          </div>
                          <div className="p-3 border border-gray-100 bg-gray-50/50">
                            <p className="text-sm mb-2 font-medium">MASE</p>
                            <YesNoRadio name="mase" value={mase} onChange={setMase} />
                          </div>
                          <div className="p-3 border border-gray-100 bg-gray-50/50">
                            <p className="text-sm mb-2 font-medium">Autre système</p>
                            <YesNoRadio name="autreSysteme" value={autreSysteme} onChange={setAutreSysteme} />
                            {autreSysteme === "oui" && (
                              <Input
                                className="mt-2 h-7 text-xs"
                                value={autreSystemePrec}
                                onChange={e => setAutreSystemePrec(e.target.value)}
                                placeholder="Précisez…"
                              />
                            )}
                          </div>
                        </div>

                        <div className="space-y-3">
                          <div className={rowClass}>
                            <span className="text-sm">Politique de Sécurité en place</span>
                            <YesNoNaRadio name="politiqueSecu" value={politiqueSecu} onChange={setPolitiqueSecu} />
                          </div>
                          <div className={rowClass}>
                            <span className="text-sm">Le personnel reçoit les consignes de sécurité</span>
                            <YesNoNaRadio name="personnelConsignes" value={personnelConsignes} onChange={setPersonnelConsignes} />
                          </div>
                          <div className="p-3 border border-gray-100 bg-gray-50/50 space-y-3">
                            <div className="flex items-center justify-between flex-wrap gap-4">
                              <span className="text-sm">Carnets d'accidents CSS</span>
                              <YesNoNaRadio name="carnetsAccidents" value={carnetsAccidents} onChange={setCarnetsAccidents} />
                            </div>
                            {carnetsAccidents === "oui" && (
                              <div>
                                <FieldLabel label="Numéros / Références des carnets" />
                                <Input
                                  value={carnetsNumeros}
                                  onChange={e => setCarnetsNumeros(e.target.value)}
                                  placeholder="Numéros de référence…"
                                />
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* ══════════════════════════════════════════════════════════
                      ÉTAPE 6 — PIÈCES JOINTES (VII)
                  ══════════════════════════════════════════════════════════ */}
                  <div className={currentStep !== 5 ? "hidden" : "space-y-4"}>
                    <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-400">
                      Pièces Jointes
                    </h3>
                    <div className="h-0.5 w-10 bg-primary/70 -mt-4 mb-2" aria-hidden />
                    <p className="text-sm text-muted-foreground">
                      Formats acceptés : PDF, JPG, PNG — Taille max : 10 MB par fichier.{" "}
                      Les champs marqués <span className="text-red-500 font-semibold">*</span> sont obligatoires.
                    </p>

                    {/* Obligatoires */}
                    <div className="space-y-2">
                      <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 pt-2">Documents obligatoires</p>
                      {UPLOAD_DOCS.filter(d => !d.conditional).map(doc => (
                        <FileRow key={doc.key} doc={doc} file={uploadedFiles[doc.key] ?? null} onFile={(k, f) => { handleFile(k, f); setFieldErrors(p => ({ ...p, [`file_${k}`]: "" })) }} hasError={!!fieldErrors[`file_${doc.key}`]} />
                      ))}
                    </div>

                    {/* Conditionnels – certifié */}
                    {(isCertified) && (
                      <div className="space-y-2">
                        <p className="text-xs font-semibold uppercase tracking-wide text-blue-600 pt-2">Si certifié</p>
                        {UPLOAD_DOCS.filter(d => d.conditional === "certifie").map(doc => (
                          <FileRow key={doc.key} doc={doc} file={uploadedFiles[doc.key] ?? null} onFile={handleFile} />
                        ))}
                      </div>
                    )}

                    {/* Conditionnels – non certifié */}
                    {(isNotCertified) && (
                      <div className="space-y-2">
                        <p className="text-xs font-semibold uppercase tracking-wide text-orange-600 pt-2">Si non certifié</p>
                        {UPLOAD_DOCS.filter(d => d.conditional === "nonCertifie").map(doc => (
                          <FileRow key={doc.key} doc={doc} file={uploadedFiles[doc.key] ?? null} onFile={handleFile} />
                        ))}
                      </div>
                    )}

                    {/* Conditionnels – transit */}
                    {isTransit && (
                      <div className="space-y-2">
                        <p className="text-xs font-semibold uppercase tracking-wide text-green-600 pt-2">Si société de Transit</p>
                        {UPLOAD_DOCS.filter(d => d.conditional === "transit").map(doc => (
                          <FileRow key={doc.key} doc={doc} file={uploadedFiles[doc.key] ?? null} onFile={handleFile} />
                        ))}
                      </div>
                    )}
                  </div>

                  {/* ── Navigation ── */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-gray-200">
                    <p className="text-sm text-muted-foreground">
                      Étape {currentStep + 1} / {totalSteps}
                    </p>
                    <div className="flex items-center gap-3">
                      {currentStep > 0 && (
                        <Button type="button" variant="outline" size="lg" className="!rounded-none" onClick={handlePrevious}>
                          Précédent
                        </Button>
                      )}
                      {currentStep < STEPS.length - 1 ? (
                        <Button type="button" size="lg" className="!rounded-none bg-accent hover:bg-accent/90 text-white" onClick={handleNext}>
                          Suivant
                        </Button>
                      ) : (
                        <Button type="submit" size="lg" disabled={submitting}
                                className="!rounded-none bg-accent hover:bg-accent/90 text-white disabled:opacity-60">
                          {submitting ? "Envoi en cours…" : "Envoyer la demande"}
                        </Button>
                      )}
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}

// ── FileRow sub-component ─────────────────────────────────────────────────────
function FileRow({
  doc,
  file,
  onFile,
  hasError,
}: {
  doc: UploadDoc
  file: File | null
  onFile: (key: string, file: File | null) => void
  hasError?: boolean
}) {
  return (
    <div
      className={`flex flex-col sm:flex-row sm:items-center gap-3 p-3 border transition-colors ${
        file        ? "border-accent/40 bg-accent/5"
        : hasError  ? "border-red-400 bg-red-50"
        :             "border-gray-200 bg-gray-50"
      }`}
    >
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium">
          {doc.label}
          {doc.required && <span className="text-red-500 ml-1">*</span>}
        </p>
        {file && (
          <p className="text-xs text-accent mt-0.5">
            {file.name} — {(file.size / 1024 / 1024).toFixed(2)} MB
          </p>
        )}
        {!file && hasError && (
          <p className="text-xs text-red-600 mt-0.5 font-medium">Ce document est obligatoire</p>
        )}
      </div>
      <div className="flex items-center gap-2 shrink-0">
        <label className="cursor-pointer">
          <input
            type="file"
            className="hidden"
            accept=".pdf,.jpg,.jpeg,.png"
            onChange={e => onFile(doc.key, e.target.files?.[0] ?? null)}
          />
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border transition-colors ${
              file
                ? "border-accent text-accent hover:bg-accent/10"
                : "border-gray-300 text-gray-600 hover:bg-gray-100"
            }`}
          >
            {file ? "Remplacer" : "Choisir"}
          </span>
        </label>
        {file && (
          <button
            type="button"
            onClick={() => onFile(doc.key, null)}
            className="text-red-400 hover:text-red-600 transition-colors"
            aria-label="Supprimer le fichier"
          >
            <Trash2 size={14} />
          </button>
        )}
      </div>
    </div>
  )
}
