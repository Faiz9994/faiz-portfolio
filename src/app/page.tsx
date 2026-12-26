import Hero from "@/components/Hero";
import FeaturedProjects from "@/components/FeaturedProjects";
import About from "@/components/About";
import TechStack from "@/components/TechStack";
import Experience from "@/components/Experience";
import Terminal from "@/components/Terminal";

export default function Home() {
  return (
    <main>
      <Hero />
      <FeaturedProjects />
      <About />
      <TechStack />
      <Experience />
      <Terminal />
    </main>
  );
}