import { NextRequest, NextResponse } from 'next/server'
import { syncLinkedInPosts } from '@/lib/linkedin-sync'

export const dynamic = 'force-dynamic'

export async function POST(request: NextRequest) {
  try {
    const result = await syncLinkedInPosts()
    
    if (result.success) {
      return NextResponse.json({
        success: true,
        message: `${result.count} posts synchronisés avec succès`,
        count: result.count
      })
    } else {
      return NextResponse.json({
        success: false,
        message: result.error || 'Erreur lors de la synchronisation',
        count: 0
      }, { status: 500 })
    }
  } catch (error) {
    return NextResponse.json({
      success: false,
      message: error instanceof Error ? error.message : 'Erreur inconnue',
      count: 0
    }, { status: 500 })
  }
}
