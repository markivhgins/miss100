import Image from "next/image";
import dynamic from "next/dynamic";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutUs";

// PERFORMANCE: Dynamic imports ensure these only load when needed
const DoctorSection = dynamic(() => import("@/components/DoctorCard"), { ssr: true });

// Proto Device dynamically loaded 
const ProtoDevice = dynamic(() => import('../components/ProtoDevice'), {
  loading: () => (
    <div className="min-h-screen flex items-center justify-center text-emerald-600 font-bold animate-pulse">
      Loading Mission 100 Tech...
    </div>
  )
  // ssr: false has been removed
});

const Heart = dynamic(() => import("@/components/Heart"));
const Stress = dynamic(() => import("@/components/Stress"));
const BoneTesting = dynamic(() => import("@/components/Bone-testing"));
const Happiness = dynamic(() => import("@/components/Happiness"));
const MentalHealthSection = dynamic(() => import("@/components/Mental-Health"));
const PersonalitySection = dynamic(() => import("@/components/Personality"));
const AntiAgingSection = dynamic(() => import("@/components/Anti-Aging"));
const SugarSection = dynamic(() => import("@/components/Sugar-Management"));
const VitaminsSection = dynamic(() => import("@/components/Vitamin-Minerals"));
const AyurvedaSection = dynamic(() => import("@/components/Yoga-Ayurveda"));
const CorporateWellnessSection = dynamic(() => import("@/components/CorporateWellnessPreview"), { ssr: true });
const Brochure = dynamic(() => import("@/components/Brochure"));
const QueryForm = dynamic(() => import("@/components/QueryForm"));
const Faq = dynamic(() => import("@/components/Faq"));

export default function Home() {
  return (
    <>
      <HeroSection />

      <AboutSection />
      <DoctorSection />
      <ProtoDevice />
      <Heart />
      <Stress />
      <BoneTesting />
      <Happiness />
      <MentalHealthSection />
      <PersonalitySection />
      <AntiAgingSection />
      <SugarSection />
      <VitaminsSection />
      <AyurvedaSection />
      <CorporateWellnessSection />
      <Brochure /> 
      <QueryForm />
      <Faq />

    </>
  );
}