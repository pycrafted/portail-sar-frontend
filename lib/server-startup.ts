import { startLinkedInCron } from './cron-jobs'

// Initialise les services serveur au démarrage
export function initializeServerServices() {
  if (process.env.NODE_ENV === 'production' || process.env.ENABLE_LINKEDIN_SYNC === 'true') {
    console.log('🚀 Initialisation des services serveur...')
    startLinkedInCron()
  } else {
    console.log('ℹ️ Synchronisation LinkedIn désactivée (définir ENABLE_LINKEDIN_SYNC=true pour activer)')
  }
}
