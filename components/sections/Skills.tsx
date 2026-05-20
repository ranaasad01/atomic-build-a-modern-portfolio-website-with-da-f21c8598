"use client";

import { useState } from "react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { skillCategories, techBadges } from "@/lib/data/skills";
import { cn } from "@/lib/utils";

function SkillBar({ name, level, color, delay }: { name: string; level: number; color: string; delay: number }) {
  return (
    <ScrollReveal delay={delay}>
      <div className="group">
        <div className="flex justify-between items-center mb-2">
          <span className="text-slate-300 text-sm font-medium group-hover:text-white transition-colors duration-200">
            {name}
          </span>
          <span className="text-xs font-mono text-slate-500">{level}%</span>
        </div>
        <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-1000 ease-out"
            style={{
              width: level + "%",
              background: "linear-gradient(90deg, " + color + ", " + color + "99)",
            }}
          />
        </div>
      </div>
    </ScrollReveal>
  );
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const filtered = activeCategory
    ? skillCategories.filter((c) => c.category === activeCategory)
    : skillCategories;

  return (
    <section
      id="skills"
      className="relative py-24 lg:py-32 bg-[#0a0a14] overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-indigo-600/5 rounded-full blur-3xl" />
        <div className="absolute top-0 right-1/4 w-80 h-80 bg-purple-600/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <ScrollReveal className="text-center mb-16">
          <span className="font-mono text-indigo-400 text-sm tracking-widest uppercase">
            What I work with
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mt-2">
            Skills &amp; <span className="gradient-text">Expertise</span>
          </h2>
          <p className="text-slate-400 mt-4 max-w-xl mx-auto">
            A curated set of technologies I use to build fast, scalable, and
            beautiful products.
          </p>
        </ScrollReveal>

        {/* Category filter */}
        <ScrollReveal className="flex flex-wrap gap-3 justify-center mb-12">
          <button
            onClick={() => setActiveCategory(null)}
            className={cn(
              "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
              activeCategory === null
                ? "bg-indigo-500/20 text-indigo-400 border border-indigo-500/30"
                : "text-slate-400 hover:text-white border border-white/5 hover:border-white/10"
            )}
          >
            All
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.category}
              onClick={() =>
                setActiveCategory(
                  activeCategory === cat.category ? null : cat.category
                )
              }
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                activeCategory === cat.category
                  ? "text-white border"
                  : "text-slate-400 hover:text-white border border-white/5 hover:border-white/10"
              )}
              style={
                activeCategory === cat.category
                  ? {
                      backgroundColor: cat.color + "20",
                      borderColor: cat.color + "50",
                      color: cat.color,
                    }
                  : {}
              }
            >
              {cat.category}
            </button>
          ))}
        </ScrollReveal>

        {/* Skill categories grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {filtered.map((category, catIndex) => (
            <ScrollReveal
              key={category.category}
              delay={catIndex * 100}
              className="glass rounded-2xl p-6 border border-white/5 hover:border-white/10 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: category.color }}
                />
                <h3 className="text-white font-semibold text-lg">
                  {category.category}
                </h3>
              </div>
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    color={category.color}
                    delay={catIndex * 100 + skillIndex * 50}
                  />
                ))}
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Tech badges */}
        <ScrollReveal>
          <div className="text-center mb-6">
            <h3 className="text-slate-400 text-sm font-mono uppercase tracking-widest">
              Also familiar with
            </h3>
          </div>
          <div className="flex flex-wrap gap-3 justify-center">
            {techBadges.map((badge, i) => (
              <ScrollReveal key={badge} delay={i * 30}>
                <span className="px-4 py-2 rounded-lg glass border border-white/5 text-slate-300 text-sm font-mono hover:border-indigo-500/30 hover:text-indigo-300 transition-all duration-200 cursor-default">
                  {badge}
                </span>
              </ScrollReveal>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
