import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ProjectsSection from "@/components/ProjectsSection";
import ContactSection from "@/components/ContactSection";

const Index = () => {
  return (
    <main className="min-h-screen relative overflow-hidden">
      {/* Professional Deep Blue Background */}
      <div className="fixed inset-0 z-0">
        {/* Base deep navy */}
        <div className="absolute inset-0 bg-[#020d1f]" />
        {/* Subtle radial glow top-left */}
        <div className="absolute top-0 left-0 w-[70vw] h-[60vh] bg-[radial-gradient(ellipse_at_top_left,rgba(30,64,175,0.25)_0%,transparent_70%)]" />
        {/* Subtle radial glow bottom-right */}
        <div className="absolute bottom-0 right-0 w-[60vw] h-[50vh] bg-[radial-gradient(ellipse_at_bottom_right,rgba(37,99,235,0.15)_0%,transparent_70%)]" />
      </div>

      <div className="relative z-10 w-full h-full">
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <ContactSection />
        <footer className="relative py-8 text-slate-500 text-center font-body text-sm bg-transparent border-t border-slate-800">
          <p>© 2026 Austina Projects. All rights reserved.</p>
        </footer>
      </div>
    </main>
  );
};

export default Index;
