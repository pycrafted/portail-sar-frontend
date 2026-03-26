"use client"

import { useState, useEffect, useRef } from "react"
import { FileSearch, MapPin, Calendar, Users, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import SectionLabel from "@/components/section-label"
import { useTranslations, useLocale } from "next-intl"

interface OffreEmploi {
  id: number
  title: string
  description: string
  contract_type: string
  location: string | null
  department: string | null
  deadline: string | null
  status: string
  created_at: string
  positions_count: number
  missions: string[]
  profile: string[]
  detail_url: string | null
}

const TYPE_EMPLOI = ["Stage", "Candidature spontanée", "CDI", "CDD"]

const PROFILS = [
  "Achats",
  "Agents de sécurité",
  "Archiviste-documentaliste",
  "Assistant de direction",
  "Audit interne",
  "Autres",
  "Caissier",
  "Chaudronnerie",
  "Chauffeur",
  "Chimie industrielle",
  "Commercial",
  "Communication d'entreprise",
  "Comptabilité",
  "Contrôle de gestion",
  "Droit des Entreprises",
  "Economie pétrolière",
  "Electricité industrielle",
  "Electronique",
  "Finances",
  "Fiscaliste",
  "Génie civil",
  "Génie de procédés",
  "Gestion de stock",
  "Gestion de projets",
  "HSEQ",
  "Informatique",
  "Instrumentation",
  "Juriste d'entreprise",
  "Logistique",
  "Maintenance Industrielle",
  "Ressources Humaines",
  "Trésorerie",
]

export default function RecrutementPage() {
  const t = useTranslations('recruitment')
  const locale = useLocale()
  const [ref2, inView2] = useInView({ triggerOnce: true, threshold: 0.05 })
  const [globalAlert, setGlobalAlert] = useState<string | null>(null)
  const [offres, setOffres] = useState<OffreEmploi[]>([])
  const [offresLoaded, setOffresLoaded] = useState(false)

  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://10.113.245.36:8000'

  // ── Form state ──────────────────────────────────────────────────────────────
  const [prenom,      setPrenom]      = useState("")
  const [nom,         setNom]         = useState("")
  const [email,       setEmail]       = useState("")
  const [telephone,   setTelephone]   = useState("")
  const [typeEmploi,  setTypeEmploi]  = useState(TYPE_EMPLOI[0])
  const [profil,      setProfil]      = useState(PROFILS[0])
  const [message,     setMessage]     = useState("")
  const [cvFile,      setCvFile]      = useState<File | null>(null)
  const [submitting,  setSubmitting]  = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [submitError, setSubmitError] = useState("")
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})
  const errorsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    fetch(`${API_URL}/api/offre-emplois?locale=${locale}`)
      .then(res => res.json())
      .then((data: OffreEmploi[]) => { setOffres(Array.isArray(data) ? data : []); setOffresLoaded(true) })
      .catch(() => { setOffres([]); setOffresLoaded(true) })
  }, [API_URL, locale])

  const validate = () => {
    const errs: Record<string, string> = {}
    const msgs: string[] = []
    if (!prenom.trim())   { errs.prenom = "Champ obligatoire";    msgs.push("Le prénom est obligatoire") }
    if (!nom.trim())      { errs.nom = "Champ obligatoire";       msgs.push("Le nom est obligatoire") }
    if (!email.trim())    { errs.email = "Champ obligatoire";     msgs.push("L'e-mail est obligatoire") }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { errs.email = "E-mail invalide"; msgs.push("L'adresse e-mail n'est pas valide") }
    if (!telephone.trim()) { errs.telephone = "Champ obligatoire"; msgs.push("Le téléphone est obligatoire") }
    if (!message.trim())  { errs.message = "Champ obligatoire";   msgs.push("Le message est obligatoire") }
    if (!cvFile)          { errs.cv = "Le CV est obligatoire";    msgs.push("Veuillez joindre votre CV") }
    return { errs, msgs }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const { errs, msgs } = validate()
    if (msgs.length > 0) {
      setFieldErrors(errs)
      setTimeout(() => errorsRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }), 50)
      return
    }
    setFieldErrors({})
    setSubmitError("")
    setSubmitting(true)

    try {
      const fd = new FormData()
      fd.append("prenom",      prenom)
      fd.append("nom",         nom)
      fd.append("email",       email)
      fd.append("telephone",   telephone)
      fd.append("type_emploi", typeEmploi)
      fd.append("profil",      profil)
      fd.append("message",     message)
      if (cvFile) fd.append("cv", cvFile)

      const res = await fetch(`${API_URL}/api/internships/applications?locale=${locale}`, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: fd,
      })

      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data?.message || "Une erreur est survenue lors de l'envoi.")
      }

      setSubmitSuccess(true)
      setGlobalAlert("Votre candidature a été envoyée avec succès.")
      setTimeout(() => setGlobalAlert(null), 4000)
    } catch (err: unknown) {
      setSubmitError(err instanceof Error ? err.message : "Une erreur est survenue.")
    } finally {
      setSubmitting(false)
    }
  }

  const selectClass = "w-full h-10 px-3 text-sm border border-input bg-white !rounded-none focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
  const textareaClass = "w-full px-3 py-2 text-sm border border-input bg-white !rounded-none focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors resize-none placeholder:text-gray-300"

  return (
    <main className="pt-20">
      {globalAlert && (
        <div className="fixed top-16 left-1/2 z-50 -translate-x-1/2 px-4">
          <div className="bg-emerald-600 text-white px-5 py-2.5 text-sm shadow-lg">
            {globalAlert}
          </div>
        </div>
      )}

      {/* ── Offres d'emploi 1 ── */}
      <section className="pt-8 pb-16 sm:pb-24 bg-white">
        <div className="max-w-[98%] mx-auto px-2 sm:px-4 lg:px-6 mb-8">
          <SectionLabel title="Offres d'emploi" size="small" variant="overline" />
        </div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {offresLoaded && offres.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="border border-neutral-200 border-l-4 border-l-primary bg-white p-8 sm:p-10 text-center"
            >
              <p className="text-base font-semibold text-gray-700 mb-2">{t('noPositions.message')}</p>
              <p className="text-sm text-gray-500 leading-relaxed max-w-xl mx-auto">{t('noPositions.subtitle')}</p>
            </motion.div>
          ) : offresLoaded && offres.length > 0 ? (
            <div className="space-y-5">
              {offres.map((offre, i) => (
                <motion.div
                  key={offre.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.45, delay: i * 0.08, ease: "easeOut" }}
                  className="border border-neutral-200 border-l-4 border-l-primary bg-white transition-shadow duration-300 hover:shadow-md p-5 sm:p-6"
                >
                  <div className="flex items-start justify-between gap-3 mb-1">
                    <h3 className="text-base font-bold text-gray-900 leading-snug">{offre.title}</h3>
                    <span className="flex-shrink-0 text-xs font-semibold uppercase tracking-widest text-primary border border-primary/30 px-2 py-0.5">
                      {offre.contract_type}
                    </span>
                  </div>
                  <div className="h-0.5 w-10 bg-primary/70 mt-1 mb-3" aria-hidden />
                  <p className="text-xs font-medium text-gray-500 mb-3">
                    {offre.positions_count} position{offre.positions_count > 1 ? 's' : ''} disponible{offre.positions_count > 1 ? 's' : ''}
                  </p>
                  {offre.missions?.length > 0 && (
                    <div className="mb-3">
                      <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-1.5">Missions</p>
                      <ul className="space-y-1">
                        {offre.missions.map((m, idx) => (
                          <li key={idx} className="text-sm text-gray-600 flex items-start gap-2">
                            <span className="text-primary/60 mt-0.5">—</span>{m}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {offre.profile?.length > 0 && (
                    <div className="mb-3">
                      <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-1.5">Profil</p>
                      <ul className="space-y-1">
                        {offre.profile.map((p, idx) => (
                          <li key={idx} className="text-sm text-gray-600 flex items-start gap-2">
                            <span className="text-primary/60 mt-0.5">—</span>{p}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-gray-100">
                    <div className="flex flex-wrap gap-3 text-xs text-gray-400">
                      {offre.location && <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{offre.location}</span>}
                      {offre.department && <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" />{offre.department}</span>}
                      {offre.deadline && (
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {new Date(offre.deadline).toLocaleDateString(locale === 'en' ? 'en-GB' : 'fr-FR', { day: '2-digit', month: 'long', year: 'numeric' })}
                        </span>
                      )}
                    </div>
                    {offre.detail_url && (
                      <a href={offre.detail_url} target="_blank" rel="noopener noreferrer"
                        className="text-xs font-semibold uppercase tracking-widest text-primary border border-primary/40 px-4 py-1.5 hover:bg-primary hover:text-white transition-colors">
                        Postuler
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="space-y-5">
              {[1, 2].map(k => (
                <div key={k} className="border border-neutral-200 border-l-4 border-l-primary/20 bg-white p-6 animate-pulse">
                  <div className="h-4 bg-gray-100 w-3/4 mb-3" />
                  <div className="h-3 bg-gray-100 w-full mb-2" />
                  <div className="h-3 bg-gray-100 w-5/6" />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── Offres d'emploi 2 (iframe Odoo) ── */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-[98%] mx-auto px-2 sm:px-4 lg:px-6 mb-8">
          <SectionLabel title="Offres d'emploi — Portail RH" size="small" variant="overline" />
        </div>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="border border-neutral-200 border-l-4 border-l-primary bg-white overflow-hidden"
          >
            <iframe
              src="https://sar-sirh-feature-sar-recipe-28977020.dev.odoo.com/fr/jobs"
              title="Offres d'emploi SAR"
              className="w-full bg-white"
              style={{ height: "780px", border: "none", backgroundColor: "#ffffff" }}
              allow="fullscreen"
            />
          </motion.div>
        </div>
      </section>

      {/* ── Candidature / Stage ── */}
      <section className="pt-8 pb-24 bg-white relative overflow-hidden" ref={ref2}>
        <div className="max-w-[98%] mx-auto px-2 sm:px-4 lg:px-6">
          <SectionLabel title="Déposer une candidature" size="small" variant="overline" />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView2 ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="border border-neutral-200 border-l-4 border-l-primary bg-white">

              {/* En-tête */}
              <div className="px-5 sm:px-7 pt-6 pb-5 border-b border-neutral-200">
                <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">Candidature spontanée &amp; Stage</p>
                <div className="h-0.5 w-10 bg-primary/70 mt-1 mb-3" aria-hidden />
                <p className="text-sm text-gray-600 leading-relaxed max-w-2xl">
                  Remplissez ce formulaire pour soumettre votre <span className="font-semibold text-gray-900">demande de stage</span> ou votre <span className="font-semibold text-gray-900">candidature spontanée</span> auprès de la SAR. Joignez votre CV au format PDF.
                </p>
              </div>

              <div className="px-5 sm:px-7 py-6">

                {/* Succès */}
                {submitSuccess ? (
                  <div className="border border-emerald-200 border-l-4 border-l-emerald-500 bg-emerald-50 p-8 text-center space-y-3">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center bg-emerald-600 text-white text-xl font-bold">✓</div>
                    <h3 className="text-base font-semibold text-emerald-900">Candidature envoyée avec succès !</h3>
                    <p className="text-sm text-emerald-700">Notre équipe RH vous contactera prochainement.</p>
                    <Button variant="outline" className="!rounded-none mt-2" onClick={() => setSubmitSuccess(false)}>
                      Nouvelle candidature
                    </Button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-5 [&_input]:!rounded-none [&_input]:placeholder:text-gray-300"
                  >

                    {/* Erreurs */}
                    {Object.keys(fieldErrors).length > 0 && (
                      <div ref={errorsRef} className="p-4 bg-red-50 border-l-4 border-red-500" role="alert">
                        <p className="text-sm font-bold text-red-800 mb-2">Veuillez corriger les erreurs suivantes :</p>
                        <ul className="list-decimal list-inside space-y-1">
                          {Object.values(fieldErrors).map((e, i) => (
                            <li key={i} className="text-sm text-red-700 font-medium">{e}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Identité */}
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-1">Identité</p>
                      <div className="h-0.5 w-10 bg-primary/70 mb-3" aria-hidden />
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium mb-1.5">Prénom <span className="text-red-500">*</span></label>
                          <Input value={prenom} onChange={e => { setPrenom(e.target.value); setFieldErrors(p => ({ ...p, prenom: "" })) }}
                            placeholder="Votre prénom" className={fieldErrors.prenom ? "border-red-400 bg-red-50" : ""} />
                          {fieldErrors.prenom && <p className="text-xs text-red-600 mt-1 font-medium">{fieldErrors.prenom}</p>}
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1.5">Nom <span className="text-red-500">*</span></label>
                          <Input value={nom} onChange={e => { setNom(e.target.value); setFieldErrors(p => ({ ...p, nom: "" })) }}
                            placeholder="Votre nom de famille" className={fieldErrors.nom ? "border-red-400 bg-red-50" : ""} />
                          {fieldErrors.nom && <p className="text-xs text-red-600 mt-1 font-medium">{fieldErrors.nom}</p>}
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1.5">E-mail <span className="text-red-500">*</span></label>
                          <Input type="email" value={email} onChange={e => { setEmail(e.target.value); setFieldErrors(p => ({ ...p, email: "" })) }}
                            placeholder="votre@email.com" className={fieldErrors.email ? "border-red-400 bg-red-50" : ""} />
                          {fieldErrors.email && <p className="text-xs text-red-600 mt-1 font-medium">{fieldErrors.email}</p>}
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1.5">Téléphone <span className="text-red-500">*</span></label>
                          <Input type="tel" value={telephone} onChange={e => { setTelephone(e.target.value); setFieldErrors(p => ({ ...p, telephone: "" })) }}
                            placeholder="+221 77 000 00 00" className={fieldErrors.telephone ? "border-red-400 bg-red-50" : ""} />
                          {fieldErrors.telephone && <p className="text-xs text-red-600 mt-1 font-medium">{fieldErrors.telephone}</p>}
                        </div>
                      </div>
                    </div>

                    {/* Candidature */}
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-1">Type de candidature</p>
                      <div className="h-0.5 w-10 bg-primary/70 mb-3" aria-hidden />
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium mb-1.5">Type d'emploi <span className="text-red-500">*</span></label>
                          <select value={typeEmploi} onChange={e => setTypeEmploi(e.target.value)} className={selectClass}>
                            {TYPE_EMPLOI.map(t => <option key={t} value={t}>{t}</option>)}
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1.5">Profil <span className="text-red-500">*</span></label>
                          <select value={profil} onChange={e => setProfil(e.target.value)} className={selectClass}>
                            {PROFILS.map(p => <option key={p} value={p}>{p}</option>)}
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-1">Message</p>
                      <div className="h-0.5 w-10 bg-primary/70 mb-3" aria-hidden />
                      <label className="block text-sm font-medium mb-1.5">Lettre de motivation / Message <span className="text-red-500">*</span></label>
                      <textarea
                        value={message}
                        onChange={e => { setMessage(e.target.value); setFieldErrors(p => ({ ...p, message: "" })) }}
                        placeholder="Présentez-vous brièvement et expliquez votre motivation…"
                        rows={5}
                        className={`${textareaClass} ${fieldErrors.message ? "border-red-400 bg-red-50" : ""}`}
                      />
                      {fieldErrors.message && <p className="text-xs text-red-600 mt-1 font-medium">{fieldErrors.message}</p>}
                    </div>

                    {/* CV */}
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-1">Documents</p>
                      <div className="h-0.5 w-10 bg-primary/70 mb-3" aria-hidden />
                      <label className="block text-sm font-medium mb-1.5">
                        CV <span className="text-red-500">*</span>
                        <span className="text-xs font-normal text-gray-400 ml-2">PDF, DOC — max 10 Mo</span>
                      </label>
                      <div className={`flex flex-col sm:flex-row sm:items-center gap-3 p-3 border transition-colors ${
                        cvFile       ? "border-primary/40 bg-primary/5"
                        : fieldErrors.cv ? "border-red-400 bg-red-50"
                        :                  "border-gray-200 bg-gray-50/50"
                      }`}>
                        <div className="flex-1 min-w-0">
                          {cvFile ? (
                            <p className="text-sm text-primary font-medium truncate">
                              {cvFile.name} — {(cvFile.size / 1024 / 1024).toFixed(2)} Mo
                            </p>
                          ) : (
                            <p className="text-sm text-gray-400">Aucun fichier sélectionné</p>
                          )}
                          {!cvFile && fieldErrors.cv && <p className="text-xs text-red-600 mt-0.5 font-medium">{fieldErrors.cv}</p>}
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <label className="cursor-pointer">
                            <input
                              type="file"
                              accept=".pdf,.doc,.docx"
                              className="hidden"
                              onChange={e => { setCvFile(e.target.files?.[0] ?? null); setFieldErrors(p => ({ ...p, cv: "" })) }}
                            />
                            <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border transition-colors ${
                              cvFile ? "border-primary text-primary hover:bg-primary/10" : "border-gray-300 text-gray-600 hover:bg-gray-100"
                            }`}>
                              {cvFile ? "Remplacer" : "Choisir un fichier"}
                            </span>
                          </label>
                          {cvFile && (
                            <button type="button" onClick={() => setCvFile(null)} className="text-red-400 hover:text-red-600 transition-colors">
                              <Trash2 size={14} />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Erreur soumission */}
                    {submitError && (
                      <div className="border-l-4 border-l-red-500 bg-red-50 px-4 py-3 text-sm text-red-700">
                        {submitError}
                      </div>
                    )}

                    {/* Actions */}
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <p className="text-xs text-gray-400">* Champs obligatoires</p>
                      <Button
                        type="submit"
                        disabled={submitting}
                        className="!rounded-none bg-accent hover:bg-accent/90 text-white font-semibold px-8 disabled:opacity-60"
                      >
                        {submitting ? "Envoi en cours…" : "Envoyer la candidature"}
                      </Button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
