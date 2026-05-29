"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

const stats = [
  { value: "2+", label: "Years Experience" },
  { value: "20+", label: "Projects Done" },
  { value: "10+", label: "Happy Clients" },
  { value: "5+", label: "Technologies" },
];

export default function About() {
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
                  el.classList.add("animate-fade-in-up");
                  el.style.opacity = "1";
                }, i * 120);
              });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-24 md:py-32 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-violet-900/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section label */}
        <div className="reveal opacity-0 flex items-center gap-3 mb-4">
          <span className="h-px w-8 bg-violet-500" />
          <span className="text-violet-400 text-sm font-medium tracking-widest uppercase">
            About Me
          </span>
        </div>

        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
          {/* Left: Text */}
          <div>
            <h2 className="reveal opacity-0 text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6 leading-tight break-words">
              Hi! I&apos;m{" "}
              <span className="gradient-text">Destina Aqilah Husni</span>
            </h2>
            <p className="reveal opacity-0 text-zinc-400 text-base leading-relaxed mb-5">
              I am a graduate of SMK Adi Sanggoro majoring in Software Engineering. I have
              a portfolio covering various programming languages and frameworks, with skills
              in both front-end and back-end development.
            </p>
            <p className="reveal opacity-0 text-zinc-400 text-base leading-relaxed mb-8">
              During my education, I studied various modules including Software Engineering
              fundamentals, UI/UX Design, Algorithm Analysis, and real-world project
              implementation. These experiences have enriched my knowledge and skills in
              the field of information technology.
            </p>

            {/* Tags */}
            <div className="reveal opacity-0 flex flex-wrap gap-2 mb-8">
              {["Next.js", "React", "Tailwind CSS", "Figma", "Node.js"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 rounded-full glass-card text-xs text-violet-300 font-medium"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>

            <a
              href="/cv.pdf"
              className="reveal opacity-0 inline-flex items-center gap-2 px-6 py-3 rounded-full border border-violet-500/40 text-violet-300 hover:bg-violet-500/10 hover:border-violet-400 transition-all duration-300 text-sm font-medium group"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Download CV
              <svg className="w-3 h-3 transition-transform group-hover:translate-y-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </a>
          </div>

          {/* Right: Stats + Avatar */}
          <div className="flex flex-col gap-8 md:items-center">
            {/* Avatar card */}
            <div className="reveal opacity-0 relative mx-auto w-full max-w-[18rem] aspect-square">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-600 to-pink-600 animate-pulse-glow" />
              <div className="absolute inset-0.5 rounded-2xl bg-[#0d0d14] flex items-center justify-center">
                <div className="text-center w-full px-4">
                  <div className="relative w-36 h-36 rounded-full overflow-hidden mx-auto mb-3 border-2 border-violet-500/30">
                    <Image
                      src="/img/destin-profile.png"
                      alt="Destina Aqilah"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <p className="text-white font-semibold">Destina Aqilah</p>
                  <p className="text-zinc-400 text-sm">Fullstack Developer</p>
                </div>
              </div>
              {/* Decorative ring */}
              <div className="absolute -inset-4 rounded-3xl border border-violet-500/10 animate-spin-slow" />
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4 w-full">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="reveal opacity-0 glass-card rounded-2xl p-5 text-center hover:border-violet-500/30 transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="text-3xl font-bold gradient-text mb-1">{stat.value}</div>
                  <div className="text-zinc-500 text-xs">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
