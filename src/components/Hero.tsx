import Image from "next/image";
import Link from "next/link";
import { Github, MapPin } from "lucide-react";
import { profile } from "@/lib/portfolio";

export default function Hero() {
  return (
    <section className="hero wrap" aria-labelledby="hero-title">
      <div className="hero-topline">
        <p className="eyebrow">Independent thinking. Practical engineering.</p>
        <span>
          <MapPin size={14} /> Kathmandu, Nepal
        </span>
      </div>
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="hero-intro">Hi, I’m Suraj. I build</p>
          <h1 id="hero-title">
            Software for
            <br />
            the <em>real world.</em>
          </h1>
          <p className="hero-description">
            Mobile apps, the systems behind them, and the work it takes to ship.
            A full-stack engineer who cares about what happens after launch.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="button button-orange">
              Explore my work
            </a>
            <Link href="/cv" className="text-link">
              View my CVs
            </Link>
          </div>
          <div className="hero-current">
            <span className="status-dot" />
            <span>
              Currently building at <strong>Team Bhariya</strong>
            </span>
          </div>
        </div>
        <div
          className="hero-visual"
          aria-label="A preview of my web and mobile projects"
        >
          <div className="visual-top">
            <span className="eyebrow">Across screens. Behind the scenes.</span>
            <span className="visual-cross" aria-hidden="true">
              +
            </span>
          </div>
          <div className="hero-browser">
            <div className="browser-chrome">
              <span />
              <span />
              <span />
              <p>Classora / Teacher workspace</p>
            </div>
            <Image
              src="/projects/classora.webp"
              alt="Classora teacher dashboard, built with React and Express"
              width={1440}
              height={1000}
              priority
              sizes="(max-width: 760px) 85vw, 540px"
            />
          </div>
          <div className="hero-phone">
            <div className="phone-speaker" />
            <Image
              src="/projects/ghosttag.webp"
              alt="GhostTag room interface browser preview"
              width={390}
              height={844}
              priority
              sizes="190px"
            />
          </div>
          <div className="visual-caption">
            <span>Interfaces to infrastructure</span>
            <span>React · Node.js · Mobile</span>
          </div>
        </div>
      </div>
      <div className="hero-bottom">
        <p>
          Built for unreliable networks.
          <br />
          <span>Designed for people using them.</span>
        </p>
        <div className="hero-specialties">
          <span>Mobile development</span>
          <span>Backend systems</span>
          <span>Cloud & delivery</span>
        </div>
        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          aria-label="Suraj Guvaju on GitHub"
        >
          <Github size={19} />
          <span>GitHub</span>
        </a>
      </div>
    </section>
  );
}
