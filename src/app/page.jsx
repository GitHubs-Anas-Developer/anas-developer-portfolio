import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Services } from "@/components/Services";
import { CustomWebDevelopment } from "@/components/CustomWebDevelopment";
import { Projects } from "@/components/Projects";
import { ProjectCaseStudies } from "@/components/ProjectCaseStudies";
import { Experience } from "@/components/Experience";
import { GitHubActivity } from "@/components/GitHubActivity";
import { CareerResume } from "@/components/CareerResume";
import { WhyHireMe } from "@/components/WhyHireMe";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <About />
        <Skills />
        <Services />
        <CustomWebDevelopment />
        <Projects />
        <ProjectCaseStudies />
        <Experience />
        <GitHubActivity />
        <CareerResume />
        <WhyHireMe />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
