import HeroSection from '@/features/landing/components/HeroSection';
import FeatureBentoGrid from '@/features/landing/components/FeatureBentoGrid';
import TrustStats from '@/features/landing/components/TrustStats';
import { MarketsSection } from '@/features/landing/components/MarketsSection';

export default function LandingPage() {
  return (
    <div className="pt-28 md:pt-36">
      <HeroSection />
      <MarketsSection />
      <FeatureBentoGrid />
      <TrustStats />
    </div>
  );
}
