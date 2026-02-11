import { NextRequest, NextResponse } from 'next/server'
import { saveLinkedInConfig, loadLinkedInConfig } from '@/lib/linkedin-sync'

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const code = searchParams.get('code')
  const state = searchParams.get('state')
  
  if (!code) {
    return NextResponse.json({
      success: false,
      message: 'Code d\'autorisation manquant'
    }, { status: 400 })
  }
  
  try {
    const config = await loadLinkedInConfig()
    
    if (!config) {
      return NextResponse.json({
        success: false,
        message: 'Configuration LinkedIn non trouvée'
      }, { status: 400 })
    }
    
    // Échange le code contre un token d'accès
    const tokenResponse = await fetch('https://www.linkedin.com/oauth/v2/accessToken', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        grant_type: 'authorization_code',
        code,
        redirect_uri: config.redirectUri,
        client_id: config.clientId,
        client_secret: config.clientSecret
      })
    })
    
    if (!tokenResponse.ok) {
      throw new Error('Échec de l\'obtention du token')
    }
    
    const tokenData = await tokenResponse.json()
    const accessToken = tokenData.access_token
    
    // Récupère l'organisation
    const orgResponse = await fetch('https://api.linkedin.com/v2/organizationalEntityAcls?q=roleAssignee', {
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'X-Restli-Protocol-Version': '2.0.0'
      }
    })
    
    if (!orgResponse.ok) {
      throw new Error('Échec de la récupération de l\'organisation')
    }
    
    const orgData = await orgResponse.json()
    const organizationUrn = orgData.elements?.[0]?.organizationalTarget
    
    if (!organizationUrn) {
      throw new Error('Aucune organisation trouvée')
    }
    
    // Sauvegarde la configuration complète
    await saveLinkedInConfig({
      ...config,
      accessToken,
      organizationUrn
    })
    
    // Redirige vers la page d'admin avec succès
    return NextResponse.redirect(new URL('/admin/linkedin?success=true', request.url))
    
  } catch (error) {
    console.error('Erreur OAuth:', error)
    return NextResponse.redirect(new URL('/admin/linkedin?error=true', request.url))
  }
}
