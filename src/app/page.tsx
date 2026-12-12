import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Education } from "@/components/Education";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Journey } from "@/components/Journey";
import { Navbar } from "@/components/Navbar";
import { Presence } from "@/components/Presence";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";

// Re-generate at most once an hour so the GitHub numbers stay fresh.
export const revalidate = 3600;

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <Projects />
        <About />
        <Skills />
        <Presence />
        <Education />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
