import type { Metadata } from 'next';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import PrivacyEn from '@/components/legal/PrivacyEn';
import PrivacyPt from '@/components/legal/PrivacyPt';
import { alternates, localePath, t, type Locale } from '@/lib/i18n';

export function privacyMetadata(locale: Locale): Metadata {
  const { title, description } = t(locale).privacy;

  return {
    title: { absolute: title },
    description,
    alternates: alternates(locale, '/privacy/'),
    openGraph: { title, description, url: localePath(locale, '/privacy/'), locale: t(locale).ogLocale },
  };
}

export default function PrivacyPage({ locale }: { locale: Locale }) {
  return (
    <>
      <Header locale={locale} />
      {locale === 'en' ? <PrivacyEn /> : <PrivacyPt />}
      <Footer locale={locale} />
    </>
  );
}
