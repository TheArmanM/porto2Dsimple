import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { FocusAreas } from "@/components/FocusAreas";
import { Skills } from "@/components/Skills";
import { ProjectIndex } from "@/components/ProjectIndex";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <FocusAreas />
      <ProjectIndex />
      <Contact />
    </>
  );
}
