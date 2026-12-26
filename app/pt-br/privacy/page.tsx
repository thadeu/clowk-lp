import PrivacyPage, { privacyMetadata } from '@/components/pages/PrivacyPage';

export const metadata = privacyMetadata('pt-br');

export default function Page() {
  return <PrivacyPage locale="pt-br" />;
}
