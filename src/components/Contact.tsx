"use client";
import { Check, Copy, Github, Linkedin, Mail } from "lucide-react";
import { useState } from "react";
import { profile } from "@/lib/portfolio";
export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setCopyError(false);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopyError(true);
    }
  }
  return (
    <section
      className="contact-section"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="wrap contact-inner">
        <div>
          <p className="eyebrow">Have a project or a role in mind?</p>
          <h2 id="contact-title">
            Let’s make
            <br />
            <em>something useful.</em>
          </h2>
          <p>Tell me what you’re working on and where I can help.</p>
          <div className="contact-email">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <button
              onClick={copyEmail}
              aria-label={copied ? "Email copied" : "Copy email address"}
            >
              {copied ? <Check size={20} /> : <Copy size={20} />}
            </button>
          </div>
          <span className="copy-feedback" role="status">
            {copied
              ? "Email address copied."
              : copyError
              ? "Please select and copy the email address above."
              : ""}
          </span>
        </div>
        <div className="contact-links">
          <a href={`mailto:${profile.email}`}>
            <Mail size={20} />
            <span>
              Email me<span>Start a conversation</span>
            </span>
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            <Linkedin size={20} />
            <span>
              LinkedIn<span>Experience & connections</span>
            </span>
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer">
            <Github size={20} />
            <span>
              GitHub<span>Code & experiments</span>
            </span>
          </a>
          <p>
            Based in Kathmandu, Nepal.
            <br />
            Happy to talk about remote opportunities.
          </p>
        </div>
      </div>
    </section>
  );
}
