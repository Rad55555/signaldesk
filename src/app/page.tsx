import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import DashboardPreview from "@/components/dashboard/DashboardPreview";

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-clip">
      <div className="bg-gradient-to-b from-sky-300 via-sky-200 to-slate-50">
        <Navbar />
        <HeroSection />
        <div className="relative z-20 mx-auto -mt-14 w-full max-w-7xl px-4 pb-16 sm:-mt-24 sm:px-8 sm:pb-24">
          <DashboardPreview />
        </div>
      </div>
    </main>
  );
}
