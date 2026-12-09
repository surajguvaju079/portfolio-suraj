import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Link from "next/link";
import { FileText } from "lucide-react";

export default function Home() {
  return (
    <>
      <Hero />
      <Projects />
      <About />
      <Experience />
      <section className="cv-banner wrap" aria-labelledby="cv-heading">
        <div className="cv-banner-icon">
          <FileText size={30} strokeWidth={1.4} />
        </div>
        <div>
          <p className="eyebrow">For your hiring desk</p>
          <h2 id="cv-heading">The right CV for the role.</h2>
          <p>
            App development, backend, full-stack, or DevOps. Four focused
            versions of my experience, ready to download.
          </p>
        </div>
        <Link className="button button-light" href="/cv">
          Explore CVs
        </Link>
      </section>
      <Contact />
    </>
  );
}
