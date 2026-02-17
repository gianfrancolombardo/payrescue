import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import MediaSection from "@/components/landing/MediaSection";
import SocialProof from "@/components/landing/SocialProof";
import Benefits from "@/components/landing/Benefits";
import ProblemSolution from "@/components/landing/ProblemSolution";
import Testimonials from "@/components/landing/Testimonials";
import FAQ from "@/components/landing/FAQ";
import Waitlist from "@/components/landing/Waitlist";
import Footer from "@/components/landing/Footer";

export default function Home() {
  return (
    <div className="min-h-screen font-sans">
      <Header />
      <main>
        <Hero />
        <MediaSection />
        <SocialProof />
        <Benefits />
        <ProblemSolution />
        <Testimonials />
        <FAQ />
        <Waitlist />
      </main>
      <Footer />
    </div>
  );
}
