// Ce fichier est appelé une seule fois au démarrage du serveur Next.js
// Voir: https://nextjs.org/docs/app/building-your-application/optimizing/instrumentation

export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    const { initializeServerServices } = await import('./lib/server-startup')
    initializeServerServices()
  }
}
