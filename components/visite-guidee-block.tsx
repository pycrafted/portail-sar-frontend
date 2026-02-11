"use client"

import { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { useTranslations, useLocale } from "next-intl"
import { MessageCircle, ChevronRight } from "lucide-react"

interface QuestionAnswer {
  question: string
  answer: string
}

type Step = "intro" | "answer"

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

function getThreeSuggestions(
  all: QuestionAnswer[],
  answered: Set<number>
): string[] {
  const available = all
    .map((q, i) => ({ q: q.question, i }))
    .filter(({ i }) => !answered.has(i))
  if (available.length === 0) {
    return all.slice(0, 3).map((q) => q.question)
  }
  const shuffled = [...available].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, 3).map(({ q }) => q)
}

export default function VisiteGuideeBlock() {
  const t = useTranslations('visiteGuideeBlock')
  const locale = useLocale()
  const [qaList, setQaList] = useState<QuestionAnswer[]>([])
  const [loading, setLoading] = useState(true)
  const [step, setStep] = useState<Step>("intro")
  const [suggestions, setSuggestions] = useState<string[]>([])
  const [answeredIndices, setAnsweredIndices] = useState<Set<number>>(new Set())
  const [selectedQuestion, setSelectedQuestion] = useState<string | null>(null)
  const [currentAnswer, setCurrentAnswer] = useState<QuestionAnswer | null>(null)
  const [showSuggestionsAfterAnswer, setShowSuggestionsAfterAnswer] = useState(false)

  useEffect(() => {
    fetch(`${API_URL}/api/sar/questions?locale=${locale}`)
      .then((r) => r.json())
      .then((data: QuestionAnswer[]) => {
        setQaList(data)
        if (data.length >= 3) {
          setSuggestions(getThreeSuggestions(data, new Set()))
        }
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [locale])

  const findAnswer = useCallback(
    (questionText: string): QuestionAnswer | null => {
      const exact = qaList.find(
        (q) => q.question.toLowerCase() === questionText.toLowerCase()
      )
      if (exact) return exact
      const lower = questionText.toLowerCase()
      return (
        qaList.find((q) => q.question.toLowerCase().includes(lower)) ||
        qaList.find((q) => lower.includes(q.question.toLowerCase())) ||
        null
      )
    },
    [qaList]
  )

  const getNextSuggestions = useCallback(() => {
    const next = getThreeSuggestions(qaList, answeredIndices)
    setSuggestions(next)
    setShowSuggestionsAfterAnswer(true)
  }, [qaList, answeredIndices])

  const handleSelectQuestion = useCallback(
    (questionText: string) => {
      const qa = findAnswer(questionText)
      const idx = qaList.findIndex((q) => q.question === (qa?.question ?? questionText))
      setSelectedQuestion(questionText)
      setCurrentAnswer(qa ? { question: questionText, answer: qa.answer } : null)
      setStep("answer")
      setShowSuggestionsAfterAnswer(false)
      if (idx >= 0) {
        setAnsweredIndices((prev) => new Set(prev).add(idx))
      }
      setTimeout(() => {
        getNextSuggestions()
      }, 600)
    },
    [findAnswer, qaList, getNextSuggestions]
  )

  const handleBackToIntro = useCallback(() => {
    setStep("intro")
    setSelectedQuestion(null)
    setCurrentAnswer(null)
    setShowSuggestionsAfterAnswer(false)
    setSuggestions(getThreeSuggestions(qaList, answeredIndices))
  }, [qaList, answeredIndices])

  if (loading) {
    return (
      <div className="flex items-center justify-center gap-4 py-12">
        <div className="relative w-20 h-20 rounded-xl overflow-hidden border-2 border-primary/20 flex-shrink-0">
          <Image
            src="/saria-avatar.png"
            alt={t('guideName')}
            fill
            className="object-cover animate-pulse"
          />
        </div>
        <div className="h-8 w-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
        <span className="text-gray-600 text-sm">{t('loading')}</span>
      </div>
    )
  }

  return (
    <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-start">
      {/* Carte Maï */}
      <div className="flex-shrink-0 w-full lg:w-64">
        <div className="bg-white rounded-2xl border-2 border-accent shadow-md overflow-hidden">
          <div className="aspect-square relative bg-gradient-to-b from-primary/5 to-white">
            <Image
              src="/saria-avatar.png"
              alt={t('avatarAlt')}
              fill
              className="object-cover object-top"
              sizes="(max-width: 1024px) 100vw, 256px"
            />
          </div>
          <div className="p-3 border-t border-gray-100">
            <p className="font-semibold text-gray-900">{t('guideName')}</p>
            <p className="text-xs text-gray-500">{t('guideRole')}</p>
          </div>
        </div>
      </div>

      {/* Zone questions / réponses */}
      <div className="flex-1 min-w-0 space-y-5">
        <AnimatePresence mode="wait">
          {step === "intro" && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="space-y-5"
            >
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 sm:p-5">
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed whitespace-pre-wrap">
                  {t('introMessage')}
                </p>
              </div>
              <div className="space-y-3">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  {t('chooseQuestion')}
                </p>
                <div className="grid gap-2">
                  {suggestions.map((q, i) => (
                    <motion.button
                      key={`${q}-${i}`}
                      initial={{ opacity: 0, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + i * 0.06 }}
                      whileHover={{ scale: 1.01, x: 4 }}
                      whileTap={{ scale: 0.99 }}
                      onClick={() => handleSelectQuestion(q)}
                      className="group flex items-start gap-2 text-left w-full p-3 sm:p-4 rounded-xl bg-white border-2 border-gray-200 hover:border-primary/40 hover:shadow-md transition-all duration-200"
                    >
                      <span className="flex-shrink-0 w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center mt-0.5">
                        <MessageCircle className="w-3.5 h-3.5" />
                      </span>
                      <span className="flex-1 text-gray-800 font-medium text-sm leading-snug">
                        {q}
                      </span>
                      <ChevronRight className="flex-shrink-0 w-4 h-4 text-gray-400 group-hover:text-primary transition-colors" />
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {step === "answer" && (
            <motion.div
              key="answer"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              <div className="bg-white rounded-xl border border-gray-200 shadow-md overflow-hidden">
                <div className="px-3 py-2.5 bg-primary/5 border-b border-gray-100">
                  <p className="text-sm font-semibold text-gray-800 line-clamp-2">
                    {selectedQuestion}
                  </p>
                </div>
                <div className="p-4 sm:p-5">
                  {currentAnswer ? (
                    <p className="text-gray-700 text-sm sm:text-base leading-relaxed whitespace-pre-wrap">
                      {currentAnswer.answer}
                    </p>
                  ) : (
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {t('noAnswerFound')}
                    </p>
                  )}
                </div>
              </div>

              {showSuggestionsAfterAnswer && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-3"
                >
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    {t('otherQuestion')}
                  </p>
                  <div className="grid gap-2">
                    {suggestions.map((q, i) => (
                      <motion.button
                        key={`next-${q}-${i}`}
                        initial={{ opacity: 0, x: 8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.06 }}
                        whileHover={{ scale: 1.01, x: 4 }}
                        whileTap={{ scale: 0.99 }}
                        onClick={() => handleSelectQuestion(q)}
                        className="group flex items-start gap-2 text-left w-full p-3 sm:p-4 rounded-xl bg-white border-2 border-gray-200 hover:border-primary/40 hover:shadow-md transition-all duration-200"
                      >
                        <span className="flex-shrink-0 w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center mt-0.5">
                          <MessageCircle className="w-3.5 h-3.5" />
                        </span>
                        <span className="flex-1 text-gray-800 font-medium text-sm leading-snug">
                          {q}
                        </span>
                        <ChevronRight className="flex-shrink-0 w-4 h-4 text-gray-400 group-hover:text-primary transition-colors" />
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {step === "answer" && (
          <button
            onClick={handleBackToIntro}
            className="text-sm text-gray-500 hover:text-primary transition-colors"
          >
            {t('backToIntro')}
          </button>
        )}
      </div>
    </div>
  )
}
