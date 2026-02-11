/**
 * Service de traduction automatique
 * Utilise l'API Google Translate gratuite
 */

export interface TranslationResult {
  translatedText: string
  success: boolean
  error?: string
}

/**
 * Traduit un texte du français vers l'anglais
 */
export async function translateToEnglish(text: string): Promise<TranslationResult> {
  try {
    if (!text || text.trim().length === 0) {
      return {
        translatedText: text,
        success: true
      }
    }

    // Utiliser l'API Google Translate gratuite
    const url = 'https://translate.googleapis.com/translate_a/single?' + new URLSearchParams({
      client: 'gtx',
      sl: 'fr',
      tl: 'en',
      dt: 't',
      q: text
    })

    const response = await fetch(url)
    
    if (!response.ok) {
      throw new Error(`Erreur API Google Translate: ${response.status}`)
    }

    const data = await response.json()
    
    // L'API retourne un tableau complexe, extraire le texte traduit
    if (data && data[0] && Array.isArray(data[0])) {
      const translatedParts = data[0].map((item: any) => item[0]).filter(Boolean)
      const translatedText = translatedParts.join('')
      
      return {
        translatedText,
        success: true
      }
    }

    throw new Error('Format de réponse inattendu')
  } catch (error) {
    console.error('Erreur de traduction:', error)
    return {
      translatedText: text, // Retourner le texte original en cas d'erreur
      success: false,
      error: error instanceof Error ? error.message : 'Erreur inconnue'
    }
  }
}

/**
 * Traduit plusieurs textes en batch avec délai entre les requêtes
 */
export async function translateBatch(texts: string[], delayMs: number = 100): Promise<TranslationResult[]> {
  const results: TranslationResult[] = []
  
  for (let i = 0; i < texts.length; i++) {
    const result = await translateToEnglish(texts[i])
    results.push(result)
    
    // Afficher la progression
    if ((i + 1) % 10 === 0) {
      console.log(`   Traduction: ${i + 1}/${texts.length} textes...`)
    }
    
    // Délai entre les requêtes pour éviter le rate limiting
    if (i < texts.length - 1) {
      await new Promise(resolve => setTimeout(resolve, delayMs))
    }
  }
  
  return results
}

/**
 * Traduit un post LinkedIn complet (titre + contenu)
 */
export async function translateLinkedInPost(title: string, content: string): Promise<{
  titleEn: string
  contentEn: string
  success: boolean
}> {
  try {
    // Traduire le titre
    const titleResult = await translateToEnglish(title)
    
    // Petit délai entre les deux traductions
    await new Promise(resolve => setTimeout(resolve, 100))
    
    // Traduire le contenu
    const contentResult = await translateToEnglish(content)
    
    return {
      titleEn: titleResult.translatedText,
      contentEn: contentResult.translatedText,
      success: titleResult.success && contentResult.success
    }
  } catch (error) {
    console.error('Erreur traduction post:', error)
    return {
      titleEn: title,
      contentEn: content,
      success: false
    }
  }
}
