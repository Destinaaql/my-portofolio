"use client";

import { useEffect, useRef } from "react";

const experiences = [
  {
    title: "Rekayasa Perangkat Lunak (RPL)",
    company: "SMK Adi Sanggoro",
    period: "2023 - 2026",
    description:
      "Studied Software Engineering (RPL) at SMK Adi Sanggoro, focusing on web application development, database design, and software fundamentals. Gained practical skills in building full-stack web applications and completed various projects including student registration systems and company profile websites.",
    tags: ["Laravel", "PHP", "MySQL", "HTML/CSS", "JavaScript"],
    color: "from-emerald-600 to-teal-600",
    emoji: "📚",
  },
  {
    title: "Field Practice (PKL) — Software Developer",
    company: "Politeknik TEDC Bandung",
    period: "2024",
    description:
      "Developed a KIP scholarship management information system using Laravel 12 and MySQL. Involved in full-stack development, database design, and user interface implementation for student data management and reporting.",
    tags: ["Laravel 12", "MySQL", "PHP", "Tailwind CSS"],
    color: "from-violet-600 to-indigo-600",
    emoji: "🏫",
  },
];

export default function Experience() {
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
                }, i * 100);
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
    <section id="experience" ref={sectionRef} className="py-24 md:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-950/5 to-transparent pointer-events-none" />
      <div className="absolute top-0 left-0 w-96 h-96 bg-violet-900/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="reveal opacity-0 flex items-center justify-center gap-3 mb-4">
            <span className="h-px w-8 bg-violet-500" />
            <span className="text-violet-400 text-sm font-medium tracking-widest uppercase">
              Experience
            </span>
            <span className="h-px w-8 bg-violet-500" />
          </div>
          <h2 className="reveal opacity-0 text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Work &amp; Practice
          </h2>
          <p className="reveal opacity-0 text-zinc-400 max-w-xl mx-auto">
            My professional journey and hands‑on experience in software development.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-violet-500/30 via-violet-500/20 to-transparent md:-translate-x-px" />

          {/* Experience items */}
          <div className="space-y-8 sm:space-y-12">
            {experiences.map((exp, i) => {
              const isLeft = i % 2 === 0;
              return (
              <div
                key={exp.title}
                className={`reveal opacity-0 relative pl-11 md:pl-0 md:w-[calc(50%-1.25rem)] ${
                  isLeft ? "md:mr-[calc(50%+1.25rem)]" : "md:ml-[calc(50%+1.25rem)]"
                }`}
                style={{ animationDelay: `${i * 120}ms` }}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-1/2 top-6 -translate-x-1/2 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-violet-600 border-4 border-[#0a0a0f] z-10" />

                {/* Content card */}
                <div
                  className={`glass-card rounded-2xl p-4 sm:p-6 w-full hover:border-violet-500/30 transition-all duration-300 hover:-translate-y-1 ${
                    isLeft ? "md:text-right" : ""
                  }`}
                >
                  {/* Header */}
                  <div className={`flex items-start justify-between gap-3 mb-4 flex-wrap ${isLeft ? "md:flex-row-reverse" : ""}`}>
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${exp.color} flex items-center justify-center text-2xl shadow-lg`}>
                      {exp.emoji}
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-violet-500/10 text-violet-300 border border-violet-500/20">
                      {exp.period}
                    </span>
                  </div>

                  {/* Title & company */}
                  <h3 className="text-white font-semibold text-base sm:text-lg mb-1 break-words">{exp.title}</h3>
                  <p className="text-violet-400 text-sm mb-4">{exp.company}</p>

                  {/* Description */}
                  <p className="text-zinc-400 text-sm leading-relaxed mb-4">
                    {exp.description}
                  </p>

                  {/* Tags */}
                  <div className={`flex flex-wrap gap-1.5 ${isLeft ? "md:justify-end" : ""}`}>
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded text-xs text-violet-300 bg-violet-500/10 border border-violet-500/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
