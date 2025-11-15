import CustomerReviews from '@/components/landing/customer-reviews';
import EspeciallyForYou from '@/components/landing/especially-for-you';
import HeroSection from '@/components/landing/hero-section';
import ImpactSection from '@/components/landing/impact-section';
import MealSubscriptions from '@/components/landing/meal-subscriptions';

export default function Home() {
  return (
    <>
      <HeroSection />
      <EspeciallyForYou />
      <MealSubscriptions />
      <CustomerReviews />
      <ImpactSection />
    </>
  );
}
