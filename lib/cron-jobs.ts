import { syncLinkedInPosts } from './linkedin-sync'

let cronInterval: NodeJS.Timeout | null = null

// Démarre le cron job qui synchronise les posts LinkedIn chaque minuit
export function startLinkedInCron() {
  // Arrête le cron existant s'il y en a un
  if (cronInterval) {
    clearInterval(cronInterval)
  }
  
  // Fonction pour calculer le temps jusqu'à minuit
  function getTimeUntilMidnight() {
    const now = new Date()
    const tomorrow = new Date(now)
    tomorrow.setDate(tomorrow.getDate() + 1)
    tomorrow.setHours(0, 0, 0, 0)
    return tomorrow.getTime() - now.getTime()
  }
  
  // Fonction pour exécuter la synchronisation
  async function runSync() {
    console.log('🕐 Début de la synchronisation LinkedIn automatique...')
    const result = await syncLinkedInPosts()
    
    if (result.success) {
      console.log(`✅ Synchronisation réussie: ${result.count} posts`)
    } else {
      console.error(`❌ Échec de la synchronisation: ${result.error}`)
    }
  }
  
  // Première synchronisation au démarrage
  runSync()
  
  // Programme la première exécution à minuit
  setTimeout(() => {
    runSync()
    
    // Puis programme l'exécution quotidienne
    cronInterval = setInterval(() => {
      runSync()
    }, 24 * 60 * 60 * 1000) // 24 heures
  }, getTimeUntilMidnight())
  
  console.log('✅ Cron job LinkedIn démarré - synchronisation quotidienne à minuit')
}

// Arrête le cron job
export function stopLinkedInCron() {
  if (cronInterval) {
    clearInterval(cronInterval)
    cronInterval = null
    console.log('❌ Cron job LinkedIn arrêté')
  }
}
