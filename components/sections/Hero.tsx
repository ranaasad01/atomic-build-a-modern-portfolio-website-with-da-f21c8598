"use client";

import { useEffect, useState } from "react";
import { ArrowDown, Code2 as Github, Briefcase as Linkedin, Mail, Download } from 'lucide-react';

const roles = [
  "Full-Stack Engineer",
  "UI/UX Enthusiast",
  "AI Builder",
  "Open Source Contributor",
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timeout: NodeJS.Timeout;

    if (!isDeleting && charIndex <= currentRole.length) {
      timeout = setTimeout(() => {
        setDisplayText(currentRole.slice(0, charIndex));
        setCharIndex((prev) => prev + 1);
      }, 80);
    } else if (!isDeleting && charIndex > currentRole.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && charIndex >= 0) {
      timeout = setTimeout(() => {
        setDisplayText(currentRole.slice(0, charIndex));
        setCharIndex((prev) => prev - 1);
      }, 40);
    } else if (isDeleting && charIndex < 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
      setCharIndex(0);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, roleIndex]);

  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0f0f0f]"
    >
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: "2s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-900/5 rounded-full blur-3xl" />
      </div>

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(99,102,241,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Text content */}
          <div className="flex-1 text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-400 text-sm font-mono mb-6 animate-fade-in">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Available for new projects
            </div>

            {/* Name */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-4 animate-slide-up" style={{ animationDelay: "100ms" }}>
              Hi, I&apos;m{" "}
              <span className="gradient-text">Alex Chen</span>
            </h1>

            {/* Typewriter role */}
            <div className="h-12 flex items-center justify-center lg:justify-start mb-6 animate-slide-up" style={{ animationDelay: "200ms" }}>
              <span className="text-2xl sm:text-3xl font-mono text-slate-300">
                {displayText}
                <span className="inline-block w-0.5 h-7 bg-indigo-400 ml-1 animate-pulse" />
              </span>
            </div>

            {/* Bio */}
            <p className="text-lg text-slate-400 max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed animate-slide-up" style={{ animationDelay: "300ms" }}>
              I craft high-performance web applications and AI-powered products
              that solve real problems. Passionate about clean code, great UX,
              and pushing the boundaries of what&apos;s possible on the web.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start mb-10 animate-slide-up" style={{ animationDelay: "400ms" }}>
              <button
                onClick={() =>
                  document
                    .getElementById("projects")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold hover:from-indigo-500 hover:to-purple-500 transition-all duration-200 shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:-translate-y-0.5"
              >
                View My Work
              </button>
              <button
                onClick={() =>
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="px-6 py-3 rounded-xl border border-white/10 text-white font-semibold hover:bg-white/5 hover:border-indigo-500/50 transition-all duration-200 hover:-translate-y-0.5"
              >
                Get In Touch
              </button>
              <a
                href="/resume.pdf"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/10 text-slate-300 font-semibold hover:bg-white/5 hover:border-indigo-500/50 transition-all duration-200 hover:-translate-y-0.5"
              >
                <Download className="w-4 h-4" />
                Resume
              </a>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-4 justify-center lg:justify-start animate-slide-up" style={{ animationDelay: "500ms" }}>
              {[
                { icon: Github, href: "https://github.com", label: "GitHub" },
                { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
                { icon: Mail, href: "mailto:alex@example.com", label: "Email" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="p-2.5 rounded-lg text-slate-500 hover:text-white hover:bg-white/5 border border-white/5 hover:border-indigo-500/30 transition-all duration-200"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
              <span className="text-slate-600 text-sm ml-2">
                5+ years experience
              </span>
            </div>
          </div>

          {/* Profile image / visual */}
          <div className="relative flex-shrink-0 animate-fade-in" style={{ animationDelay: "300ms" }}>
            <div className="relative w-72 h-72 lg:w-80 lg:h-80">
              {/* Rotating gradient ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-500 p-1 animate-spin" style={{ animationDuration: "8s" }}>
                <div className="w-full h-full rounded-full bg-[#0f0f0f]" />
              </div>
              {/* Profile image */}
              <div className="absolute inset-1 rounded-full overflow-hidden">
                <img
                  src="https://static.wikia.nocookie.net/life-is-strange/images/3/31/AlexChenPolaroid.jpg/revision/latest?cb=20251121041128"
                  alt="Alex Chen"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Floating badges */}
              <div className="absolute -top-4 -right-4 glass rounded-xl px-3 py-2 text-xs font-mono text-indigo-400 border border-indigo-500/20 animate-float">
                &lt;code /&gt;
              </div>
              <div className="absolute -bottom-4 -left-4 glass rounded-xl px-3 py-2 text-xs font-mono text-purple-400 border border-purple-500/20 animate-float" style={{ animationDelay: "3s" }}>
                50+ projects
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="flex justify-center mt-16 animate-bounce">
          <button
            onClick={scrollToAbout}
            className="flex flex-col items-center gap-2 text-slate-500 hover:text-indigo-400 transition-colors duration-200"
          >
            <span className="text-xs font-mono">scroll down</span>
            <ArrowDown className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
