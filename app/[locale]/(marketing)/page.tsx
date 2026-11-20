import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';

import { Button } from '@/components/ui';
import { ExternalLink } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Home',
};

export default async function HomePage() {
  const t = await getTranslations();
  return (
    <section className="flex h-full flex-col items-center justify-center text-center px-4">
      <h1 className="text-5xl font-bold text-foreground mb-4">
        {t('common.site_title')}
      </h1>
      <p className="text-lg text-muted-foreground max-w-md mb-10">
        {t('common.site_description')}
      </p>
      <Button
        href="/design-system"
        variant="outline"
        rightIcon={<ExternalLink size={18} />}
        target="_blank"
      >
        {t('home.design_system_cta')}
      </Button>
    </section>
  );
}
