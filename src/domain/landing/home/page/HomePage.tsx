import FeaturesSection from '../components/FeaturesSection';
import GettingStartedSection from '../components/GettingStartedSection';
import HeroSection from '../components/HeroSection';
import LandingFooter from '../components/LandingFooter';
import LandingHeader from '../components/LandingHeader';
import QuestionsSection from '../components/QuestionsSection';
import SecuritySection from '../components/SecuritySection';

const HomePage = () => (
  <div
    className="min-h-screen bg-white text-[#1E2A3F]"
    style={{
      fontFamily:
        "'Plus Jakarta Sans', 'Inter', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif",
    }}
  >
    <LandingHeader />
    <main>
      <HeroSection />
      <FeaturesSection />
      <SecuritySection />
      <GettingStartedSection />
      <QuestionsSection />
    </main>
    <LandingFooter />
  </div>
);

export default HomePage;
