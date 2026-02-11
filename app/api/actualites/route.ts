import { NextRequest, NextResponse } from 'next/server'
import { loadLinkedInPosts } from '@/lib/linkedin-sync'

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  try {
    const posts = await loadLinkedInPosts()
    
    // Trie par date décroissante
    const sortedPosts = posts.sort((a, b) => {
      return new Date(b.dateIso).getTime() - new Date(a.dateIso).getTime()
    })
    
    // Formate pour l'API
    const formatted = sortedPosts.map(post => ({
      id: post.id.replace(/[^0-9]/g, '').slice(0, 10) || Math.random().toString(),
      title: post.title,
      title_en: post.titleEn,
      content: post.content,
      content_en: post.contentEn,
      date: post.date,
      date_iso: post.dateIso,
      image: post.image,
      linkedin_url: post.linkedInUrl
    }))
    
    return NextResponse.json(formatted)
  } catch (error) {
    console.error('Erreur chargement actualités:', error)
    return NextResponse.json([], { status: 200 })
  }
}
