"use client";
import { useEffect, useRef, useState } from "react";

const certificates = [
  {
    title: "Sertifikat Kompetensi",
    description: "Membuat Aplikasi Pemesanan Hotel Berbasis Web",
    predicate: "Kompeten",
    location: "Bogor",
    issuer: "PT. Dimensi Kreasi Nusantara",
    date: "5 Juni 2024",
    category: "Kompetensi",
    color: "from-violet-600 to-indigo-600",
    emoji: "🏨",
    credentialUrl: "/img/Sertifikasi Kompetensi - Membuat Aplikasi Pemesanan Hotel Berbasis Web.jpg",
  },
  {
    title: "Sertifikat Kompetensi",
    description: "Membuat Landing Page dengan HTML dan CSS",
    predicate: "Kompeten",
    location: "Bogor",
    issuer: "PT Wan Teknologi Internasional",
    date: "1 Desember 2023",
    category: "Kompetensi",
    color: "from-pink-600 to-rose-600",
    emoji: "🌐",
    credentialUrl: "/img/Sertifikasi Kompetensi - Membuat Landing page Menggunakan HTML dan CSS.jpg",
  },
];

export default function Certificates() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedImage(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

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
    <section id="certificates" ref={sectionRef} className="py-24 md:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-950/5 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-violet-900/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="reveal opacity-0 flex items-center justify-center gap-3 mb-4">
            <span className="h-px w-8 bg-violet-500" />
            <span className="text-violet-400 text-sm font-medium tracking-widest uppercase">
              Certificates
            </span>
            <span className="h-px w-8 bg-violet-500" />
          </div>
          <h2 className="reveal opacity-0 text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Achievements &amp; Certifications
          </h2>
          <p className="reveal opacity-0 text-zinc-400 max-w-xl mx-auto">
            Certificates I have earned as proof of my commitment to continuous learning and growth.
          </p>
        </div>

        {/* Certificates grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 max-w-4xl mx-auto">
          {certificates.map((cert, i) => (
            <div
              key={`${cert.title}-${cert.date}-${cert.issuer}`}
              className="reveal opacity-0 group glass-card rounded-2xl overflow-hidden hover:border-violet-500/30 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-violet-500/10"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              {/* Top bar */}
              <div className={`h-1.5 w-full bg-gradient-to-r ${cert.color}`} />

              <div className="p-6">
                {/* Icon + category */}
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cert.color} flex items-center justify-center text-2xl shadow-lg`}>
                    {cert.emoji}
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-violet-500/10 text-violet-300 border border-violet-500/20">
                    {cert.category}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-white font-semibold text-base leading-snug mb-2 group-hover:text-violet-300 transition-colors">
                  {cert.title}
                </h3>

                {"description" in cert && cert.description && (
                  <p className="text-zinc-400 text-sm leading-relaxed mb-2">{cert.description}</p>
                )}

                {"predicate" in cert && cert.predicate && (
                  <p className="text-violet-300 text-xs font-medium mb-1">
                    Predikat: {cert.predicate}
                  </p>
                )}

                {"location" in cert && cert.location && (
                  <p className="text-zinc-500 text-xs">{cert.location}</p>
                )}

                {/* Issuer + date */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mt-4 pt-4 border-t border-white/5">
                  <div className="flex items-start gap-2 min-w-0">
                    <svg className="w-3.5 h-3.5 text-zinc-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                    </svg>
                    <span className="text-zinc-400 text-xs break-words">{cert.issuer}</span>
                  </div>
                  <span className="text-zinc-600 text-xs shrink-0">{cert.date}</span>
                </div>

                {/* Credential link */}
                <a
                  href={cert.credentialUrl}
                  onClick={(e) => {
                    if (cert.credentialUrl && cert.credentialUrl !== "#") {
                      e.preventDefault();
                      setSelectedImage(cert.credentialUrl);
                    }
                  }}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 flex items-center gap-1.5 text-violet-400 hover:text-violet-300 text-xs font-medium transition-colors group/link cursor-pointer"
                >
                  View Certificate
                  <svg className="w-3 h-3 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#050508]/90 backdrop-blur-md transition-opacity duration-300"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-w-[95vw] max-h-[90vh] md:max-w-4xl flex flex-col items-center justify-center p-2"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-2 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 p-2.5 rounded-full backdrop-blur-sm transition-all duration-300 hover:scale-105 cursor-pointer"
              aria-label="Close"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Image Container */}
            <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-violet-500/10 bg-[#0a0a0f]/50 animate-zoom-in">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={selectedImage}
                alt="Certificate Preview"
                className="max-h-[80vh] w-auto object-contain mx-auto"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
