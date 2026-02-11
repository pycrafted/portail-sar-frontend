import { NextRequest, NextResponse } from 'next/server'
import { saveLinkedInConfig, loadLinkedInConfig } from '@/lib/linkedin-sync'

export const dynamic = 'force-dynamic'

// GET - Récupère la configuration actuelle (sans le secret)
export async function GET() {
  try {
    const config = await loadLinkedInConfig()
    
    if (!config) {
      return NextResponse.json({
        configured: false,
        message: 'Aucune configuration LinkedIn trouvée'
      })
    }
    
    return NextResponse.json({
      configured: true,
      clientId: config.clientId,
      redirectUri: config.redirectUri,
      hasAccessToken: !!config.accessToken,
      hasOrganizationUrn: !!config.organizationUrn
    })
  } catch (error) {
    return NextResponse.json({
      configured: false,
      error: error instanceof Error ? error.message : 'Erreur inconnue'
    }, { status: 500 })
  }
}

// POST - Sauvegarde la configuration LinkedIn
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    const { clientId, clientSecret, redirectUri, accessToken, organizationUrn } = body
    
    if (!clientId || !clientSecret || !redirectUri) {
      return NextResponse.json({
        success: false,
        message: 'clientId, clientSecret et redirectUri sont requis'
      }, { status: 400 })
    }
    
    await saveLinkedInConfig({
      clientId,
      clientSecret,
      redirectUri,
      accessToken,
      organizationUrn
    })
    
    return NextResponse.json({
      success: true,
      message: 'Configuration LinkedIn sauvegardée'
    })
  } catch (error) {
    return NextResponse.json({
      success: false,
      message: error instanceof Error ? error.message : 'Erreur inconnue'
    }, { status: 500 })
  }
}
