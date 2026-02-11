#!/usr/bin/env node

/**
 * Script pour synchroniser manuellement les posts LinkedIn (version JavaScript)
 * Usage: node scripts/sync-linkedin.js
 */

const fs = require('fs').promises;
const path = require('path');

const DATA_FILE = path.join(process.cwd(), 'data', 'linkedin-posts.json');
const CONFIG_FILE = path.join(process.cwd(), 'data', 'linkedin-config.json');
const IMAGES_DIR = path.join(process.cwd(), 'public', 'media', 'linkedin');

// Fonction de traduction vers l'anglais
async function translateToEnglish(text) {
  try {
    if (!text || text.trim().length === 0) {
      return { translatedText: text, success: true };
    }

    const url = 'https://translate.googleapis.com/translate_a/single?' + new URLSearchParams({
      client: 'gtx',
      sl: 'fr',
      tl: 'en',
      dt: 't',
      q: text
    });

    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`Erreur API Google Translate: ${response.status}`);
    }

    const data = await response.json();
    
    if (data && data[0] && Array.isArray(data[0])) {
      const translatedParts = data[0].map(item => item[0]).filter(Boolean);
      const translatedText = translatedParts.join('');
      
      return { translatedText, success: true };
    }

    throw new Error('Format de réponse inattendu');
  } catch (error) {
    console.error('Erreur traduction:', error.message);
    return { translatedText: text, success: false };
  }
}

async function translateLinkedInPost(title, content) {
  try {
    // Traduire le titre
    const titleResult = await translateToEnglish(title);
    
    // Petit délai entre les deux traductions
    await new Promise(resolve => setTimeout(resolve, 100));
    
    // Traduire le contenu
    const contentResult = await translateToEnglish(content);
    
    return {
      titleEn: titleResult.translatedText,
      contentEn: contentResult.translatedText,
      success: titleResult.success && contentResult.success
    };
  } catch (error) {
    return {
      titleEn: title,
      contentEn: content,
      success: false
    };
  }
}

async function ensureDirectories() {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.mkdir(IMAGES_DIR, { recursive: true });
}

async function loadLinkedInConfig() {
  try {
    const data = await fs.readFile(CONFIG_FILE, 'utf-8');
    return JSON.parse(data);
  } catch {
    return null;
  }
}

async function downloadImage(url, filename) {
  try {
    const response = await fetch(url);
    if (!response.ok) return null;

    const buffer = await response.arrayBuffer();
    const filepath = path.join(IMAGES_DIR, filename);
    await fs.writeFile(filepath, Buffer.from(buffer));
    
    return `/media/linkedin/${filename}`;
  } catch (error) {
    console.error('Erreur téléchargement image:', error);
    return null;
  }
}

function extractImageFromPost(post) {
  try {
    const specificContent = post.specificContent || {};
    const shareContent = specificContent['com.linkedin.ugc.ShareContent'] || {};
    const media = shareContent.media || [];
    
    if (media.length === 1) {
      const mediaItem = media[0];
      
      if (mediaItem.status === 'READY') {
        const thumbnails = mediaItem.thumbnails || [];
        if (thumbnails.length > 0) {
          return thumbnails[thumbnails.length - 1].url;
        }
        
        if (mediaItem.originalUrl) {
          return mediaItem.originalUrl;
        }
      }
    }
    
    return null;
  } catch {
    return null;
  }
}

function getMediaType(post) {
  try {
    const specificContent = post.specificContent || {};
    const shareContent = specificContent['com.linkedin.ugc.ShareContent'] || {};
    const media = shareContent.media || [];
    
    if (media.length === 0) return 'none';
    if (media.length > 1) return 'carousel';
    
    const mediaItem = media[0];
    if (mediaItem.media && mediaItem.media.includes('video')) return 'video';
    
    return 'image';
  } catch {
    return 'none';
  }
}

