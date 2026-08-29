import { LegalDocument } from '@/components/legal/LegalDocument';
import { cookies } from '@/content/legal';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: cookies.title,
  description: cookies.perex,
  path: '/cookies',
});

export default function Page() {
  return <LegalDocument doc={cookies} />;
}
