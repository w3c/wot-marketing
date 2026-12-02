import { PageLayout } from '../_components/PageLayout';
import { WoTInANutshell } from '../_components/home-page-sections/WoTInANutshell';
import { Members } from '../_components/home-page-sections/Members';
import { Liaisons } from '../_components/home-page-sections/Liaisons';
import { WhyJoin } from '../_components/home-page-sections/WhyJoin';
import { RecentActivities } from '../_components/home-page-sections/RecentActivities';
import { UseCases } from '../_components/home-page-sections/UseCases';
import { MastodonFeed } from '../_components/home-page-sections/MastodonFeed';
import { FeaturedUpdate } from '../_components/home-page-sections/FeaturedUpdate';
import { getI18n } from '@/lib/i18n/dictionaries';

export default async function HomePage({ params }: PageProps<'/[lang]'>) {
  const { lang, dict } = await getI18n(params);
  return (
    <PageLayout title={dict.home.title} subtitle={dict.home.subtitle}>
      <FeaturedUpdate dict={dict} />
      <WoTInANutshell dict={dict} />
      <UseCases />
      <Members />
      <Liaisons dict={dict} />
      <WhyJoin dict={dict} />
      <RecentActivities dict={dict} lang={lang} />
      <MastodonFeed />
    </PageLayout>
  );
}
