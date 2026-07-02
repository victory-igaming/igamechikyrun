import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import GameSection from "@/components/GameSection";
import GamePhoneSlider from "@/components/GamePhoneSlider";
import TrustPartners from "@/components/TrustPartners";
import ReviewsSection from "@/components/ReviewsSection";
import RatingFooter from "@/components/RatingFooter";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#202020] text-white">
      <div className="mx-auto min-h-screen w-full max-w-[630px] bg-[#210000] shadow-2xl shadow-black/70">
        <Header />
        <HeroSection />
        <GameSection />
        <GamePhoneSlider />
        <TrustPartners />
        <ReviewsSection />
        <RatingFooter />
      </div>
    </main>
  );
}