import { redirect } from 'next/navigation';
import { locales } from '@/i18n';

export default function RootPage() {
  const defaultLocale = locales[0];
  const redirectPath = `/${defaultLocale}`;
  
  console.log('========================================');
  console.log('[RootPage] ===== ROOT PAGE RENDERED =====');
  console.log('[RootPage] Available locales:', locales);
  console.log('[RootPage] Default locale:', defaultLocale);
  console.log('[RootPage] Redirect path:', redirectPath);
  console.log('[RootPage] ========================================');
  
  // Rediriger vers la locale par défaut
  redirect(redirectPath);
}
