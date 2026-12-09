import Navbar from "@/components/Navbar";
import GalaxyBackground from "@/components/GalaxyBackground";
import Hero from "@/sections/Hero";
import Profile from "@/sections/Profile";
import Services from "@/sections/Services";
import Experience from "@/sections/Experience";
import WhyMe from "@/sections/WhyMe";
import TechStack from "@/sections/TechStack";
import Projects from "@/sections/Projects";
import CodingProfiles from "@/sections/CodingProfiles";
import Contact from "@/sections/Contact";

export default function Home() {
  return (
    <main id="main" className="relative overflow-x-hidden">
      {/* Full-page galaxy / constellation background */}
      <GalaxyBackground />

      {/* All content sits above the background */}
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <TechStack />
        <Services />
        <Experience />
        <Projects />
        <CodingProfiles />
        <Profile />
        <WhyMe />
        <Contact />
      </div>
    </main>
  );
}
