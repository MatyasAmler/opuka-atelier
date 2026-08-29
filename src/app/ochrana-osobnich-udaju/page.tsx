import { LegalDocument } from '@/components/legal/LegalDocument';
import { privacy } from '@/content/legal';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: privacy.title,
  description: privacy.perex,
  path: '/ochrana-osobnich-udaju',
});

export default function Page() {
  return <LegalDocument doc={privacy} />;
}
