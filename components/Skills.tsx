"use client";

import { useEffect, useRef } from "react";
import { SkillBrandIcon } from "@/components/SkillBrandIcon";

const skills = [
  {
    name: "JavaScript",
    description: "Programming language",
    color: "#F7DF1E",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z" />
      </svg>
    ),
  },
  {
    name: "PHP",
    description: "Programming language",
    color: "#777BB4",
    iconKey: "php",
  },
  {
    name: "HTML5",
    description: "Markup language",
    color: "#E34F26",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z" />
      </svg>
    ),
  },
  {
    name: "CSS3",
    description: "Styling language",
    color: "#1572B6",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm17.09 4.413L5.41 4.41l.213 2.622 10.125.002-.255 2.716h-6.64l.24 2.573h6.182l-.366 3.523-2.91.804-2.956-.81-.188-2.11h-2.61l.29 3.855L12 19.288l5.373-1.53L18.59 4.414z" />
      </svg>
    ),
  },
  {
    name: "React",
    description: "Frontend framework",
    color: "#61DAFB",
    iconKey: "react",
  },
  {
    name: "Next.js",
    description: "React framework",
    color: "#ffffff",
    iconKey: "nextdotjs",
  },
  {
    name: "Laravel",
    description: "PHP framework",
    color: "#FF2D20",
    iconKey: "laravel",
  },
  {
    name: "Node.js",
    description: "JavaScript runtime",
    color: "#339933",
    iconKey: "nodedotjs",
  },
  {
    name: "Tailwind CSS",
    description: "CSS framework",
    color: "#06B6D4",
    iconKey: "tailwindcss",
  },
  {
    name: "MySQL",
    description: "Database",
    color: "#4479A1",
    iconKey: "mysql",
  },
];

type SkillItem = {
  name: string;
  description: string;
  color: string;
  icon?: React.ReactNode;
  iconKey?: string;
};

function SkillCard({ name, description, color, icon, iconKey }: SkillItem) {
  return (
    <div className="reveal opacity-0 glass-card rounded-2xl p-5 hover:border-violet-500/30 transition-all duration-300 hover:-translate-y-1">
      <div className="flex items-center gap-4">
        <div
          className="w-12 h-12 shrink-0 rounded-xl flex items-center justify-center"
          style={{ backgroundColor: `${color}20`, color }}
        >
          {iconKey ? <SkillBrandIcon iconKey={iconKey} /> : icon}
        </div>
        <div>
          <h4 className="text-white font-semibold text-lg">{name}</h4>
          <p className="text-zinc-400 text-sm">{description}</p>
        </div>
      </div>
    </div>
  );
}

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target
              .querySelectorAll<HTMLElement>(".reveal")
              .forEach((el, i) => {
                setTimeout(() => {
                  el.style.opacity = "1";
                  el.classList.add("animate-fade-in-up");
                }, i * 80);
              });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-950/5 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-pink-900/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <div className="reveal opacity-0 flex items-center justify-center gap-3 mb-4">
            <span className="h-px w-8 bg-violet-500" />
            <span className="text-violet-400 text-sm font-medium tracking-widest uppercase">
              Skills
            </span>
            <span className="h-px w-8 bg-violet-500" />
          </div>
          <h2 className="reveal opacity-0 text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Programming Languages & Frameworks
          </h2>
          <p className="reveal opacity-0 text-zinc-400 max-w-xl mx-auto">
            Tools and technologies I have explored and learned throughout my journey.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {skills.map((item) => (
            <SkillCard key={item.name} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}
