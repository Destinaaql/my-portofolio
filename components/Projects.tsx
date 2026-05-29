"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Project = {
  title: string;
  description: string;
  tags: string[];
  category: string;
  gradient: string;
  emoji: string;
  github: string;
  demo: string;
  featured: boolean;
  image?: string;
  imageAlt?: string;
};

const projects: Project[] = [
  {
    title: "KIP Management Information System — Politeknik TEDC Bandung",
    description:
      "An information system to manage KIP scholarship recipients at Politeknik TEDC Bandung, covering registration, verification, and student aid data reporting.",
    tags: ["Laravel 12", "MySQL", "Tailwind CSS", "PHP"],
    category: "Web App",
    gradient: "from-violet-600 to-indigo-600",
    emoji: "🎓",
    image: "/img/kip-tedc.jpeg",
    imageAlt: "KIP Management Information System",
    github: "https://github.com/Destinaaql",
    demo: "https://demo.com",
    featured: true,
  },
  {
    title: "Cyra Glory Website",
    description:
      "A modern and elegant company profile website for Cyra Glory, showcasing services, portfolio, product gallery, and an integrated contact page.",
    tags: ["React", "Tailwind CSS", "Next.js"],
    category: "Landing Page",
    gradient: "from-pink-600 to-rose-600",
    emoji: "✨",
    image: "/img/cyra-web.png",
    imageAlt: "Cyra Glory Website",
    github: "https://github.com/Destinaaql",
    demo: "https://demo.com",
    featured: true,
  },
  {
    title: "Portfolio Website",
    description:
      "A personal portfolio website built with React.js, Next.js, and Tailwind CSS to showcase projects, skills, experience, and contact information.",
    tags: ["React.js", "Next.js", "Tailwind CSS"],
    category: "Landing Page",
    gradient: "from-violet-600 to-purple-600",
    emoji: "💼",
    image: "/img/web-porto.png",
    imageAlt: "web-porto",
    github: "https://github.com/Destinaaql",
    demo: "https://demo.com",
    featured: false,
  },
  {
    title: "Landing Page HTML & CSS",
    description:
      "A clean and responsive landing page built using only HTML and CSS, with a polished layout and featured hero section.",
    tags: ["HTML", "CSS", "Responsive"],
    category: "Landing Page",
    gradient: "from-emerald-600 to-teal-600",
    emoji: "🌐",
    image: "/img/web-html.jpeg",
    imageAlt: "Landing Page HTML CSS",
    github: "https://github.com/Destinaaql",
    demo: "https://demo.com",
    featured: true,
  },
  {
    title: "Student Registration App — SMK Adi Sanggoro",
    description:
      "A web-based new student registration application for SMK Adi Sanggoro, built with Laravel 11, PHP, and MySQL, featuring an online form, document upload, real-time registration status, and an admin dashboard for data verification.",
    tags: ["Laravel 11", "MySQL", "PHP"],
    category: "Web App",
    gradient: "from-sky-600 to-blue-600",
    emoji: "🏫",
    image: "/img/web-as.jpeg",
    imageAlt: "Student Registration App — SMK Adi Sanggoro",
    github: "https://github.com/Destinaaql",
    demo: "https://demo.com",
    featured: false,
  },
];

const categories = ["All", "Web App", "Landing Page"];

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const [visible, setVisible] = useState(false);

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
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
    <section id="projects" ref={sectionRef} className="py-24 md:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-900/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="reveal opacity-0 flex items-center justify-center gap-3 mb-4">
            <span className="h-px w-8 bg-violet-500" />
            <span className="text-violet-400 text-sm font-medium tracking-widest uppercase">
              Portfolio
            </span>
            <span className="h-px w-8 bg-violet-500" />
          </div>
          <h2 className="reveal opacity-0 text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Recent Projects
          </h2>
          <p className="reveal opacity-0 text-zinc-400 max-w-xl mx-auto">
            A selection of projects I have worked on, from web applications to landing pages.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="reveal opacity-0 flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-violet-600 text-white shadow-lg shadow-violet-500/25"
                  : "glass-card text-zinc-400 hover:text-white hover:border-violet-500/30"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filtered.map((project, i) => (
            <div
              key={project.title}
              className={`group glass-card rounded-2xl overflow-hidden hover:border-violet-500/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-violet-500/10 ${
                visible ? "animate-fade-in-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${i * 100}ms` }}
            >
              {/* Card header */}
              <div
                className={`h-44 sm:h-48 bg-gradient-to-br ${project.gradient} relative overflow-hidden flex items-center justify-center`}
              >
                {project.image ? (
                  <>
                    <Image
                      src={project.image}
                      alt={project.imageAlt ?? project.title}
                      fill
                      className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d14]/70 via-[#0d0d14]/10 to-transparent pointer-events-none" />
                    <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                  </>
                ) : (
                  <>
                    <span className="text-6xl opacity-80 group-hover:scale-110 transition-transform duration-500">
                      {project.emoji}
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </>
                )}
                <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/30 backdrop-blur-sm text-white text-xs font-medium">
                  {project.category}
                </span>
                {project.featured && (
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-yellow-500/20 backdrop-blur-sm text-yellow-300 text-xs font-medium border border-yellow-500/30">
                    ⭐ Featured
                  </span>
                )}
              </div>

              {/* Card body */}
              <div className="p-6">
                <h3 className="text-white font-semibold text-base sm:text-lg mb-2 group-hover:text-violet-300 transition-colors break-words">
                  {project.title}
                </h3>
                <p className="text-zinc-500 text-sm leading-relaxed mb-4 line-clamp-3">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded text-xs text-violet-300 bg-violet-500/10 border border-violet-500/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex items-center gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-zinc-400 hover:text-white text-sm transition-colors"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                    Code
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-violet-400 hover:text-violet-300 text-sm transition-colors ml-auto"
                  >
                    Live Demo
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View more */}
        <div className="reveal opacity-0 text-center mt-12">
          <a
            href="https://github.com/Destinaaql"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass-card text-zinc-300 hover:text-white hover:border-violet-500/30 transition-all duration-300 text-sm font-medium group"
          >
            View All on GitHub
            <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
