/**
 * Script pour synchroniser manuellement les posts LinkedIn
 * Usage: npm run sync-linkedin
 */

import { syncLinkedInPosts } from '../lib/linkedin-sync'

async function main() {
  console.log('🔄 Synchronisation des posts LinkedIn...\n')
  
  try {
    const result = await syncLinkedInPosts()
    
    if (result.success) {
      console.log(`\n✅ Synchronisation réussie!`)
      console.log(`📊 ${result.count} posts récupérés et sauvegardés`)
    } else {
      console.error(`\n❌ Échec de la synchronisation`)
      console.error(`Erreur: ${result.error}`)
      process.exit(1)
    }
  } catch (error) {
    console.error('\n❌ Erreur:', error)
    process.exit(1)
  }
}

main()
