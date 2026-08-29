import { LegalDocument } from '@/components/legal/LegalDocument';
import { terms } from '@/content/legal';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: terms.title,
  description: terms.perex,
  path: '/podminky-uziti',
});

export default function Page() {
  return <LegalDocument doc={terms} />;
}
