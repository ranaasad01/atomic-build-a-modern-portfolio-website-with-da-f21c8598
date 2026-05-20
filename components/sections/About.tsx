"use client";

import ScrollReveal from "@/components/ui/ScrollReveal";
import { Calendar, MapPin, Coffee, Code2, Sparkles, Star } from 'lucide-react';

const stats = [
  { label: "Years Experience", value: "5+", icon: Calendar },
  { label: "Projects Shipped", value: "50+", icon: Code2 },
  { label: "Cups of Coffee", value: "∞", icon: Coffee },
  { label: "GitHub Stars", value: "2.4k", icon: Star },
];

const highlights = [
  "Building scalable full-stack applications with Next.js, TypeScript, and Node.js",
  "Integrating AI/ML capabilities into production products using OpenAI and LangChain",
  "Designing intuitive user interfaces with a focus on accessibility and performance",
  "Contributing to open-source projects and the developer community",
];

export default function About() {
  return (
    <section
      id="about"
      className="relative py-24 lg:py-32 bg-[#0f0f0f] overflow-hidden"
    >
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <ScrollReveal className="text-center mb-16">
          <span className="font-mono text-indigo-400 text-sm tracking-widest uppercase">
            Get to know me
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mt-2">
            About <span className="gradient-text">Me</span>
          </h2>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image side */}
          <ScrollReveal direction="right">
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden aspect-[4/5] max-w-sm mx-auto lg:mx-0">
                <img
                  src="https://hls.harvard.edu/wp-content/uploads/2023/04/2023_04_04_Last-Lecture-Alex-Chen_LGranger004-2400.jpg"
                  alt="Alex Chen working"
                  className="w-full h-full object-cover"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f]/60 to-transparent" />
              </div>

              {/* Floating card */}
              <div className="absolute -bottom-6 -right-6 glass rounded-2xl p-4 border border-white/10 max-w-[200px]">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="w-4 h-4 text-indigo-400" />
                  <span className="text-white text-sm font-medium">San Francisco, CA</span>
                </div>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-purple-400" />
                  <span className="text-slate-400 text-xs">Open to remote</span>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -top-4 -left-4 w-24 h-24 border border-indigo-500/20 rounded-2xl" />
              <div className="absolute -top-2 -left-2 w-24 h-24 border border-purple-500/10 rounded-2xl" />
            </div>
          </ScrollReveal>

          {/* Content side */}
          <div className="space-y-6">
            <ScrollReveal direction="left" delay={100}>
              <h3 className="text-2xl lg:text-3xl font-bold text-white">
                Turning ideas into{" "}
                <span className="gradient-text">digital reality</span>
              </h3>
            </ScrollReveal>

            <ScrollReveal direction="left" delay={200}>
              <p className="text-slate-400 leading-relaxed">
                I&apos;m a full-stack engineer with 5+ years of experience building
                products that people love. My journey started with a curiosity
                about how things work on the internet, and it evolved into a
                passion for crafting elegant solutions to complex problems.
              </p>
            </ScrollReveal>

            <ScrollReveal direction="left" delay={300}>
              <p className="text-slate-400 leading-relaxed">
                I specialize in the JavaScript/TypeScript ecosystem, with deep
                expertise in React, Next.js, and Node.js. I&apos;m particularly
                excited about the intersection of AI and web development —
                building tools that augment human creativity and productivity.
              </p>
            </ScrollReveal>

            {/* Highlights */}
            <ScrollReveal direction="left" delay={400}>
              <ul className="space-y-3">
                {highlights.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-1 w-5 h-5 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center flex-shrink-0">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                    </span>
                    <span className="text-slate-300 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </ScrollReveal>

            {/* CTA */}
            <ScrollReveal direction="left" delay={500}>
              <button
                onClick={() =>
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold hover:from-indigo-500 hover:to-purple-500 transition-all duration-200 shadow-lg shadow-indigo-500/25 hover:-translate-y-0.5"
              >
                Let&apos;s Work Together
              </button>
            </ScrollReveal>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-20">
          {stats.map((stat, i) => (
            <ScrollReveal key={stat.label} delay={i * 100}>
              <div className="glass rounded-2xl p-6 text-center border border-white/5 hover:border-indigo-500/20 transition-all duration-300 group">
                <stat.icon className="w-6 h-6 text-indigo-400 mx-auto mb-3 group-hover:scale-110 transition-transform duration-200" />
                <div className="text-3xl font-bold gradient-text mb-1">
                  {stat.value}
                </div>
                <div className="text-slate-500 text-sm">{stat.label}</div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