async function fetchLinkedInPosts(accessToken, orgUrn) {
  try {
    await ensureDirectories();
    
    const encodedUrn = encodeURIComponent(orgUrn);
    const allPosts = [];
    let start = 0;
    const count = 100; // LinkedIn permet jusqu'à 100 posts par requête
    let hasMore = true;
    
    console.log('📥 Récupération de tous les posts LinkedIn avec pagination...');
    
    // Récupérer tous les posts avec pagination
    while (hasMore) {
      const url = `https://api.linkedin.com/v2/ugcPosts?q=authors&authors=List(${encodedUrn})&sortBy=LAST_MODIFIED&start=${start}&count=${count}`;
      
      console.log(`   Requête page ${Math.floor(start / count) + 1} (posts ${start} à ${start + count})...`);
      
      const response = await fetch(url, {
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'X-Restli-Protocol-Version': '2.0.0'
        }
      });
      
      if (!response.ok) {
        throw new Error(`Erreur API LinkedIn: ${response.status}`);
      }
      
      const data = await response.json();
      const posts = data.elements || [];
      
      if (posts.length === 0) {
        hasMore = false;
        console.log('   ✅ Tous les posts récupérés!');
      } else {
        allPosts.push(...posts);
        console.log(`   ✓ ${posts.length} posts récupérés (total: ${allPosts.length})`);
        start += count;
        
        // Si on reçoit moins que le count demandé, c'est la dernière page
        if (posts.length < count) {
          hasMore = false;
          console.log('   ✅ Dernière page atteinte!');
        }
      }
    }
    
    console.log(`\n📊 Total: ${allPosts.length} posts à traiter\n`);
    
    const processedPosts = [];
    
    console.log('🔄 Traitement et traduction des posts en anglais...\n');
    
    for (let idx = 0; idx < allPosts.length; idx++) {
      const post = allPosts[idx];
      
      // Afficher la progression tous les 10 posts
      if ((idx + 1) % 10 === 0) {
        console.log(`   Traité et traduit ${idx + 1}/${allPosts.length} posts...`);
      }
      
      try {
        const shareContent = post.specificContent?.['com.linkedin.ugc.ShareContent'];
        const text = shareContent?.shareCommentary?.text || '';
        const postId = post.id;
        const postUrl = `https://www.linkedin.com/feed/update/${postId}`;
        const createdTime = post.created?.time || Date.now();
        const date = new Date(createdTime);
        
        const mediaType = getMediaType(post);
        const hasMedia = mediaType !== 'none';
        
        let imagePath = null;
        
        if (mediaType === 'image') {
          const imageUrl = extractImageFromPost(post);
          if (imageUrl) {
            const filename = `post_${postId.replace(/[^a-zA-Z0-9]/g, '_')}_${Date.now()}.jpg`;
            imagePath = await downloadImage(imageUrl, filename);
          }
        }
        
        if (!imagePath && hasMedia) {
          imagePath = '/media/generique.jpg';
        }
        
        const lines = text.split('\n').filter(l => l.trim());
        const title = lines[0]?.substring(0, 100) || 'Publication LinkedIn';
        
        // Traduction automatique en anglais (si activée)
        let titleEn = title;
        let contentEn = text;
        
        // Vérifier si la traduction est activée dans .env
        const envPath = path.join(process.cwd(), '.env.local');
        try {
          const envContent = await fs.readFile(envPath, 'utf-8');
          const translationEnabled = envContent.includes('ENABLE_AUTO_TRANSLATION=true');
          
          if (translationEnabled) {
            const translation = await translateLinkedInPost(title, text);
            titleEn = translation.titleEn;
            contentEn = translation.contentEn;
          }
        } catch {
          // Si erreur de lecture .env, on traduit quand même par défaut
          const translation = await translateLinkedInPost(title, text);
          titleEn = translation.titleEn;
          contentEn = translation.contentEn;
        }
        
        processedPosts.push({
          id: postId,
          title,
          titleEn,
          content: text,
          contentEn,
          date: date.toLocaleDateString('fr-FR'),
          dateIso: date.toISOString(),
          image: imagePath,
          linkedInUrl: postUrl,
          hasMedia,
          mediaType
        });
      } catch (error) {
        console.error(`Erreur traitement post ${idx}:`, error);
        continue;
      }
    }
    
    await fs.writeFile(DATA_FILE, JSON.stringify(processedPosts, null, 2), 'utf-8');
    
    console.log(`\n✅ ${processedPosts.length} posts LinkedIn synchronisés et sauvegardés!`);
    
    return processedPosts;
  } catch (error) {
    console.error('Erreur récupération posts LinkedIn:', error);
    throw error;
  }
}

async function syncToLaravelBackend(posts) {
  try {
    // Lire l'URL du backend depuis .env
    const envPath = path.join(process.cwd(), '.env.local');
    const envContent = await fs.readFile(envPath, 'utf-8');
    const apiUrlMatch = envContent.match(/NEXT_PUBLIC_API_URL=(.+)/);
    const apiUrl = apiUrlMatch ? apiUrlMatch[1].trim() : 'http://10.113.245.36:8000';
    
    console.log('\n📤 Envoi des posts au backend Laravel...');
    console.log(`   URL: ${apiUrl}/api/actualites/sync-linkedin`);
    
    const response = await fetch(`${apiUrl}/api/actualites/sync-linkedin`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({ posts })
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Erreur backend (${response.status}): ${errorText}`);
    }
    
    const result = await response.json();
    
    console.log(`\n✅ Synchronisation Laravel réussie!`);
    console.log(`   📊 Créés: ${result.stats?.created || 0}`);
    console.log(`   📝 Mis à jour: ${result.stats?.updated || 0}`);
    console.log(`   ⚠️  Erreurs: ${result.stats?.errors || 0}`);
    
    if (result.errors && result.errors.length > 0) {
      console.log('\n⚠️  Détails des erreurs:');
      result.errors.forEach(err => {
        console.log(`   - ${err.post}: ${err.error}`);
      });
    }
    
    return result;
  } catch (error) {
    console.error('\n❌ Erreur synchronisation Laravel:', error.message);
    throw error;
  }
}

async function syncLinkedInPosts() {
  try {
    const config = await loadLinkedInConfig();
    
    if (!config || !config.accessToken || !config.organizationUrn) {
      return {
        success: false,
        count: 0,
        error: 'Configuration LinkedIn manquante'
      };
    }
    
    const posts = await fetchLinkedInPosts(config.accessToken, config.organizationUrn);
    
    // Synchroniser avec le backend Laravel
    try {
      await syncToLaravelBackend(posts);
    } catch (error) {
      console.warn('⚠️  Échec de la synchronisation Laravel, mais les posts sont sauvegardés localement');
      console.warn('   Erreur:', error.message);
    }
    
    return {
      success: true,
      count: posts.length
    };
  } catch (error) {
    return {
      success: false,
      count: 0,
      error: error.message || 'Erreur inconnue'
    };
  }
}

async function main() {
  console.log('🔄 Synchronisation des posts LinkedIn...\n');
  
  try {
    const result = await syncLinkedInPosts();
    
    if (result.success) {
      console.log(`\n✅ Synchronisation réussie!`);
      console.log(`📊 ${result.count} posts récupérés et sauvegardés`);
    } else {
      console.error(`\n❌ Échec de la synchronisation`);
      console.error(`Erreur: ${result.error}`);
      process.exit(1);
    }
  } catch (error) {
    console.error('\n❌ Erreur:', error);
    process.exit(1);
  }
}

main();
