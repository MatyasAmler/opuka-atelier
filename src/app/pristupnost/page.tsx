import { LegalDocument } from '@/components/legal/LegalDocument';
import { accessibility } from '@/content/legal';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: accessibility.title,
  description: accessibility.perex,
  path: '/pristupnost',
});

export default function Page() {
  return <LegalDocument doc={accessibility} />;
}
