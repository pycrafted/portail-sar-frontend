"use client"

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useToast } from '@/components/ui/use-toast'
import { Loader2, CheckCircle, XCircle, RefreshCw } from 'lucide-react'

interface ConfigStatus {
  configured: boolean
  clientId?: string
  redirectUri?: string
  hasAccessToken?: boolean
  hasOrganizationUrn?: boolean
}

export default function LinkedInAdminPage() {
  const { toast } = useToast()
  const [loading, setLoading] = useState(true)
  const [syncing, setSyncing] = useState(false)
  const [configStatus, setConfigStatus] = useState<ConfigStatus | null>(null)
  
  const [clientId, setClientId] = useState('')
  const [clientSecret, setClientSecret] = useState('')
  const [redirectUri, setRedirectUri] = useState('')

  useEffect(() => {
    // Utilise le redirect URI configuré dans l'application LinkedIn
    setRedirectUri('http://localhost:8080/callback')
    
    loadConfig()
  }, [])

  async function loadConfig() {
    try {
      const response = await fetch('/api/linkedin/config')
      const data = await response.json()
      setConfigStatus(data)
      
      if (data.configured) {
        setClientId(data.clientId || '')
        setRedirectUri(data.redirectUri || '')
      }
    } catch (error) {
      console.error('Erreur chargement config:', error)
    } finally {
      setLoading(false)
    }
  }

  async function saveConfig() {
    try {
      setLoading(true)
      
      const response = await fetch('/api/linkedin/config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clientId,
          clientSecret,
          redirectUri
        })
      })
      
      const data = await response.json()
      
      if (data.success) {
        toast({
          title: 'Configuration sauvegardée',
          description: 'La configuration LinkedIn a été enregistrée avec succès.',
        })
        await loadConfig()
      } else {
        throw new Error(data.message)
      }
    } catch (error) {
      toast({
        title: 'Erreur',
        description: error instanceof Error ? error.message : 'Erreur lors de la sauvegarde',
        variant: 'destructive'
      })
    } finally {
      setLoading(false)
    }
  }

  async function startOAuth() {
    // Affiche les instructions pour utiliser le script
    toast({
      title: 'Configuration requise',
      description: 'Pour autoriser LinkedIn, veuillez utiliser le script de configuration. Ouvrez un terminal et exécutez: npm run setup-linkedin',
    })
  }

  async function syncNow() {
    try {
      setSyncing(true)
      
      const response = await fetch('/api/linkedin/sync', {
        method: 'POST'
      })
      
      const data = await response.json()
      
      if (data.success) {
        toast({
          title: 'Synchronisation réussie',
          description: `${data.count} posts LinkedIn ont été synchronisés.`,
        })
      } else {
        throw new Error(data.message)
      }
    } catch (error) {
      toast({
        title: 'Erreur',
        description: error instanceof Error ? error.message : 'Erreur lors de la synchronisation',
        variant: 'destructive'
      })
    } finally {
      setSyncing(false)
    }
  }

  if (loading && !configStatus) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  const isFullyConfigured = configStatus?.hasAccessToken && configStatus?.hasOrganizationUrn

  return (
    <main className="pt-20 pb-16 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Configuration LinkedIn</h1>
          <p className="mt-2 text-gray-600">
            Configurez la synchronisation automatique des actualités LinkedIn
          </p>
        </div>

        {/* Statut de la configuration */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Statut de la configuration</CardTitle>
            <CardDescription>État actuel de la synchronisation LinkedIn</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Configuration de base</span>
              {configStatus?.configured ? (
                <CheckCircle className="h-5 w-5 text-green-600" />
              ) : (
                <XCircle className="h-5 w-5 text-red-600" />
              )}
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Token d'accès</span>
              {configStatus?.hasAccessToken ? (
                <CheckCircle className="h-5 w-5 text-green-600" />
              ) : (
                <XCircle className="h-5 w-5 text-red-600" />
              )}
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Organisation LinkedIn</span>
              {configStatus?.hasOrganizationUrn ? (
                <CheckCircle className="h-5 w-5 text-green-600" />
              ) : (
                <XCircle className="h-5 w-5 text-red-600" />
              )}
            </div>
            
            {isFullyConfigured && (
              <div className="pt-4 border-t">
                <Button 
                  onClick={syncNow} 
                  disabled={syncing}
                  className="w-full"
                >
                  {syncing ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Synchronisation en cours...
                    </>
                  ) : (
                    <>
                      <RefreshCw className="mr-2 h-4 w-4" />
                      Synchroniser maintenant
                    </>
                  )}
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Configuration */}
        <Card>
          <CardHeader>
            <CardTitle>Paramètres LinkedIn</CardTitle>
            <CardDescription>
              Configurez les informations d'authentification LinkedIn
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="clientId">Client ID</Label>
              <Input
                id="clientId"
                value={clientId}
                onChange={(e) => setClientId(e.target.value)}
                placeholder="Votre Client ID LinkedIn"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="clientSecret">Client Secret</Label>
              <Input
                id="clientSecret"
                type="password"
                value={clientSecret}
                onChange={(e) => setClientSecret(e.target.value)}
                placeholder="Votre Client Secret LinkedIn"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="redirectUri">Redirect URI</Label>
              <Input
                id="redirectUri"
                value={redirectUri}
                onChange={(e) => setRedirectUri(e.target.value)}
                placeholder="http://localhost:3000/api/linkedin/oauth/callback"
                disabled
              />
              <p className="text-xs text-gray-500">
                Assurez-vous que cette URL est configurée dans votre application LinkedIn
              </p>
            </div>

            <div className="space-y-4 pt-4">
              <Button onClick={saveConfig} disabled={loading} className="w-full">
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Sauvegarde...
                  </>
                ) : (
                  'Sauvegarder la configuration'
                )}
              </Button>
              
              {configStatus?.configured && !configStatus?.hasAccessToken && (
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <h4 className="font-semibold text-blue-900 mb-2">Prochaine étape : Autoriser LinkedIn</h4>
                  <p className="text-sm text-blue-800 mb-3">
                    Pour autoriser l'accès à votre page LinkedIn, ouvrez un terminal et exécutez :
                  </p>
                  <code className="block bg-blue-900 text-blue-100 p-3 rounded text-sm">
                    npm run setup-linkedin
                  </code>
                  <p className="text-sm text-blue-700 mt-3">
                    Le script va ouvrir votre navigateur et vous guider à travers le processus d'autorisation.
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Instructions */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Instructions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-gray-600">
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">1. Créer une application LinkedIn</h3>
              <p>Rendez-vous sur le <a href="https://www.linkedin.com/developers/apps" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">LinkedIn Developer Portal</a> et créez une nouvelle application.</p>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">2. Configurer les permissions</h3>
              <p>Assurez-vous que votre application dispose des permissions suivantes :</p>
              <ul className="list-disc list-inside mt-1 ml-4">
                <li>r_organization_social</li>
                <li>r_organization_admin</li>
                <li>rw_organization_admin</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">3. Ajouter l'URL de redirection</h3>
              <p>Dans les paramètres de votre application LinkedIn, ajoutez cette URL de redirection :</p>
              <code className="block bg-gray-100 px-3 py-2 rounded mt-2 text-sm">http://localhost:8080/callback</code>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">4. Autoriser l'accès</h3>
              <p>Après avoir sauvegardé la configuration ci-dessus, ouvrez un terminal et exécutez :</p>
              <code className="block bg-gray-900 text-gray-100 px-3 py-2 rounded mt-2 text-sm">npm run setup-linkedin</code>
              <p className="mt-2 text-xs text-gray-600">Le script va gérer l'autorisation OAuth automatiquement.</p>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">5. Synchronisation automatique</h3>
              <p>Une fois configuré, les actualités LinkedIn seront automatiquement synchronisées chaque minuit à 00:00.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
